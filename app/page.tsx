import Image from "next/image";
import { Petals } from "@/components/Petals";
import { OrderForm } from "@/components/OrderForm";
import { Intro } from "@/components/Intro";
import { site, siteUrl } from "@/content/site";

const MEDAL_SMALL = "/images/cophong/huy-hieu-de-nho.webp";

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="kicker">
      <img src={MEDAL_SMALL} alt="" aria-hidden="true" width={26} height={26} />
      {children}
    </span>
  );
}

const GLINTS: [number, number, number, number][] = [
  [62, 52, 6, 0], [66, 40, 7, -2], [70, 58, 5.5, -1], [78, 50, 6.5, -3], [84, 56, 7, -4.5],
  [90, 42, 6, -1.5], [64, 22, 8, -5], [82, 20, 7.5, -2.5], [75, 46, 6, -3.5], [88, 60, 5, -0.5],
];

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${siteUrl}/#org`, name: site.brand, url: `${siteUrl}/`, description: site.seo.description },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: site.brand, inLanguage: "vi-VN", publisher: { "@id": `${siteUrl}/#org` } },
      {
        "@type": "ItemList",
        name: "Bộ sưu tập quà Tết",
        itemListElement: site.collections.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Product", name: c.name, description: `${c.tier}: ${c.wish}`, image: `${siteUrl}${c.image}`, brand: { "@type": "Brand", name: site.brand } },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Story() {
  return (
    <section id="bo-qua" className="section paper">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="stack">
          <Kicker>{site.story.kicker}</Kicker>
          <h2>{site.story.title}</h2>
          <p className="lead">{site.story.intro}</p>
        </div>
        <div className="grid">
          {site.collections.map((c) => (
            <article key={c.slug} className="card">
              <div className="zoom" style={{ background: c.bg }}>
                <Image src={c.image} alt={c.alt} width={323} height={272} sizes="(max-width: 600px) 100vw, 300px" />
              </div>
              <div className="card-body">
                <span className="chapter" style={{ color: c.color }}>{c.chapter}</span>
                <h3>{c.name}</h3>
                <span className="meta">{c.tier} · {c.wish}</span>
                <span className="price">{c.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="banner" aria-label="Ảnh chiến dịch">
      <div className="zoom">
        <Image src={site.banner.image} alt={site.banner.alt} width={1920} height={790} sizes="100vw" />
      </div>
    </section>
  );
}

function Packaging() {
  return (
    <section id="bao-bi" className="section packaging paper">
      <img className="watermark" src="/images/cophong/huy-hieu-de.webp" alt="" aria-hidden="true" width={560} height={560} />
      <div className="wrap">
        <div className="media zoom">
          <Image src={site.packaging.image} alt={site.packaging.alt} width={1005} height={567} sizes="(max-width: 900px) 100vw, 600px" />
        </div>
        <div className="text">
          <Kicker>{site.packaging.kicker}</Kicker>
          <h2>{site.packaging.title}</h2>
          <p className="lead">{site.packaging.intro}</p>
          <ul className="bows">
            {site.collections.map((c) => (
              <li key={c.slug}>
                <strong style={{ color: c.color }}>{c.tier}</strong>
                <span>{c.wish}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="san-pham" className="section">
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <div className="stack">
          <Kicker>{site.products.kicker}</Kicker>
          <h2>{site.products.title}</h2>
          <p className="lead">{site.products.intro}</p>
        </div>
        <div className="grid">
          {site.products.items.map((p, i) => (
            <article key={i} className="card">
              <div className="slot">Ảnh sản phẩm</div>
              <div className="card-body">
                <span className="region" style={{ color: p.regionColor, background: p.regionBg }}>{p.region}</span>
                <h3 style={{ fontSize: 18, fontWeight: 600 }}>{p.name}</h3>
                <span className="meta">{p.spec} · {p.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const blocks = { story: Story, banner: Banner, packaging: Packaging, products: Products };

export default function Home() {
  return (
    <>
      <JsonLd />
      <Intro brand={site.brand} />
      <header className="header">
        <div className="wrap">
          <a href="#top" className="logo">
            <img src={MEDAL_SMALL} alt="" aria-hidden="true" width={42} height={42} />
            <span>
              <b>{site.brand}</b>
              <span>{site.tagline}</span>
            </span>
          </a>
          <nav className="nav" aria-label="Menu chính">
            <a href="#bo-qua">Bộ quà Tết</a>
            <a href="#bao-bi">Bao bì</a>
            <a href="#san-pham">Sản phẩm</a>
            <a href="#dat-qua">Liên hệ</a>
          </nav>
          <a href="#dat-qua" className="btn btn-gold" style={{ minHeight: 44, fontSize: 14 }}>{site.hero.ctaPrimary}</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-stage" aria-hidden="true">
            <Image src={site.hero.image} alt="" fill priority sizes="(max-width: 700px) 200vw, 100vw" />
            <div className="sunglow moon-glow" />
            {GLINTS.map(([l, t, d, dl], i) => (
              <span key={i} className="glint" style={{ left: `${l}%`, top: `${t}%`, animationDuration: `${d}s`, animationDelay: `${dl}s` }} />
            ))}
            <div className="goat">
              <div className="sunglow" />
              <img src="/images/cophong/de-than-thu.webp" alt="" width={560} height={624} />
            </div>
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <Petals />
          <div className="wrap hero-inner">
            <div className="hero-text rise">
              <span className="hero-eyebrow">{site.hero.eyebrow}</span>
              <h1>{site.hero.title}</h1>
              <p className="hero-sub">{site.hero.sub}</p>
              <div className="hero-actions">
                <a href="#bo-qua" className="btn btn-gold gate-btn">{site.hero.ctaSecondary}</a>
                <a href="#dat-qua" className="btn btn-ghost">{site.hero.ctaPrimary}</a>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-bar">
          <div className="marquee">
            <span>{site.marquee}</span>
            <span aria-hidden="true">{site.marquee}</span>
          </div>
        </div>

        {site.blocks.map((id) => {
          const Block = blocks[id];
          return <Block key={id} />;
        })}

        <section id="dat-qua" className="section contact">
          <img className="watermark" src="/images/cophong/huy-hieu-de.webp" alt="" aria-hidden="true" width={640} height={640} />
          <div className="wrap">
            <div className="info">
              <h2>{site.contact.title}</h2>
              <p>{site.contact.intro}</p>
              <p>
                Điện thoại: {site.contact.phone}
                <br />
                Zalo: {site.contact.zalo}
                <br />
                Địa chỉ: {site.contact.address}
              </p>
            </div>
            <OrderForm collections={site.collections} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span><b>{site.brand}</b> · {site.tagline}</span>
          <span>© {new Date().getFullYear()} {site.brand}</span>
        </div>
      </footer>
    </>
  );
}
