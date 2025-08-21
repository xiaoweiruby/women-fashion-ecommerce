import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Filter, X } from 'lucide-react';
import { mockCategories } from '../data/mockData';

/**
 * 商品筛选组件
 * 提供分类、价格、尺码、颜色等筛选功能
 */
interface ProductFilterProps {
  onFilterChange: (filters: FilterState) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  sortBy: string;
}

const ProductFilter: React.FC<ProductFilterProps> = ({ onFilterChange, isOpen, onToggle }) => {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    priceRange: [0, 2000],
    sizes: [],
    colors: [],
    sortBy: 'default'
  });

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    size: true,
    color: true
  });

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { id: 'black', name: '黑色', hex: '#000000' },
    { id: 'white', name: '白色', hex: '#FFFFFF' },
    { id: 'gray', name: '灰色', hex: '#808080' },
    { id: 'beige', name: '米色', hex: '#F5F5DC' },
    { id: 'navy', name: '深蓝', hex: '#000080' },
    { id: 'pink', name: '粉色', hex: '#FFC0CB' }
  ];

  const sortOptions = [
    { value: 'default', label: '默认排序' },
    { value: 'price-asc', label: '价格从低到高' },
    { value: 'price-desc', label: '价格从高到低' },
    { value: 'newest', label: '最新上架' },
    { value: 'rating', label: '评分最高' }
  ];

  /**
   * 切换筛选区域展开状态
   */
  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  /**
   * 更新筛选条件
   */
  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  /**
   * 处理分类选择
   */
  const handleCategoryChange = (categoryId: string) => {
    updateFilters({ category: categoryId === filters.category ? '' : categoryId });
  };

  /**
   * 处理尺码选择
   */
  const handleSizeToggle = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    updateFilters({ sizes: newSizes });
  };

  /**
   * 处理颜色选择
   */
  const handleColorToggle = (colorId: string) => {
    const newColors = filters.colors.includes(colorId)
      ? filters.colors.filter(c => c !== colorId)
      : [...filters.colors, colorId];
    updateFilters({ colors: newColors });
  };

  /**
   * 清除所有筛选条件
   */
  const clearAllFilters = () => {
    const defaultFilters: FilterState = {
      category: '',
      priceRange: [0, 2000],
      sizes: [],
      colors: [],
      sortBy: 'default'
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  /**
   * 检查是否有活跃的筛选条件
   */
  const hasActiveFilters = () => {
    return filters.category || 
           filters.sizes.length > 0 || 
           filters.colors.length > 0 || 
           filters.priceRange[0] > 0 || 
           filters.priceRange[1] < 2000 ||
           filters.sortBy !== 'default';
  };

  return (
    <>
      {/* 移动端筛选按钮 */}
      <div className="lg:hidden mb-4">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        >
          <Filter className="w-4 h-4" />
          <span>筛选</span>
          {hasActiveFilters() && (
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
          )}
        </button>
      </div>

      {/* 筛选面板 */}
      <div className={`
        ${isOpen ? 'block' : 'hidden'} lg:block
        fixed lg:static inset-0 lg:inset-auto z-50 lg:z-auto
        bg-black bg-opacity-50 lg:bg-transparent
      `}>
        <div className="
          absolute lg:static right-0 top-0 h-full w-80 lg:w-full
          bg-white lg:bg-transparent overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          lg:transform-none
        ">
          {/* 移动端头部 */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">筛选条件</h3>
            <button
              onClick={onToggle}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-4 lg:p-0 space-y-6">
            {/* 清除筛选 */}
            {hasActiveFilters() && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">筛选条件</span>
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200"
                >
                  清除全部
                </button>
              </div>
            )}

            {/* 排序 */}
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">排序方式</h4>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilters({ sortBy: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 商品分类 */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection('category')}
                className="flex items-center justify-between w-full text-left"
              >
                <h4 className="font-medium text-gray-900">商品分类</h4>
                {expandedSections.category ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {expandedSections.category && (
                <div className="space-y-2">
                  {mockCategories.map(category => (
                    <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category === category.id}
                        onChange={() => handleCategoryChange(category.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{category.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 价格区间 */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection('price')}
                className="flex items-center justify-between w-full text-left"
              >
                <h4 className="font-medium text-gray-900">价格区间</h4>
                {expandedSections.price ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {expandedSections.price && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={filters.priceRange[0]}
                      onChange={(e) => updateFilters({ 
                        priceRange: [Number(e.target.value), filters.priceRange[1]] 
                      })}
                      className="w-20 p-2 border border-gray-300 rounded text-sm"
                      placeholder="最低价"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      value={filters.priceRange[1]}
                      onChange={(e) => updateFilters({ 
                        priceRange: [filters.priceRange[0], Number(e.target.value)] 
                      })}
                      className="w-20 p-2 border border-gray-300 rounded text-sm"
                      placeholder="最高价"
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    ¥{filters.priceRange[0]} - ¥{filters.priceRange[1]}
                  </div>
                </div>
              )}
            </div>

            {/* 尺码 */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection('size')}
                className="flex items-center justify-between w-full text-left"
              >
                <h4 className="font-medium text-gray-900">尺码</h4>
                {expandedSections.size ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {expandedSections.size && (
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`
                        px-3 py-2 text-sm border rounded-lg transition-colors duration-200
                        ${filters.sizes.includes(size)
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 颜色 */}
            <div className="space-y-3">
              <button
                onClick={() => toggleSection('color')}
                className="flex items-center justify-between w-full text-left"
              >
                <h4 className="font-medium text-gray-900">颜色</h4>
                {expandedSections.color ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {expandedSections.color && (
                <div className="grid grid-cols-3 gap-2">
                  {colors.map(color => (
                    <button
                      key={color.id}
                      onClick={() => handleColorToggle(color.id)}
                      className={`
                        flex items-center gap-2 px-3 py-2 text-sm border rounded-lg transition-colors duration-200
                        ${filters.colors.includes(color.id)
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                        }
                      `}
                    >
                      <div 
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="text-xs">{color.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 移动端底部按钮 */}
          <div className="lg:hidden p-4 border-t border-gray-200">
            <button
              onClick={onToggle}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition-colors duration-200"
            >
              应用筛选
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductFilter;