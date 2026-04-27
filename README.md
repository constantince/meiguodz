# 美国地址生成器

一个基于 Next.js 和 Tailwind CSS 的 SaaS 工具，用于生成美国地址和加拿大地址。

## 功能特性

- ✅ 生成虚拟地址
- ✅ 生成真实地址（通过 OpenStreetMap API）
- ✅ 生成美国免税州地址（真实）
- ✅ 支持美国和加拿大
- ✅ 支持所有州/省选择
- ✅ 一键复制地址信息
- ✅ SEO 优化
- ✅ 响应式设计，支持移动端

## 技术栈

- **Next.js 14** - React 框架，支持 SSR
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **OpenStreetMap Nominatim API** - 获取真实地址
- **Faker API** - 生成用户信息

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 运行开发服务器：
```bash
npm run dev
```

3. 打开浏览器访问：
```
http://localhost:3000
```

## 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
├── app/
│   ├── layout.tsx          # 根布局，包含 SEO meta 信息
│   ├── page.tsx            # 主页面（SSR）
│   └── globals.css         # 全局样式
├── components/
│   ├── AddressDisplay.tsx  # 地址展示组件
│   └── AddressControls.tsx # 控制面板组件
├── lib/
│   └── addressGenerator.ts # 地址生成逻辑
└── public/                 # 静态资源
```

## SEO 关键词

- 美国地址生成
- 美国地址生成器
- 美国地址
- 美国免税州地址

## 主题色

- 主色调：`#5bb254`

## 许可证

MIT

### 在线地址
[美国地址](https://www.meiguodz.com/)
