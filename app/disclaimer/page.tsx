import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "免责声明 - 美国地址生成器",
  description: "美国地址生成器的免责声明。本站提供的地址信息仅供测试、学习和研究使用，请勿用于非法用途。",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-2xl px-6 py-5 flex items-center gap-3">
          <a
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            aria-label="返回首页"
          >
            <div className="rounded-lg bg-primary p-2">
              <MapPin className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight text-balance">
                美国地址生成器
              </h1>
              <p className="text-sm text-muted-foreground">
                专业的美国地址生成工具，支持生成美国真实地址、虚拟地址及免税州地址
              </p>
            </div>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-2xl w-full px-6 py-10 flex-1">
        <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
          <div className="h-1.5 bg-primary w-full" />
          <article className="px-6 pt-6 pb-6 text-sm">
            <h2 className="text-lg font-bold mb-4 text-primary">免责声明</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              欢迎访问美国地址生成器（以下简称「本站」）。在使用本站服务之前，请您仔细阅读以下免责声明。
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">1. 服务用途</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              本站提供的所有地址信息（包括但不限于虚拟地址和真实地址）仅供软件测试、注册验证学习、海淘转运估算及学术研究使用。本站不鼓励也不支持任何形式的欺诈、非法注册或其他违法行为。
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">2. 数据来源与准确性</h3>
            <ul className="list-disc pl-5 text-muted-foreground mb-4 space-y-1">
              <li>
                <strong className="text-foreground">虚拟地址：</strong>由算法随机生成，不对应现实世界中的真实物理位置。
              </li>
              <li>
                <strong className="text-foreground">真实地址：</strong>来源于公开的地理信息数据或公共记录。虽然我们努力确保数据的准确性，但不对地址的时效性、完整性或特定用途的适用性做任何保证。
              </li>
            </ul>

            <h3 className="text-base font-semibold text-foreground mb-2">3. 用户责任</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              用户在使用本站生成的地址信息时，应自行承担所有风险和法律责任。如果用户将本站数据用于非法用途（如信用卡欺诈、虚假身份认证等），由此产生的一切法律后果由用户自行承担，本站概不负责。
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">4. 隐私保护</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              本站尊重用户隐私。我们在生成地址的过程中不会收集用户的个人身份信息。所有生成的地址数据均为公开或随机数据，不涉及特定个人的隐私。
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">5. 条款修改</h3>
            <p className="text-muted-foreground leading-relaxed">
              本站保留随时修改本免责声明的权利。修改后的条款一旦公布即生效，恕不另行通知。
            </p>
          </article>
        </div>
      </main>

      <footer className="border-t border-border mt-auto">
        <div className="mx-auto max-w-2xl px-6 py-6 text-center">
          <p className="text-xs text-muted-foreground text-balance mb-4">
            虚拟地址为随机生成，不对应真实地点。真实地址来自住宅、公共建筑与地标，仅供测试使用。
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/disclaimer" className="text-foreground font-medium transition-colors">
              声明
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              关于本站
            </Link>
            <a
              href="https://climate.stripe.com/hurcRu"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              环保捐助
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
