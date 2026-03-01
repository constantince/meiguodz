"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "什么是美国地址生成器？",
    a: "美国地址生成器是一款在线工具，可快速生成美国虚拟地址或真实地址。支持美国地址生成、美国免税州地址生成，涵盖街道、城市、州、邮编等完整信息，适用于注册、测试、开发等场景。",
  },
  {
    q: "美国地址生成和虚拟地址有什么区别？",
    a: "美国地址生成分为两类：虚拟地址为随机生成的虚构地址，不对应真实地点，适合测试场景；真实地址来自住宅、公共建筑、地标等真实存在的物理地址，可在 Google Maps、USPS 等权威网站验证。",
  },
  {
    q: "什么是美国免税州地址？",
    a: "美国免税州地址指来自无州销售税州的地址，包括阿拉斯加（AK）、特拉华（DE）、蒙大拿（MT）、新罕布什尔（NH）、俄勒冈（OR）。使用美国免税州地址生成可便于了解免税州的地理与邮编分布。",
  },
  {
    q: "美国地址生成器支持哪些州？",
    a: "本美国地址生成器支持美国本土 50 个州，可指定州生成虚拟地址或真实地址，也可勾选「仅限免税州」生成美国免税州地址。",
  },
  {
    q: "如何使用美国地址生成器？",
    a: "选择虚拟地址或真实地址模式，勾选州或免税州选项后，点击生成按钮即可。生成的美国地址可一键复制街道、城市、州、邮编或完整地址，真实地址建议在 Google Maps 或 USPS 上核实。",
  },
];

export function FaqSection() {
  return (
    <section className="mt-12">
      <div className="rounded-lg border border-border bg-card shadow-md overflow-hidden">
        <div className="h-1.5 bg-primary w-full" />
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="rounded-full bg-primary/10 p-2">
              <HelpCircle className="size-4 text-primary" />
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              常见问题
            </span>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-4">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
