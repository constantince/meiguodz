# 美国地址生成器 - Chrome 插件

与网站 [meiguodz.com](https://meiguodz.com) 主体功能一致的浏览器扩展：生成美国虚拟/真实地址与虚拟身份，支持州选择与免税州筛选。

## 功能

- **虚拟地址**：随机生成符合美国格式的街道、城市、州、ZIP
- **真实地址**：从内置地标/公共建筑地址库中随机选取
- **虚拟身份**：随机姓名、性别、年龄、电话、邮箱、出生日期
- **选择州**：指定州或任意州（随机）
- **仅限免税州**：勾选后仅从 AK、DE、MT、NH、OR 中随机
- **一键复制**：各字段与完整地址均可复制到剪贴板

## 安装

1. 在 Chrome 中打开 `chrome://extensions/`，开启右上角「开发者模式」。
2. 点击「加载已解压的扩展程序」，选择本目录 `meiguodz_chrome`。
3. 安装后点击工具栏中的扩展图标即可打开弹窗使用。

## Chrome Store 上传

1. 确认目录内包含 `manifest.json`、`popup.html`、`popup.css`、`popup.js`、`data.js` 和 `icons/`。
2. 将 `meiguodz_chrome` 目录打包为 zip，或使用项目根目录生成的 `meiguodz_chrome_store.zip`。
3. 在 Chrome Developer Dashboard 新建商品，上传 zip 包。
4. 权限说明可填写：插件使用 `storage` 保存最近一次生成结果；访问 `randomuser.me` 用于生成虚拟身份和虚拟地址；访问 `meiguodz.com` 用于获取真实地址数据。
5. 隐私说明建议写明：插件不收集用户输入的个人信息，只在浏览器本地保存最近一次生成结果。

## 文件说明

- `manifest.json` - 扩展配置（Manifest V3）
- `popup.html` - 弹窗页面结构
- `popup.css` - 样式（与网站主题变量一致）
- `data.js` - 州列表、街道/城市/ZIP/真实地址与身份数据
- `popup.js` - 生成逻辑与 UI 交互
- `icons/` - 扩展图标（16/32/48/128 PNG）

## 风格说明

颜色与圆角与主站一致，使用相同的 CSS 变量（如 `--primary`、`--card`、`--border`、`--radius`）。
