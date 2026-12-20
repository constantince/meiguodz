# 博客文章目录

本目录存放站点 Markdown 博客原文（共 30 篇）。站点通过 `lib/blog.ts` 读取并在 `/blog` 路由展示。

- 每篇文章使用 YAML frontmatter：`title`、`description`、`date`、`tags`
- 正文为 Markdown（支持 `##` 标题、列表、**加粗**与链接）
- 每篇正文（不含 frontmatter）不少于约 **1000 个汉字**（按去空白字符统计）

如需批量重建，可运行：`node scripts/seed-blog-posts.mjs`  
扩充或校验字数：`node scripts/expand-blog-posts-pass2.mjs`（及 pass3）、`node scripts/replace-generic-blog-sections.mjs`