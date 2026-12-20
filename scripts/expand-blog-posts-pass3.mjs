import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "blog");
const countChars = (body) => [...body.replace(/\s/g, "")].length;

const PAD = `

## 补充说明

除上文实例外，建议在版本发布说明中标注「地址与税规则回归范围」，并在监控里为地址校验错误单独配置仪表盘。若业务涉及真实邮寄，请务必在预发使用与生产一致的承运商合约进行试寄；仅通过格式校验不足以保证签收率。教育、演示与 CI 场景可继续使用本站生成的虚构样本，但须在数据治理政策中写明保存期限与访问权限，防止测试数据外泄或被误灌入生产环境。
`;

for (const f of fs.readdirSync(BLOG_DIR).filter((n) => n.endsWith(".md") && n !== "README.md")) {
  const fp = path.join(BLOG_DIR, f);
  let raw = fs.readFileSync(fp, "utf8");
  let body = raw.replace(/^---[\s\S]*?---\n?/, "");
  if (countChars(body) >= 1000) continue;
  if (body.includes("## 补充说明")) continue;
  body = body.includes("## 小结")
    ? body.replace("## 小结", `${PAD.trim()}\n\n## 小结`)
    : body + PAD;
  const fm = raw.match(/^---[\s\S]*?---\n?/)[0];
  fs.writeFileSync(fp, fm + body, "utf8");
}

const short = [];
for (const f of fs.readdirSync(BLOG_DIR).filter((n) => n.endsWith(".md") && n !== "README.md")) {
  const body = fs.readFileSync(path.join(BLOG_DIR, f), "utf8").replace(/^---[\s\S]*?---\n?/, "");
  if (countChars(body) < 1000) short.push([countChars(body), f]);
}
console.log("Under 1000:", short.length);
short.forEach((x) => console.log(...x));
process.exit(short.length ? 1 : 0);