# 美国地址生成器 - Chrome 插件

与网站 [meiguodz.com](https://meiguodz.com) 主体功能一致的浏览器扩展：生成美国虚拟/真实地址与虚拟身份，支持州选择与免税州筛选。

## 功能

- **虚拟地址**：随机生成符合美国格式的街道、城市、州、ZIP
- **真实地址**：从内置地标/公共建筑地址库中随机选取
- **虚拟身份**：随机姓名、电话、邮箱、出生日期（仅虚拟地址时显示）
- **选择州**：指定州或任意州（随机）
- **仅限免税州**：勾选后仅从 AK、DE、MT、NH、OR 中随机
- **一键复制**：各字段与完整地址均可复制到剪贴板

## 安装

1. 在 Chrome 中打开 `chrome://extensions/`，开启右上角「开发者模式」。
2. 点击「加载已解压的扩展程序」，选择本目录 `meiguodz_chrome`。
3. 安装后点击工具栏中的扩展图标即可打开弹窗使用。

可选：在 `meiguodz_chrome` 下创建 `icons` 目录，放入 `icon16.png`、`icon32.png`、`icon48.png`，并在 `manifest.json` 的 `action.default_icon` 与 `icons` 中引用，即可自定义扩展图标；不配置则使用 Chrome 默认图标。

## 文件说明

- `manifest.json` - 扩展配置（Manifest V3）
- `popup.html` - 弹窗页面结构
- `popup.css` - 样式（与网站主题变量一致）
- `data.js` - 州列表、街道/城市/ZIP/真实地址与身份数据
- `popup.js` - 生成逻辑与 UI 交互
- `icons/` - 可选，扩展图标（16/32/48 PNG）

## 风格说明

颜色与圆角与主站一致，使用相同的 CSS 变量（如 `--primary`、`--card`、`--border`、`--radius`）。
