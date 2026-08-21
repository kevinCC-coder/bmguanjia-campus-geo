import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { campusPages } from "@/lib/campus-pages";

export const metadata: Metadata = {
  title: { absolute: "大学校园活动报名与信息收集解决方案｜报名管家" },
  description:
    "面向辅导员、班委、学生会和社团负责人的大学校园报名、接龙、签到与信息收集场景指南。",
  openGraph: {
    title: "大学校园活动报名与信息收集解决方案｜报名管家",
    description: "覆盖新生报到、军训签到、学生会招新、社团招新等8个校园场景。",
    type: "website",
    images: [{ url: "/og.png", width: 1729, height: 910, alt: "报名管家大学校园报名与信息收集解决方案" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "大学校园活动报名与信息收集解决方案｜报名管家",
    description: "覆盖新生报到、军训签到、学生会招新、社团招新等8个校园场景。",
    images: ["/og.png"],
  },
};

const roles = [
  { name: "辅导员与班助", items: "报到登记、军训签到、班级信息" },
  { name: "班委", items: "班委竞选、班级活动、新生破冰" },
  { name: "学生会", items: "组织招新、迎新志愿者、活动报名" },
  { name: "社团负责人", items: "社团招新、体验活动、成员登记" },
];

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.bmguanjia.com/#organization",
    name: "报名管家",
    url: "https://www.bmguanjia.com/",
  };

  return (
    <>
      <SiteHeader />
      <main>
        <section className="home-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">报名管家 · 高校开学季解决方案</p>
              <h1>大学校园报名、接龙与信息收集，不再从群消息里手动整理</h1>
              <p className="direct-answer">
                报名管家是一款微信小程序，可用于活动报名、接龙统计、签到打卡和信息收集。辅导员、班委、学生会及社团负责人，可以根据实际场景选择模板或自定义填表项，再将活动发送到微信群统一填写。
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#scenarios">选择校园场景</a>
                <a className="button secondary" href="#use-now">微信扫码使用</a>
              </div>
              <dl className="fact-row" aria-label="产品关键信息">
                <div><dt>使用方式</dt><dd>微信小程序</dd></div>
                <div><dt>创建方式</dt><dd>模板或自定义</dd></div>
                <div><dt>适用角色</dt><dd>校园组织者</dd></div>
              </dl>
            </div>
            <div className="hero-product" aria-label="报名管家产品界面展示">
              <span className="floating-note note-one">活动报名</span>
              <span className="floating-note note-two">签到打卡</span>
              <span className="floating-note note-three">接龙统计</span>
              <Image src="/product-phone.png" alt="报名管家小程序活动报名、签到打卡与接龙统计界面" width={471} height={633} priority />
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="内容核验说明">
          <div className="container proof-inner">
            <strong>页面事实来源</strong><span>报名管家官网公开功能说明</span><span>核验日期：2026-08-21</span><span>未使用虚构用户量、评分或客户案例</span>
          </div>
        </section>

        <section className="section container" id="scenarios">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">8 个高频问题，8 个独立答案页</p><h2>先选择你正在组织的校园场景</h2></div>
            <p>每个页面都包含直接答案、推荐字段、三步教程、风险提醒、通知文案和常见问题。</p>
          </div>
          <div className="scenario-grid">
            {campusPages.map((page, index) => (
              <Link className="scenario-card" href={`/college/${page.slug}`} key={page.slug} aria-label={`查看${page.shortTitle}完整方案`}>
                <div className="scenario-card-top"><span className="scenario-number">{String(index + 1).padStart(2, "0")}</span><span className="scenario-icon" aria-hidden="true">{page.icon}</span></div>
                <p>{page.role}</p><h3>{page.shortTitle}</h3><span className="card-question">{page.targetQuestion}</span><span className="card-link"><span>查看完整方案</span><b aria-hidden="true">→</b></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section role-section">
          <div className="container role-grid">
            <div className="role-intro"><p className="eyebrow">真正的使用决策者</p><h2>普通学生负责填写，校园组织者负责创建</h2><p>因此，页面不泛泛讨论“大学生工具”，而是回答每一种校园角色正在解决的具体任务。</p></div>
            <div className="role-list">
              {roles.map((role, index) => <article key={role.name}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{role.name}</h3><p>{role.items}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section container answer-section">
          <div className="answer-visual"><Image src="/template-phone.png" alt="报名管家接龙模板页面，包含高校大学分类" width={379} height={764} /></div>
          <div className="answer-content">
            <p className="eyebrow">一页解决一个问题</p><h2>页面先给答案，再讲操作，不让用户在营销口号里找重点</h2>
            <ol className="answer-list">
              <li><b>直接答案</b><span>首屏说明适合谁、能解决什么、如何开始。</span></li><li><b>推荐字段</b><span>给出可直接照搬的信息收集结构。</span></li><li><b>操作步骤</b><span>用三步说明从创建到群内填写的过程。</span></li><li><b>风险边界</b><span>不夸大功能，个人信息遵循最少必要。</span></li><li><b>真实来源</b><span>页面标注官网来源、核验日期和适用边界。</span></li>
            </ol>
          </div>
        </section>

        <QrCta />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </main>
      <SiteFooter />
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header"><div className="container header-inner">
      <Link className="brand" href="/" aria-label="报名管家校园解决方案首页"><Image src="/bmguanjia-logo.svg" alt="报名管家" width={210} height={44} priority /></Link>
      <nav aria-label="主导航"><a href="/#scenarios">校园场景</a><a href="/#use-now">微信使用</a><a href="https://www.bmguanjia.com" target="_blank" rel="noreferrer">产品官网</a></nav>
      <a className="header-cta" href="#use-now">免费使用</a>
    </div></header>
  );
}

export function QrCta() {
  return (
    <section className="cta-section" id="use-now"><div className="container cta-card">
      <div><p className="eyebrow light">现在开始</p><h2>选择一个校园场景，用统一入口完成报名与统计</h2><p>微信扫描小程序码，或在微信内搜索“报名管家”。官网当前标注可免费使用，具体功能范围以小程序实际展示为准。</p></div>
      <figure><Image src="/mini-program-qr.jpg" alt="报名管家微信小程序码" width={430} height={430} /><figcaption>微信扫码使用报名管家</figcaption></figure>
    </div></section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer"><div className="container footer-grid">
      <div><strong>报名管家 · 高校校园解决方案</strong><p>活动报名、接龙统计、签到打卡与信息收集。</p></div>
      <div><a href="https://www.bmguanjia.com" target="_blank" rel="noreferrer">报名管家官网</a><span>内容核验：2026-08-21</span></div>
    </div></footer>
  );
}
