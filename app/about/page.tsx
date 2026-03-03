import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "关于本站 - 专业美国地址生成器",
  description: "了解美国地址生成器。我们提供高质量的美国真实地址和虚拟地址生成服务，支持免税州筛选，适用于各种测试和注册场景。",
};

export default function AboutPage() {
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
            <h2 className="text-lg font-bold mb-4 text-primary">关于本站</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              美国地址生成器致力于为开发者、测试人员及海淘用户提供最便捷、最准确的美国地址数据。无论您是需要用于软件测试的虚拟数据，还是用于填写表单的真实物理地址，我们都能满足您的需求。
            </p>

            <h3 className="text-base font-semibold text-foreground mb-2">我们的核心功能</h3>
            <ul className="list-disc pl-5 text-muted-foreground mb-4 space-y-1">
              <li>
                <strong className="text-foreground">真实地址生成：</strong>基于真实地理数据库，提供包含街道、城市、州、邮编的真实物理地址，有效提高表单验证通过率。
              </li>
              <li>
                <strong className="text-foreground">虚拟地址生成：</strong>快速生成符合美国地址格式的随机数据，保护隐私，适合无需真实位置的测试场景。
              </li>
              <li>
                <strong className="text-foreground">免税州筛选：</strong>一键生成美国五个免税州（阿拉斯加、特拉华、蒙大拿、新罕布什尔、俄勒冈）的地址，帮助海淘用户合理规划成本。
              </li>
              <li>
                <strong className="text-foreground">全美覆盖：</strong>支持美国本土 50 个州的地址生成，数据覆盖面广。
              </li>
            </ul>

            <h3 className="text-base font-semibold text-foreground mb-2">为什么选择我们？</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
            与普通的随机字符串生成器不同，我们的系统经过精心设计，确保生成的地址符合美国邮政服务（USPS）的格式标准。对于“真实地址”模式，我们利用地理编码技术，确保生成的地址在地图上真实存在，极大地提升了数据的可用性。
          </p>

            <h3 className="text-base font-semibold text-foreground mb-2">常见应用场景</h3>
            <ul className="list-disc pl-5 text-muted-foreground mb-4 space-y-1">
              <li>
                <strong className="text-foreground">软件开发与测试：</strong>为注册表单、结账流程、物流系统提供大量测试数据。
              </li>
              <li>
                <strong className="text-foreground">网站注册验证：</strong>部分网站需要填写美国地址才能完成注册，我们的工具可助您轻松通过。
              </li>
              <li>
                <strong className="text-foreground">海淘转运：</strong>在购物网站填写收货地址时，使用免税州地址可节省消费税。
              </li>
              <li>
                <strong className="text-foreground">学术研究：</strong>用于地理信息系统（GIS）或数据分析的样本数据。
              </li>
            </ul>

            <h3 className="text-base font-semibold text-foreground mb-2">联系我们</h3>
            <p className="text-muted-foreground leading-relaxed">
              如果您在使用过程中遇到任何问题，或有任何建议与合作意向，欢迎通过邮件联系我们。我们将持续优化产品，为您提供更好的服务体验。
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
            <Link href="/disclaimer" className="hover:text-foreground transition-colors">
              声明
            </Link>
            <Link href="/about" className="text-foreground font-medium transition-colors">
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
