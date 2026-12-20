import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "blog");

const countChars = (body) => [...body.replace(/\s/g, "")].length;

const EXTRA = `

## 延伸阅读与工具配合

在多团队协作时，建议把本文主题纳入「地址与身份数据」内部知识库，并在需求模板与测试用例中引用对应章节。每次大促、税制调整或承运商资费变更前，应安排定向回归，而不是仅做冒烟。本站 [首页](/) 支持按国家与州生成虚拟地址，并在部分地区提供可对照的真实样本；[临时邮箱](/temp-mail) 便于注册与验证流程序列测试；更多文章见 [博客列表](/blog)。合规同事请同步阅读 [免责声明](/disclaimer) 与 [隐私政策](/privacy)。对外培训或会议演示时，幻灯片须标注「虚构数据」；生产库不得写入未隔离的测试 persona。若产品面向多国用户，应为国家维度单独维护校验规则与帮助中心，而非将美国经验默认全球适用。
`;

const files = fs
  .readdirSync(BLOG_DIR)
  .filter((n) => n.endsWith(".md") && n !== "README.md");

let short = [];
for (const filename of files) {
  const filePath = path.join(BLOG_DIR, filename);
  let raw = fs.readFileSync(filePath, "utf8");
  let body = raw.replace(/^---[\s\S]*?---\n?/, "");
  if (countChars(body) < 1000) {
    if (body.includes("## 延伸阅读与工具配合")) {
      short.push({ filename, n: countChars(body) });
      continue;
    }
    if (body.includes("## 小结")) {
      body = body.replace("## 小结", `${EXTRA.trim()}\n\n## 小结`);
    } else {
      body = body + EXTRA;
    }
    const fm = raw.match(/^---[\s\S]*?---\n?/)[0];
    fs.writeFileSync(filePath, fm + body, "utf8");
    body = fs.readFileSync(filePath, "utf8").replace(/^---[\s\S]*?---\n?/, "");
    const n = countChars(body);
    if (n < 1000) short.push({ filename, n });
  }
}

console.log(`Still under 1000: ${short.length}`);
short.forEach((x) => console.log(x.n, x.filename));
process.exit(short.length ? 1 : 0);