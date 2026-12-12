import Post from '../Models/postModel.js';
import { errorHandler } from '../utils/errorHandler.js';
import cloudinary from '../config/cloudinary.js';

// Eski kayıtlar için Cloudinary public_id bilgisini URL'den çıkarmaya çalışır.
const getCloudinaryPublicId = (imageUrl) => {
    if (!imageUrl) return null;

    try {
        const url = new URL(imageUrl);

        if (url.hostname !== 'res.cloudinary.com') {
            return null;
        }

        const uploadMarker = '/image/upload/';
        const uploadIndex = url.pathname.indexOf(uploadMarker);

        if (uploadIndex === -1) {
            return null;
        }

        let publicId = url.pathname.substring(
            uploadIndex + uploadMarker.length
        );

        const segments = publicId.split('/');

        // Cloudinary versiyon bilgisini kaldır.
        if (/^v\d+$/.test(segments[0])) {
            segments.shift();
        }

        // Varsa URL içindeki dönüşüm parametrelerini kaldır.
        if (
            segments.length > 1 &&
            /^(c|w|h|q|f|t|g|r|a|e|fl|dpr|b|bo|co|l|o|u|x|y|z)_/.test(
                segments[0]
            )
        ) {
            segments.shift();
        }

        publicId = segments.join('/');

        // Dosya uzantısını kaldır.
        publicId = publicId.replace(/\.[^/.]+$/, '');

        return publicId || null;
    } catch (error) {
        return null;
    }
};

export const create = async (req, res, next) => {
    if (!req.user.isAdmin) {
        return next(errorHandler(403, 'You are not allowed to create a post'));
    }

    if (!req.body.title || !req.body.content) {
        return next(errorHandler(400, 'Please provide all required fields'));
    }

    const slug = req.body.title
        .split(' ')
        .join('-')
        .toLowerCase()
        .replace(/[^a-zA-Z0-9-]/g, '');

    const newPost = new Post({
        ...req.body,
        imagePublicId: req.body.imagePublicId || null,
        slug,
        userId: req.user.id,
    });

    try {
        const savedPost = await newPost.save();
        res.status(201).json(savedPost);
    } catch (error) {
        next(error);
    }
};

export const getposts = async (req, res, next) => {
    try {
        const startIndex = parseInt(req.query.startIndex) || 0;
        const limit = parseInt(req.query.limit) || 6;
        const sortDirection = req.query.order === 'asc' ? 1 : -1;

        const posts = await Post.find({
            ...(req.query.userId && { userId: req.query.userId }),
            ...(req.query.category && { category: req.query.category }),
            ...(req.query.slug && { slug: req.query.slug }),
            ...(req.query.postId && { _id: req.query.postId }),
            ...(req.query.searchTerm && {
                $or: [
                    { title: { $regex: req.query.searchTerm, $options: 'i' } },
                    { content: { $regex: req.query.searchTerm, $options: 'i' } },
                ],
            }),
        })
            .sort({ updatedAt: sortDirection })
            .skip(startIndex)
            .limit(limit);

        const totalPosts = await Post.countDocuments();

        const now = new Date();

        const oneMonthAgo = new Date(
            now.getFullYear(),
            now.getMonth() - 1,
            now.getDate()
        );

        const lastMonthPosts = await Post.countDocuments({
            createdAt: { $gte: oneMonthAgo },
        });

        res.status(200).json({
            posts,
            totalPosts,
            lastMonthPosts,
        });
    } catch (error) {
        next(error);
    }
};

export const updatepost = async (req, res, next) => {
    if (!req.user.isAdmin || req.user.id !== req.params.userId) {
        return next(errorHandler(403, 'You are not allowed to update this post'));
    }

    try {
        // Önce mevcut blog yazısını bul.
        const existingPost = await Post.findById(req.params.postId);

        if (!existingPost) {
            return next(errorHandler(404, 'Post not found'));
        }

        // Yeni görsel URL'sini belirle.
        const newImage =
            req.body.image !== undefined
                ? req.body.image
                : existingPost.image;

        // Yeni görselin public_id bilgisini belirle.
        const newImagePublicId =
            req.body.imagePublicId ||
            (
                newImage === existingPost.image
                    ? existingPost.imagePublicId ||
                      getCloudinaryPublicId(existingPost.image)
                    : null
            );

        // Görselin gerçekten değişip değişmediğini kontrol et.
        const imageChanged =
            newImage !== existingPost.image ||
            (
                Boolean(req.body.imagePublicId) &&
                req.body.imagePublicId !== existingPost.imagePublicId
            );

        // Güncellenecek alanları hazırla.
        const updateFields = {
            title: req.body.title,
            content: req.body.content,
            category: req.body.category,
            image: newImage,
            imagePublicId: newImagePublicId,
        };

        // MongoDB kaydını önce güncelle.
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.postId,
            {
                $set: updateFields,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedPost) {
            return next(errorHandler(404, 'Post not found'));
        }

        // Yeni görsel başarıyla kaydedildiyse eski görseli Cloudinary'den sil.
        if (imageChanged) {
            const oldPublicId =
                existingPost.imagePublicId ||
                getCloudinaryPublicId(existingPost.image);

            if (oldPublicId) {
                try {
                    const result = await cloudinary.uploader.destroy(
                        oldPublicId
                    );

                    if (
                        result.result !== 'ok' &&
                        result.result !== 'not found'
                    ) {
                        console.error(
                            'Eski Cloudinary görseli silinemedi:',
                            result
                        );
                    }
                } catch (cloudinaryError) {
                    // Görsel silme hatası, başarılı blog güncellemesini bozmaz.
                    console.error(
                        'Eski Cloudinary görseli silinirken hata oluştu:',
                        cloudinaryError
                    );
                }
            }
        }

        res.status(200).json(updatedPost);
    } catch (error) {
        next(error);
    }
};

export const deletepost = async (req, res, next) => {
    if (!req.user.isAdmin || req.user.id !== req.params.userId) {
        return next(errorHandler(403, 'You are not allowed to delete this post'));
    }

    try {
        const post = await Post.findById(req.params.postId);

        if (!post) {
            return next(errorHandler(404, 'Post not found'));
        }

        // Önce MongoDB kaydını sil.
        await Post.findByIdAndDelete(req.params.postId);

        // Yeni kayıtlar için kayıtlı public_id, eski kayıtlar için URL kullanılır.
        const publicId =
            post.imagePublicId || getCloudinaryPublicId(post.image);

        let imageDeleted = false;

        if (publicId) {
            try {
                const result = await cloudinary.uploader.destroy(publicId);

                imageDeleted =
                    result.result === 'ok' ||
                    result.result === 'not found';

                if (!imageDeleted) {
                    console.error(
                        'Cloudinary görseli silinemedi:',
                        result
                    );
                }
            } catch (cloudinaryError) {
                console.error(
                    'Cloudinary silme hatası:',
                    cloudinaryError
                );
            }
        }

        res.status(200).json({
            success: true,
            message: 'The post has been deleted',
            imageDeleted,
        });
    } catch (error) {
        next(error);
    }
};