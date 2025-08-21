import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

/**
 * 网站页脚组件
 * 包含公司信息、快速链接、客服联系方式和版权信息
 */
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 品牌信息 */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">ELEGANCE</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              致力于为现代女性提供优雅、简约的时尚服装。我们相信简单就是美，每一件衣服都经过精心设计，展现女性的自信与魅力。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                微信
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                微博
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                小红书
              </a>
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="text-gray-300 hover:text-white transition-colors">
                  尺码指南
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-300 hover:text-white transition-colors">
                  配送信息
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-300 hover:text-white transition-colors">
                  退换货政策
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">
                  隐私政策
                </Link>
              </li>
            </ul>
          </div>

          {/* 客服信息 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">联系我们</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">400-888-8888</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">service@elegance.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                <span className="text-gray-300">
                  上海市黄浦区南京东路123号<br />
                  时尚大厦8楼
                </span>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-2">客服时间</p>
              <p className="text-gray-300 text-sm">
                周一至周日 9:00-21:00
              </p>
            </div>
          </div>
        </div>

        {/* 分割线 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>&copy; 2024 ELEGANCE. 保留所有权利。</p>
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                服务条款
              </Link>
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                隐私政策
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie政策
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}