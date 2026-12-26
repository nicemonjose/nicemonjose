import { getPosts } from "@/lib/blog";
import { PostCards } from "@/components/page/PostCards";
import { SplitWords } from "@/components/SplitWords";

/** Home page: the three newest blog posts. Updates by itself when a post is added to content/blog. */
export function LatestPosts({ eyebrow = "07 — Blog" }: { eyebrow?: string }) {
  const posts = getPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section id="blog" className="home-blog theme-dark section-sheet" aria-labelledby="blog-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="blog-title" className="display-lg"><SplitWords text="Latest from *the blog*" /></h2>
          </div>
          <p className="section-sub">Practical articles on SEO, AEO and GEO, written for business owners and marketing teams.</p>
        </div>
        <PostCards posts={posts} />
        <a href="/blog/" className="link-arrow" data-reveal>
          Read all articles <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
