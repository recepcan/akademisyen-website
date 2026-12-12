import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: [],
  error: '',
  loading: false,
  limit: false,

  // Sorgu parametrelerine göre önbellek
  cache: {},

  // Devam eden istekleri takip eder
  requests: {},

  // Şu anda ekranda kullanılan sorgunun anahtarı
  activeCacheKey: null,
};

// Sorgu parametresine göre önbellek anahtarı oluşturur
const getCacheKey = (limit) => {
  return limit === undefined || limit === null || limit === ''
    ? 'all'
    : String(limit);
};

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (limit, { getState, rejectWithValue }) => {
    const cacheKey = getCacheKey(limit);

    try {
      const state = getState().posts;

      // Daha önce yüklenmiş veri varsa önbellekten döndür
      if (state.cache?.[cacheKey]) {
        return {
          data: state.cache[cacheKey],
          cacheKey,
          fromCache: true,
        };
      }

      const response = await fetch(
        `/api/post/getposts?limit=${limit ?? ''}`
      );

      if (!response.ok) {
        throw new Error('Blog yazıları yüklenemedi.');
      }

      const data = await response.json();

      return {
        data,
        cacheKey,
        fromCache: false,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    // Aynı sorgu devam ediyorsa ikinci isteği engelle
    condition: (limit, { getState }) => {
      const cacheKey = getCacheKey(limit);
      const state = getState().posts;

      return !state.requests?.[cacheKey];
    },
  }
);

const postSlice = createSlice({
  name: 'posts',
  initialState,

  reducers: {
    // Tüm blog önbelleğini ve eski Redux verisini temizler
    invalidatePostsCache: (state) => {
      state.cache = {};
      state.data = [];
      state.error = '';
      state.activeCacheKey = null;
    },

    // Belirli bir sorgunun önbelleğini temizler
    invalidatePostsCacheByLimit: (state, action) => {
      const cacheKey = getCacheKey(action.payload);

      delete state.cache[cacheKey];

      // Temizlenen sorgu ekranda kullanılan sorguysa
      // eski veriyi de Redux'tan kaldır
      if (state.activeCacheKey === cacheKey) {
        state.data = [];
        state.error = '';
        state.activeCacheKey = null;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        const cacheKey = getCacheKey(action.meta.arg);

        state.loading = true;
        state.error = '';
        state.requests[cacheKey] = true;
      })

      .addCase(fetchPosts.fulfilled, (state, action) => {
        const { data, cacheKey } = action.payload;

        // Gelen veriyi ilgili sorgunun önbelleğine kaydet
        state.cache[cacheKey] = data;

        // Güncel veriyi Redux'a aktar
        state.data = data;
        state.activeCacheKey = cacheKey;

        state.requests[cacheKey] = false;
        state.loading = Object.values(state.requests).some(Boolean);
        state.error = '';
      })

      .addCase(fetchPosts.rejected, (state, action) => {
        const cacheKey = getCacheKey(action.meta.arg);

        state.requests[cacheKey] = false;
        state.loading = Object.values(state.requests).some(Boolean);
        state.error =
          action.payload ||
          action.error.message ||
          'Blog yazıları yüklenemedi.';
      });
  },
});

export const {
  invalidatePostsCache,
  invalidatePostsCacheByLimit,
} = postSlice.actions;

export default postSlice.reducer;