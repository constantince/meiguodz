import fs from "fs";
import path from "path";

const blogDir = path.join(process.cwd(), "blog");
const count = fs.existsSync(blogDir)
  ? fs.readdirSync(blogDir).filter((n) => n.endsWith(".md") && n !== "README.md").length
  : 0;

console.log(`blog/ 目录现有 ${count} 篇文章（不含 README）。`);
if (count >= 30) {
  console.log("已满足 30 篇，无需重新生成。");
  process.exit(0);
}

console.error("文章数量不足，请检查 blog/*.md 或从版本库恢复。");
process.exit(1);