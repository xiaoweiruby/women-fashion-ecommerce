import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
  className?: string;
  layout?: 'grid' | 'list';
}

/**
 * 商品卡片组件
 * 用于展示商品信息，包括图片、名称、价格、评分等
 */
const ProductCard: React.FC<ProductCardProps> = ({ product, className = '', layout = 'grid' }) => {
  const { addItem } = useCartStore();

  /**
   * 添加商品到购物车
   * 默认选择第一个可用的尺码和颜色
   */
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // 使用默认选项添加到购物车
    const defaultSize = product.sizes[0]?.name || '';
    const defaultColor = product.colors[0]?.id || '';
    
    addItem(product, 1, defaultSize, defaultColor);
  };

  /**
   * 格式化价格显示
   */
  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  /**
   * 渲染星级评分
   */
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  if (layout === 'list') {
    return (
      <div className={`group cursor-pointer ${className}`}>
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
          <div className="flex">
            {/* 商品图片 */}
            <Link to={`/product/${product.id}`} className="block">
              <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden bg-gray-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* 标签 */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
                      新品
                    </span>
                  )}
                  {product.isHot && (
                    <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                      热销
                    </span>
                  )}
                </div>

                {/* 库存状态 */}
                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="bg-white text-gray-900 text-sm font-medium px-3 py-1 rounded">
                      暂时缺货
                    </span>
                  </div>
                )}
              </div>
            </Link>

            {/* 商品信息 */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <Link to={`/product/${product.id}`} className="block">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {product.description}
                  </p>

                  {/* 评分 */}
                  <div className="flex items-center gap-1 mb-4">
                    <div className="flex items-center">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-sm text-gray-500 ml-1">({product.reviewCount})</span>
                  </div>

                  {/* 颜色选择 */}
                  {product.colors.length > 0 && (
                    <div className="flex items-center gap-1 mb-4">
                      <span className="text-xs text-gray-500 mr-1">颜色:</span>
                      {product.colors.slice(0, 6).map((color) => (
                        <div
                          key={color.id}
                          className="w-5 h-5 rounded-full border border-gray-300"
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                      {product.colors.length > 6 && (
                        <span className="text-xs text-gray-500">+{product.colors.length - 6}</span>
                      )}
                    </div>
                  )}
                </div>
              </Link>

              {/* 底部操作区 */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    className="p-2 text-gray-600 hover:text-red-500 transition-colors duration-200"
                    aria-label="收藏商品"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    加入购物车
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group cursor-pointer ${className}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <Link to={`/product/${product.id}`} className="block">
          {/* 商品图片 */}
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          
            {/* 标签 */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isNew && (
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">
                  新品
                </span>
              )}
              {product.isHot && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                  热销
                </span>
              )}
            </div>

          {/* 悬浮操作按钮 */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              className="bg-white hover:bg-gray-50 text-gray-700 p-2 rounded-full shadow-md transition-colors duration-200"
              aria-label="添加到收藏"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>

            {/* 快速添加到购物车按钮 */}
            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={handleAddToCart}
                className="bg-gray-900 hover:bg-gray-800 text-white p-2 rounded-full shadow-md transition-colors duration-200"
                aria-label="添加到购物车"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Link>

        {/* 商品信息 */}
        <div className="p-4">
          <Link to={`/product/${product.id}`} className="block">
            {/* 商品名称 */}
            <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 group-hover:text-gray-700 transition-colors duration-200">
              {product.name}
            </h3>

            {/* 商品描述 */}
            <p className="text-sm text-gray-500 mb-2 line-clamp-1">
              {product.description}
            </p>

            {/* 评分和评论数 */}
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center">
                {renderStars(product.rating)}
              </div>
              <span className="text-sm text-gray-500 ml-1">
                ({product.reviewCount})
              </span>
            </div>

            {/* 价格 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              
              {/* 库存状态 */}
              <div className="text-right">
                {product.stock === 0 && (
                  <span className="text-xs text-red-500 font-medium">
                    缺货
                  </span>
                )}
                {product.stock > 0 && product.stock <= 5 && (
                  <span className="text-xs text-orange-500 font-medium">
                    仅剩{product.stock}件
                  </span>
                )}
              </div>
            </div>
          </Link>

            {/* 颜色选项预览 */}
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1 mt-2">
                <span className="text-xs text-gray-500 mr-1">颜色:</span>
                {product.colors.slice(0, 4).map((color) => (
                  <div
                    key={color.id}
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colors.length > 4 && (
                  <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
                )}
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;