# 女装电商网站 👗

一个现代化的女装电商网站，采用简洁优雅的设计风格，参考 Zara 和 H&M 的用户体验，提供完整的在线购物功能。

## ✨ 功能特性

### 🏠 首页
- 精美轮播图展示
- 新品推荐模块
- 热销商品展示
- 响应式设计，完美适配移动端

### 🛍️ 购物功能
- 商品列表页面，支持分类筛选
- 详细的商品信息页面
- 购物车功能（添加、删除、数量调整）
- 实时价格计算

### 👤 用户系统
- 用户注册和登录
- 个人信息管理
- 订单历史查看

### 🎨 设计特色
- 黑白灰主色调，简洁现代
- 米色和深蓝色点缀，提升视觉层次
- 移动端优先的响应式设计
- 流畅的交互动画

## 🛠️ 技术栈

### 前端
- **React 18** - 现代化的前端框架
- **TypeScript** - 类型安全的开发体验
- **Vite** - 快速的构建工具
- **TailwindCSS** - 实用优先的CSS框架
- **React Router** - 客户端路由管理
- **Zustand** - 轻量级状态管理
- **Headless UI** - 无样式的可访问组件
- **Heroicons** - 精美的图标库

### 后端（计划）
- **Supabase** - 后端即服务平台
- **PostgreSQL** - 关系型数据库
- **实时数据同步** - 购物车和订单状态实时更新

## 📦 安装和运行

### 环境要求
- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖
```bash
# 克隆项目
git clone <repository-url>
cd 电子商务

# 安装依赖
pnpm install
```

### 开发环境
```bash
# 启动开发服务器
pnpm run dev

# 访问地址：http://localhost:5173
```

### 构建生产版本
```bash
# 构建项目
pnpm run build

# 预览构建结果
pnpm run preview
```

### 代码检查
```bash
# ESLint 检查
pnpm run lint

# TypeScript 类型检查
pnpm run type-check
```

## 📁 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Banner.tsx      # 轮播图组件
│   ├── CartSidebar.tsx # 购物车侧边栏
│   ├── Header.tsx      # 页面头部
│   ├── Footer.tsx      # 页面底部
│   ├── ProductCard.tsx # 商品卡片
│   └── ...
├── pages/              # 页面组件
│   ├── Home.tsx        # 首页
│   ├── Products.tsx    # 商品列表页
│   ├── ProductDetail.tsx # 商品详情页
│   └── Auth.tsx        # 登录注册页
├── store/              # 状态管理
│   ├── cartStore.ts    # 购物车状态
│   ├── userStore.ts    # 用户状态
│   └── uiStore.ts      # UI状态
├── types/              # TypeScript 类型定义
├── data/               # 模拟数据
├── hooks/              # 自定义 Hooks
└── lib/                # 工具函数
```

## 🎯 核心功能实现

### 状态管理
使用 Zustand 实现轻量级状态管理：
- `useCartStore` - 购物车状态管理
- `useUserStore` - 用户登录状态
- `useUIStore` - UI 交互状态

### 响应式设计
- 移动端优先的设计理念
- 使用 TailwindCSS 的响应式工具类
- 完美适配手机、平板、桌面端

### 类型安全
- 完整的 TypeScript 类型定义
- 严格的类型检查
- 良好的开发体验

## 🚀 部署

项目支持多种部署方式：

### Vercel（推荐）
```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Netlify
```bash
# 构建项目
pnpm run build

# 上传 dist 目录到 Netlify
```

## 📝 开发规范

### Git 提交规范
遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：
- `feat`: 新功能
- `fix`: 修复问题
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

### 代码风格
- 使用 ESLint 和 Prettier 保持代码一致性
- 遵循 React 和 TypeScript 最佳实践
- 组件采用函数式编程风格

## 🔮 未来计划

- [ ] 集成 Supabase 后端服务
- [ ] 实现用户认证和授权
- [ ] 添加支付功能
- [ ] 实现订单管理系统
- [ ] 添加商品搜索功能
- [ ] 实现商品评价系统
- [ ] 添加多语言支持
- [ ] 性能优化和SEO

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开发者**: 小陈  
**联系方式**: [您的邮箱]  
**项目地址**: [GitHub仓库地址]  

> 💡 这是一个学习项目，展示了现代前端开发的最佳实践和设计理念。
