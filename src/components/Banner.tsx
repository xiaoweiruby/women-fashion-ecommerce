import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Banner } from '../types';
import { mockBanners } from '../data/mockData';

/**
 * 轮播图组件
 * 实现自动轮播和手动切换功能
 */
const BannerComponent: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [banners] = useState<Banner[]>(mockBanners);

  // 自动轮播功能
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // 5秒切换一次

    return () => clearInterval(timer);
  }, [banners.length]);

  /**
   * 切换到上一张图片
   */
  const goToPrevious = () => {
    setCurrentIndex(
      currentIndex === 0 ? banners.length - 1 : currentIndex - 1
    );
  };

  /**
   * 切换到下一张图片
   */
  const goToNext = () => {
    setCurrentIndex(
      currentIndex === banners.length - 1 ? 0 : currentIndex + 1
    );
  };

  /**
   * 直接跳转到指定图片
   */
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (banners.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full h-64 md:h-96 lg:h-[500px] overflow-hidden bg-gray-100">
      {/* 轮播图片 */}
      <div 
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="w-full h-full flex-shrink-0 relative">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            {/* 图片遮罩和文字 */}
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">
                  {banner.title}
                </h2>
                {banner.subtitle && (
                  <p className="text-sm md:text-lg lg:text-xl mb-4 md:mb-6">
                    {banner.subtitle}
                  </p>
                )}
                {banner.buttonText && banner.buttonLink && (
                  <a
                    href={banner.buttonLink}
                    className="inline-block bg-white text-gray-900 px-6 py-2 md:px-8 md:py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
                  >
                    {banner.buttonText}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 左右切换按钮 */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full transition-all duration-300 shadow-lg"
        aria-label="上一张"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full transition-all duration-300 shadow-lg"
        aria-label="下一张"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* 指示器 */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`切换到第${index + 1}张图片`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerComponent;