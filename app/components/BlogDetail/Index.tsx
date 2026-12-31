import Image from "next/image";
import Link from "next/link";
import CustomButton from "@/app/components/common/CustomButton";
import SectionTag from "@/app/components/common/SectionTag";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import { formatArticleDate } from "@/app/components/Blog/data";
import { getPost } from "./posts";
import { readTime } from "./readTime";
import Toc from "./Toc";
import type { BlogPost } from "./types";
import styles from "./BlogDetail.module.css";

const ARROW = "/assets/images/icons/fullarrow.svg";

// "2026-12-11" -> "December 11, 2026" (UTC, so the day can't shift with the visitor's timezone)
const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const Html = ({ html, className, as: Tag = "div" }: { html: string; className?: string; as?: "div" | "li" | "p" }) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

// Blog article page (blog handoff design): photo, lead with the short answer and key takeaways, the article and FAQ,
// a sticky sidebar (contents and the related service), a blue CTA, then three related posts.
export default function BlogDetail({ post }: { post: BlogPost }) {
  const related = post.keepReading.map((s) => getPost(s)).filter((p) => !!p);

  return (
    <div className={styles.page}>
      <main className="overflow-clip rounded-2xl bg-white" id="article">
        <Image
          src={post.hero.src}
          alt={post.hero.alt}
          width={post.hero.width}
          height={post.hero.height}
          sizes="100vw"
          priority
          className={styles.hero}
          style={{ objectPosition: post.hero.position }}
        />
        <div className="container py-82">
          <div className={styles.grid}>
            <header className={styles.lead}>
              <SectionTag text={post.category} />
              <h1 className={`${styles.h1} ${post.longTitle ? styles.h1Long : ""}`}>
                <span>{post.title[0]}</span> <span>{post.title[1]}</span>
              </h1>
              <p className={styles.dek}>{post.dek}</p>
              <div className={styles.meta}>
                <span>
                  Published <b><time dateTime={post.seo.datePublished}>{longDate(post.seo.datePublished)}</time></b>
                </span>
                <span>
                  <b>{readTime(post)}</b> read
                </span>
                <span>
                  Written by <b>{post.author}</b>
                </span>
              </div>
              <hr className={styles.rule} />
              <div className={styles.answer}>
                <h2>{post.answer.heading}</h2>
                <Html html={post.answer.html} />
              </div>
              {post.leadNote && <Html html={post.leadNote} className={`note ${styles.leadNote}`} />}
              <div className={styles.takeaways}>
                <h2>{post.takeaways.heading}</h2>
                <ul className="pt">
                  {post.takeaways.items.map((item, i) => (
                    <Html key={i} as="li" html={item} />
                  ))}
                </ul>
              </div>
              <hr className={styles.rule} />
            </header>

            <article className={styles.body}>
              <Html html={post.body} />

              <section className={styles.faq} aria-labelledby={post.faq.id}>
                <SectionTag text={post.faq.tag} />
                <h2 id={post.faq.id} className={styles.faqHeading}>
                  {post.faq.heading}
                </h2>
                {post.faq.items.map((f, i) => (
                  <details key={f.question} open={i === 0}>
                    <summary>
                      <span className={styles.faqNum}>{String(i + 1).padStart(2, "0")}</span>
                      <span>{f.question}</span>
                      <svg viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m1 1 6 6 6-6" />
                      </svg>
                    </summary>
                    <Html as="p" html={f.answer} className={styles.faqAnswer} />
                  </details>
                ))}
              </section>

              {post.sources && (
                <div className={styles.sources}>
                  <h2>{keepCaseWords(post.sources.heading)}</h2>
                  <ul className="pt">
                    {post.sources.items.map((item, i) => (
                      <Html key={i} as="li" html={item} />
                    ))}
                  </ul>
                </div>
              )}
            </article>

            <aside className={styles.side} aria-label="Article tools">
              <div className={styles.sticky}>
                <Toc heading="In this article" items={post.toc} />
                <div className={`${styles.box} ${styles.svc}`}>
                  <div className={styles.svcKicker}>{keepCaseWords(post.service.kicker)}</div>
                  <h2 className={styles.svcHeading}>{post.service.heading}</h2>
                  <p>{post.service.text}</p>
                  <div className={styles.svcButton}>
                    <CustomButton text={post.service.cta.text} href={post.service.cta.href} dark icon={ARROW} className="md:!w-full" />
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <section className={styles.cta} aria-label="Next step">
            <div>
              <h2 className={styles.ctaHeading}>{post.cta.heading}</h2>
              <p className={styles.ctaText}>{post.cta.text}</p>
            </div>
            <div className={styles.ctaActs}>
              {post.cta.buttons.map((b) =>
                b.variant === "white" ? (
                  <CustomButton key={b.text} text={b.text} href={b.href} bgButton="bg-white" icon={ARROW} className="!border-white" hoverBg="bg-[#E8EDF6]" />
                ) : (
                  <CustomButton key={b.text} text={b.text} href={b.href} bgButton="bg-transparent" dark className="!border-white md:min-w-[267px]" hoverBg="bg-white/15" />
                ),
              )}
            </div>
          </section>
        </div>
      </main>

      {related.length > 0 && (
        <section className="mt-3 rounded-2xl bg-white md:mt-5 xl:mt-8" aria-labelledby="keep-reading">
          <div className="container py-82">
            <h2 id="keep-reading" className={styles.keepHeading}>
              Keep Reading
            </h2>
            <div className={styles.cards}>
              {related.map((p) => (
                <Link key={p.slug} href={`/blogs/${p.slug}`} className={styles.card}>
                  <span className={styles.frame}>
                    <Image src={p.card.src} alt="" width={p.card.width} height={p.card.height} sizes="(min-width: 821px) 33vw, 100vw" />
                  </span>
                  <span className={styles.tag}>Blog</span>
                  <h3 className={styles.cardTitle}>{p.seo.headline}</h3>
                  <span className={styles.cardMeta}>
                    {keepCaseWords(p.category)} &middot; <time dateTime={p.seo.datePublished}>{formatArticleDate(p.seo.datePublished)}</time>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
