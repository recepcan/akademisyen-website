import React, { useEffect } from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

function Loading() {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      role="status"
      aria-label="İçerik yükleniyor"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F7F8F5]/70 text-[#246B75] backdrop-blur-md dark:bg-[#101C2B]/80 dark:text-[#65B8B0]"
    >
      <div className="flex flex-col items-center gap-4">
        <AiOutlineLoading3Quarters className="h-14 w-14 animate-spin" />

        <span className="text-sm font-medium tracking-wide text-[#17324D] dark:text-[#CBD5E1]">
          Yükleniyor...
        </span>
      </div>
    </div>
  );
}

export default Loading;