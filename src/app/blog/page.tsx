import { Header } from "@/components/Chrome";
import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import styles from "./blog.module.css";

export const metadata = {
  title: "Blog",
  description: "What I learned building things at work and on the side.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <div className={styles.top}>
        <Header />
        <div className={`wrap ${styles.intro}`}>
          <h1>Blog</h1>
          <p>What I learned building things at work and on the side.</p>
        </div>
      </div>
      <main className="wrap">
        <ul className={styles.posts}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <time dateTime={post.metadata.publishedAt}>
                  {formatDate(post.metadata.publishedAt)}
                </time>
                <div>
                  <h2>{post.metadata.title}</h2>
                  <p>{post.metadata.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
