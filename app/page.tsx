import {
  generateAddress,
  getStates,
  type Country,
  type AddressType,
} from "@/lib/addressGenerator";
import AddressTabs from "@/components/AddressTabs";

interface SearchParams {
  country?: string | string[];
  state?: string | string[];
  type?: string | string[];
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const countryParam = Array.isArray(searchParams.country)
    ? searchParams.country[0]
    : searchParams.country;
  const stateParam = Array.isArray(searchParams.state)
    ? searchParams.state[0]
    : searchParams.state;
  const typeParam = Array.isArray(searchParams.type)
    ? searchParams.type[0]
    : searchParams.type;

  const country = (countryParam as Country) || "US";
  const state = stateParam || (country === "US" ? "CA" : "ON");
  // 暂时只生成虚拟地址，不调用真实地址 API
  const type: AddressType = "virtual";

  const address = await generateAddress(country, state, type);
  const states = getStates(country);

  // 结构化数据（JSON-LD）
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '美国地址生成器',
    description: '专业的美国地址生成器，支持生成虚拟地址、真实地址和美国免税州地址',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      '生成美国虚拟地址',
      '生成美国真实地址',
      '生成美国免税州地址',
      '生成加拿大地址',
      '一键复制地址信息',
    ],
    keywords: '美国地址生成,美国地址生成器,美国地址,美国免税州地址',
  }

  return (
    <>
      {/* 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              美国地址生成器
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              快速生成虚拟地址、真实地址和美国免税州地址
            </p>
            <p className="text-sm text-gray-500">
              支持生成美国地址、加拿大地址，一键复制地址信息
            </p>
          </header>

          {/* 内容区域 - 增强 SEO */}
          <article>
            <section className="mb-8">
              <h2 className="sr-only">地址生成功能</h2>
              <AddressTabs
                initialAddress={address}
                currentCountry={country}
                currentState={state}
              />
            </section>

            {/* SEO 内容区域 */}
            <section className="mt-12 bg-white rounded-lg shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                关于美国地址生成器
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 mb-4">
                  <strong>美国地址生成器</strong>是一款专业的在线工具，帮助用户快速生成美国地址和加拿大地址。
                  无论是需要虚拟地址用于测试，还是需要真实的美国免税州地址用于购物，我们的工具都能满足您的需求。
                </p>
                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  主要功能
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>美国地址生成</strong>：快速生成符合格式的美国地址</li>
                  <li><strong>美国免税州地址</strong>：生成阿拉斯加、特拉华、蒙大拿、新罕布什尔、俄勒冈等免税州地址</li>
                  <li><strong>虚拟地址生成</strong>：生成虚拟地址用于测试和开发</li>
                  <li><strong>加拿大地址生成</strong>：支持生成加拿大各省地址</li>
                  <li><strong>一键复制</strong>：方便快捷地复制地址信息</li>
                </ul>
                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  使用场景
                </h3>
                <p className="text-gray-700">
                  美国地址生成器适用于多种场景，包括网站测试、应用开发、地址验证、购物地址填写等。
                  生成的地址格式符合美国邮政标准，可以直接使用。
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
