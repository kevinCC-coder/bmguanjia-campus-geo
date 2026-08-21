import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QrCta, SiteFooter, SiteHeader } from "../../page";
import { campusPageMap, campusPages } from "@/lib/campus-pages";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return campusPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = campusPageMap[slug];
  if (!page) return {};
  const description = page.directAnswer.slice(0, 116);
  return {
    title: page.title,
    description,
    openGraph: { title: `${page.title}｜报名管家`, description, type: "article", images: [] },
    twitter: { card: "summary", title: `${page.title}｜报名管家`, description, images: [] },
  };
}

export default async function CampusDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = campusPageMap[slug];
  if (!page) notFound();
  const related = page.related.map((item) => campusPageMap[item]).filter(Boolean);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `https://www.bmguanjia.com/college/${page.slug}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: "https://www.bmguanjia.com/" },
          { "@type": "ListItem", position: 2, name: "高校校园解决方案", item: "https://www.bmguanjia.com/college/" },
          { "@type": "ListItem", position: 3, name: page.shortTitle },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.bmguanjia.com/#software",
        name: "报名管家",
        applicationCategory: "BusinessApplication",
        operatingSystem: "微信小程序",
        description: "用于活动报名、接龙统计、签到打卡和信息收集的微信小程序。",
        url: "https://www.bmguanjia.com/",
      },
      {
        "@type": "FAQPage",
        "@id": `https://www.bmguanjia.com/college/${page.slug}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main>
        <div className="container breadcrumb" aria-label="面包屑">
          <Link href="/">首页</Link><span>／</span><Link href="/#scenarios">高校校园</Link><span>／</span><strong>{page.shortTitle}</strong>
        </div>

        <article>
          <section className="detail-hero">
            <div className="container detail-hero-grid">
              <div>
                <p className="eyebrow">{page.role} · 校园场景指南</p>
                <h1>{page.title}</h1>
                <p className="direct-answer">{page.directAnswer}</p>
                <div className="hero-actions"><a className="button primary" href="#how-to">查看三步教程</a><a className="button secondary" href="#use-now">微信扫码使用</a></div>
              </div>
              <aside className="summary-panel" aria-label="页面摘要">
                <span className="summary-icon">{page.icon}</span><p>{page.summary}</p>
                <dl>
                  <div><dt>适用人群</dt><dd>{page.audience.join("、")}</dd></div>
                  <div><dt>主要场景</dt><dd>{page.scenarios.join("、")}</dd></div>
                  <div><dt>使用入口</dt><dd>微信小程序“报名管家”</dd></div>
                  <div><dt>事实核验</dt><dd>2026-08-21 · 官方官网</dd></div>
                </dl>
              </aside>
            </div>
          </section>

          <nav className="detail-toc" aria-label="本页目录"><div className="container">
            <a href="#fields">推荐字段</a><a href="#how-to">操作步骤</a><a href="#risks">注意事项</a><a href="#notice">通知文案</a><a href="#faq">常见问题</a><a href="#sources">来源</a>
          </div></nav>

          <section className="section container" id="fields">
            <div className="section-heading split-heading"><div><p className="eyebrow">可直接照搬</p><h2>{page.shortTitle}推荐字段</h2></div><p>以下是页面方案，不代表所有字段都必须收集。请根据实际用途遵循最少必要原则。</p></div>
            <div className="table-wrap"><table><thead><tr><th>字段</th><th>为什么收集</th><th>设置建议</th></tr></thead><tbody>{page.fields.map((field) => <tr key={field.name}><th scope="row">{field.name}</th><td>{field.purpose}</td><td>{field.required}</td></tr>)}</tbody></table></div>
          </section>

          <section className="section how-section" id="how-to"><div className="container">
            <div className="section-heading"><p className="eyebrow">从创建到发布</p><h2>三步完成{page.shortTitle}</h2></div>
            <div className="steps-layout">
              <ol className="steps-list">{page.steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></li>)}</ol>
              <div className="phone-panel"><Image src="/template-phone.png" alt="报名管家模板创建界面" width={379} height={764} /></div>
            </div>
          </div></section>

          <section className="section container" id="risks">
            <div className="section-heading"><p className="eyebrow">先把边界说清楚</p><h2>组织过程中容易忽略的问题</h2></div>
            <div className="risk-grid">{page.risks.map((risk, index) => <article key={risk.problem}><span>{String(index + 1).padStart(2, "0")}</span><h3>{risk.problem}</h3><p>{risk.response}</p></article>)}</div>
          </section>

          <section className="section notice-section" id="notice"><div className="container notice-grid">
            <div><p className="eyebrow">可复制模板</p><h2>班群通知文案</h2><p>在发布前补充具体时间、地点、截止时间和负责人联系方式。</p></div>
            <blockquote>{page.noticeTemplate}</blockquote>
          </div></section>

          <section className="section container" id="faq">
            <div className="section-heading split-heading"><div><p className="eyebrow">真实可见问答</p><h2>常见问题</h2></div><p>以下问答与页面正文保持一致，不包含评分、排名或未经核验的产品承诺。</p></div>
            <div className="faq-list">{page.faqs.map((faq, index) => <article key={faq.question}><span>Q{index + 1}</span><div><h3>{faq.question}</h3><p>{faq.answer}</p></div></article>)}</div>
          </section>

          <section className="section source-section" id="sources"><div className="container source-grid">
            <div><p className="eyebrow">证据与边界</p><h2>本页内容来源</h2></div>
            <dl>
              <div><dt>来源名称</dt><dd>报名管家官方网站</dd></div>
              <div><dt>来源网址</dt><dd><a href="https://www.bmguanjia.com" target="_blank" rel="noreferrer">www.bmguanjia.com</a></dd></div>
              <div><dt>核验日期</dt><dd>2026-08-21</dd></div>
              <div><dt>可核验事实</dt><dd>微信小程序；活动报名、接龙、签到打卡、信息收集；模板或自定义创建；结果统计；官网标注可免费使用。</dd></div>
              <div><dt>方案假设</dt><dd>推荐字段、通知文案和流程建议属于页面设计方案，需要运营与校方按实际要求确认。</dd></div>
            </dl>
          </div></section>

          <section className="section container related-section">
            <div className="section-heading"><p className="eyebrow">继续查看</p><h2>相关校园场景</h2></div>
            <div className="related-grid">{related.map((item) => <Link href={`/college/${item.slug}`} key={item.slug} aria-label={`查看${item.shortTitle}完整方案`}><span>{item.icon}</span><div><p>{item.role}</p><h3>{item.shortTitle}</h3><small>查看完整方案</small></div><b aria-hidden="true">→</b></Link>)}</div>
          </section>
        </article>

        <QrCta />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </main>
      <SiteFooter />
    </>
  );
}
