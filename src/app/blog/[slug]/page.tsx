import { Header } from "@/components/Chrome";
import { me } from "@/content/site";
import { getBlogPosts, getPost } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "../blog.module.css";

type Props = { params: { slug: string } };

// Only the posts in /content exist; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { metadata, slug } = await getPost(params.slug);
  const { title, summary: description, publishedAt: publishedTime } = metadata;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `/blog/${slug}`,
      images: "/opengraph-image.png",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Post({ params }: Props) {
  const { metadata, slug, source } = await getPost(params.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: metadata.title,
            datePublished: metadata.publishedAt,
            description: metadata.summary,
            url: `${me.url}/blog/${slug}`,
            author: { "@type": "Person", name: me.name },
          }),
        }}
      />
      <article>
        <div className={styles.top}>
          <Header />
          <header className={`wrap ${styles.intro}`}>
            <h1>{metadata.title}</h1>
            <p>
              <time dateTime={metadata.publishedAt}>
                {formatDate(metadata.publishedAt)}
              </time>
            </p>
          </header>
        </div>
        <main className="wrap">
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: source }}
          />
          <p className={styles.back}>
            <Link href="/blog">All posts</Link>
          </p>
        </main>
      </article>
    </>
  );
}
