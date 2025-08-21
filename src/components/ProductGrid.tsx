import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  className?: string;
  showViewAll?: boolean;
  viewAllLink?: string;
  onViewAll?: () => void;
  loading?: boolean;
}

/**
 * 商品网格组件
 * 用于展示商品列表，支持标题、副标题和查看全部功能
 */
const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  subtitle,
  className = '',
  showViewAll = false,
  viewAllLink,
  onViewAll,
  loading = false
}) => {
  /**
   * 渲染加载状态的骨架屏
   */
  const renderSkeleton = () => {
    return Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="animate-pulse">
        <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    ));
  };

  /**
   * 渲染空状态
   */
  const renderEmpty = () => (
    <div className="col-span-full flex flex-col items-center justify-center py-12">
      <div className="text-gray-400 mb-4">
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H7a1 1 0 00-1 1v1m8 0V4.5" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">暂无商品</h3>
      <p className="text-gray-500 text-center max-w-sm">
        当前没有找到相关商品，请稍后再试或浏览其他分类。
      </p>
    </div>
  );

  return (
    <section className={`${className}`}>
      {/* 标题区域 */}
      {(title || subtitle) && (
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            {title && (
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-gray-600 text-sm md:text-base">
                {subtitle}
              </p>
            )}
          </div>
          
          {/* 查看全部按钮 */}
          {showViewAll && (viewAllLink || onViewAll) && (
            viewAllLink ? (
              <Link
                to={viewAllLink}
                className="text-gray-900 hover:text-gray-700 font-medium text-sm md:text-base transition-colors duration-200 flex items-center gap-1 group"
              >
                查看全部
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            ) : (
              <button
                onClick={onViewAll}
                className="text-gray-900 hover:text-gray-700 font-medium text-sm md:text-base transition-colors duration-200 flex items-center gap-1 group"
              >
                查看全部
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            )
          )}
        </div>
      )}

      {/* 商品网格 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {loading ? (
          renderSkeleton()
        ) : products.length === 0 ? (
          renderEmpty()
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="h-full"
            />
          ))
        )}
      </div>

      {/* 加载更多按钮 */}
      {!loading && products.length > 0 && products.length >= 8 && (
        <div className="flex justify-center mt-8">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-full font-medium transition-colors duration-200">
            加载更多
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;