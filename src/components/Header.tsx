import { useState, useEffect } from 'react';

interface HeaderProps {
  imageSrc?: string;
  images?: string[];
  alt?: string;
  autoPlayInterval?: number;
}

export default function Header({ 
  imageSrc, 
  images = [], 
  alt = '頁面標題圖片',
  autoPlayInterval = 3000 
}: HeaderProps) {
  // 如果提供了 images 陣列，使用輪播；否則使用單一圖片
  const imageList = images.length > 0 ? images : (imageSrc ? [imageSrc] : []);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 自動輪播
  useEffect(() => {
    if (imageList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % imageList.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [imageList.length, autoPlayInterval]);

  // 手動切換圖片
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? imageList.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageList.length);
  };

  if (imageList.length === 0) {
    return null;
  }

  return (
    <div className="w-full h-64 md:h-80 lg:h-96 overflow-hidden relative">
      {/* 圖片容器 */}
      <div className="relative w-full h-full">
        {imageList.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${alt} ${index + 1}`}
            className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-500 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* 輪播控制按鈕（僅在有多張圖片時顯示） */}
      {imageList.length > 1 && (
        <>
          {/* 上一張/下一張按鈕 */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all z-10"
            aria-label="上一張"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all z-10"
            aria-label="下一張"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* 指示點 */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {imageList.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'bg-white w-8' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`前往第 ${index + 1} 張圖片`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
