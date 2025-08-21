import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore, useUIStore } from '../store';

/**
 * 购物车侧边栏组件
 * 显示购物车商品列表、数量调整和结算功能
 */
const CartSidebar: React.FC = () => {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCartStore();
  const { isCartOpen, closeCart } = useUIStore();
  
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  /**
   * 增加商品数量
   * @param itemId 购物车项目ID
   * @param currentQuantity 当前数量
   */
  const handleIncreaseQuantity = (itemId: string, currentQuantity: number) => {
    updateQuantity(itemId, currentQuantity + 1);
  };

  /**
   * 减少商品数量
   * @param itemId 购物车项目ID
   * @param currentQuantity 当前数量
   */
  const handleDecreaseQuantity = (itemId: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateQuantity(itemId, currentQuantity - 1);
    }
  };

  /**
   * 获取尺码名称
   * @param sizeId 尺码ID
   * @param sizes 尺码列表
   * @returns 尺码名称
   */
  const getSizeName = (sizeId: string, sizes: any[]) => {
    const size = sizes.find(s => s.id === sizeId);
    return size ? size.name : sizeId;
  };

  /**
   * 获取颜色名称
   * @param colorId 颜色ID
   * @param colors 颜色列表
   * @returns 颜色名称
   */
  const getColorName = (colorId: string, colors: any[]) => {
    const color = colors.find(c => c.id === colorId);
    return color ? color.name : colorId;
  };

  /**
   * 格式化价格显示
   */
  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  if (!isCartOpen) {
    return null;
  }

  return (
    <>
      {/* 遮罩层 */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
        onClick={closeCart}
      />
      
      {/* 侧边栏 */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-xl">
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">
              购物车 ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="关闭购物车"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 购物车内容 */}
        <div className="flex flex-col h-full">
          {items.length === 0 ? (
            /* 空购物车状态 */
            <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">购物车为空</h3>
              <p className="text-gray-500 text-center mb-6">
                还没有添加任何商品，去逛逛吧！
              </p>
              <button
                onClick={closeCart}
                className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-full font-medium transition-colors duration-200"
              >
                继续购物
              </button>
            </div>
          ) : (
            <>
              {/* 商品列表 */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 bg-gray-50 rounded-lg p-3">
                    {/* 商品图片 */}
                    <div className="w-16 h-16 bg-white rounded-md overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* 商品信息 */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm line-clamp-1 mb-1">
                        {item.product.name}
                      </h4>
                      <div className="text-xs text-gray-500 mb-2">
                        <span>尺码: {getSizeName(item.sizeId, item.product.sizes)}</span>
                        <span className="mx-2">|</span>
                        <span>颜色: {getColorName(item.colorId, item.product.colors)}</span>
                      </div>
                      
                      {/* 价格和数量控制 */}
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 text-sm">
                          {formatPrice(item.product.price)}
                        </span>
                        
                        {/* 数量控制 */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                            className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3 text-gray-600" />
                          </button>
                          <span className="text-sm font-medium text-gray-900 min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                            className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
                          >
                            <Plus className="w-3 h-3 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 删除按钮 */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors duration-200 flex-shrink-0"
                      aria-label="删除商品"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 底部结算区域 */}
              <div className="border-t border-gray-200 p-4 space-y-4">
                {/* 总价 */}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">总计:</span>
                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                {/* 结算按钮 */}
                <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition-colors duration-200">
                  去结算
                </button>
                
                {/* 继续购物 */}
                <button
                  onClick={closeCart}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  继续购物
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;