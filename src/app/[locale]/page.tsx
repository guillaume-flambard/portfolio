import type { Metadata } from "next";
import { createRouteMetadata } from "@/lib/seo";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CASE_PROJECTS } from "@/data/projectNavigation";
import { CASE_BY_SLUG } from "@/data/caseStudies";
import type { Lang } from "@/data/caseStudies";
import { HOME_FAQ, SERVICES } from "@/data/services";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import HeroMeasures from "@/components/HeroMeasures";

export const revalidate = 3600;

const DEMOS_URL = "https://demos.memolabs.dev/";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const [title, description] = locale === "fr"
    ? ["Développeur freelance pour agences et entreprises | Guillaume Flambard", "Automatisation, intégrations et applications web. Guillaume Flambard accompagne agences et équipes produit, du cadrage au déploiement, à distance."]
    : ["Freelance developer for agencies and businesses | Guillaume Flambard", "Automation, integrations and web applications. Guillaume Flambard works with agencies and product teams, from scope to deployment, remotely."];
  return createRouteMetadata(locale, "", title, description);
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale as Lang;
  const t = await getTranslations("home");

  return (
    <>
      <SiteNav />

      <main id="main-content" tabIndex={-1}>
      <header className="hero hero-home">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{t("eyebrow")}</p>
              <h1 className="h">{t("h1")}</h1>
              <p className="lede">{t("lede")}</p>
              <div className="herobtns hero-actions">
                <Link className="btn p" href="/contact#freelance" data-measure="target">{t("ctaContact")}</Link>
                <a className="btn s" href="#examples">{t("ctaDemos")}</a>
              </div>
              <div className="hero-proof">
                <p className="hero-proof-title">{t("proofTitle")}</p>
                <ul>
                  <li><Link href="/work/echo-travel"><b>Echo Travel</b> {t("proofEcho")}</Link></li>
                  <li><Link href="/work/medsharing"><b>Medsharing</b> {t("proofMedsharing")}</Link></li>
                  <li><Link href="/open-source"><b>{t("proofOssName")}</b> {t("proofOss")}</Link></li>
                </ul>
              </div>
            </div>
            <div className="stage" role="group" aria-label={t("stageLabel")}>
              <figure className="win w2">
                <figcaption className="bar" aria-hidden="true"><i /><i /><i /><span>{t("stageBlueowlBar")}</span></figcaption>
                <Image src="/work/blueowl/hero.png" alt={t("stageBlueowl")} width={1440} height={900} sizes="(max-width: 900px) 60vw, 330px" />
              </figure>
              <figure className="win w1">
                <figcaption className="bar" aria-hidden="true"><i /><i /><i /><span>{t("stageEchoBar")}</span></figcaption>
                <Image src="/work/echo-travel/hero.png" alt={t("stageEcho")} width={2880} height={1800} sizes="(max-width: 900px) 90vw, 520px" priority />
              </figure>
              <figure className="win w3">
                <figcaption className="bar" aria-hidden="true"><i /><i /><i /><span>{t("stageTwentyBar")}</span></figcaption>
                <Image src="/work/twenty-crm/02-fiche-creee.png" alt={t("stageTwenty")} width={1456} height={805} sizes="(max-width: 900px) 70vw, 400px" />
              </figure>
            </div>
            <HeroMeasures />
          </div>
        </div>
      </header>

      <section id="examples" className="band client-examples" aria-labelledby="examples-heading">
        <div className="wrap">
          <div className="shead">
            <h2 id="examples-heading">{t("examplesTitle")}</h2>
            <p>{t("examplesIntro")}</p>
          </div>
          <div className="client-example-list">
            {CASE_PROJECTS.map((project) => {
              const study = CASE_BY_SLUG[project.slug];
              return <article className="client-example" key={project.slug}>
                <div><p className="client-example-context">{project.name} · {study.role[lang]}</p><h3>{study.need?.[lang]}</h3></div>
                <div><p>{study.preview[lang]}</p><Link href={`/work/${project.slug}`}>{t("readCase", { name: project.name })}</Link></div>
              </article>;
            })}
          </div>
          <p className="client-more"><a href={DEMOS_URL}>{t("demosCta")}</a> · <Link href="/work">{t("workLibrary")}</Link></p>
        </div>
      </section>

      <section className="focus-section" aria-labelledby="focus-heading">
        <div className="wrap">
          <div className="shead">
            <h2 id="focus-heading">{t("servicesTitle")}</h2>
            <p>{t("servicesIntro")}</p>
          </div>
          <ol className="focus-grid">
            <li>
              <h3>{t("service3Title")}</h3>
              <p>{t("service3Body")}</p>
              <p className="focus-evidence"><Link href="/work/medsharing">{t("service3Evidence")} <span aria-hidden="true">↗</span></Link></p>
              <p className="focus-more"><Link href="/services/web-development">{t("serviceMore")}<span className="sr-only">, {t("service3Title")}</span> <span aria-hidden="true">→</span></Link></p>
            </li>
            <li>
              <h3>{t("service2Title")}</h3>
              <p>{t("service2Body")}</p>
              <p className="focus-evidence"><a href="https://demos.memolabs.dev/partenaire-automation/">{t("service2Evidence")} <span aria-hidden="true">↗</span></a></p>
              <p className="focus-more"><Link href="/services/automation-n8n">{t("serviceMore")}<span className="sr-only">, {t("service2Title")}</span> <span aria-hidden="true">→</span></Link></p>
            </li>
            <li>
              <h3>{t("service1Title")}</h3>
              <p>{t("service1Body")}</p>
              <p className="focus-evidence"><Link href="/work/blueowl">{t("service1Evidence")} <span aria-hidden="true">↗</span></Link></p>
              <p className="focus-more"><Link href="/services/ai-integration">{t("serviceMore")}<span className="sr-only">, {t("service1Title")}</span> <span aria-hidden="true">→</span></Link></p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec faq-section" aria-labelledby="faq-heading">
        <div className="wrap narrow">
          <div className="shead">
            <h2 id="faq-heading">{t("faqTitle")}</h2>
          </div>
          <div className="faq">
            {HOME_FAQ.map((item) => (
              <details key={item.q.en} className="faq-item">
                <summary>{item.q[lang]}</summary>
                <p>{item.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "FAQPage",
                  mainEntity: HOME_FAQ.map((item) => ({
                    "@type": "Question",
                    name: item.q[lang],
                    acceptedAnswer: { "@type": "Answer", text: item.a[lang] },
                  })),
                },
                {
                  "@type": "OfferCatalog",
                  name: lang === "fr" ? "Services freelance" : "Freelance services",
                  itemListElement: SERVICES.map((service) => ({
                    "@type": "Offer",
                    itemOffered: { "@type": "Service", name: service.title[lang], description: service.answer[lang], provider: { "@id": "https://memolabs.dev/#person" } },
                  })),
                },
              ],
            }),
          }}
        />
      </section>

      <section className="end-cta" aria-labelledby="end-cta-title">
        <div className="wrap end-cta-inner">
          <div>
            <h2 id="end-cta-title">{t("closingTitle")}</h2>
            <p>{t("closingBody")}</p>
          </div>
          <Link className="btn p" href="/contact#freelance">{t("closingCta")}</Link>
        </div>
      </section>

      <section id="github-activity" className="client-background" aria-labelledby="background-heading">
        <div className="wrap">
          <h2 id="background-heading">{t("backgroundTitle")}</h2>
          <p><Link href="/about">{t("backgroundAbout")}</Link> · <Link href="/cv">{t("ctaAbout")}</Link> · <Link href="/open-source">{t("ctaWork")}</Link> · <a href={`https://lab.memolabs.dev/${locale}/`}>{t("nav.lab")}</a></p>
          <p><Link className="hero-recruiter-link" href="/contact#recruitment">{t("recruitmentLink")}</Link></p>
        </div>
      </section>

      </main>

      <footer className="foot">
        <span>{t("footer")}</span>
        <Link href="/legal">{t("legalLink")}</Link>
      </footer>
    </>
  );
}
