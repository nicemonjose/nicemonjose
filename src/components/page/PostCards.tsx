import { formatDate, type Post } from "@/lib/blog";

/** Article cards for the blog index and service pages. */
export function PostCards({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-grid">
      {posts.map((p, i) => (
        <li key={p.slug} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
          <a href={`/blog/${p.slug}/`} className={`post-card${p.cover ? " has-cover" : ""}`} data-spotlight data-cursor="Read">
            {p.cover && (
              <span className="post-card-cover">
                <picture>
                  <source type="image/webp" srcSet={`${p.cover}-720.webp`} />
                  <img src={`${p.cover}-1200.jpg`} alt="" width={720} height={378} loading="lazy" decoding="async" />
                </picture>
              </span>
            )}
            <span className="post-meta">
              <span className="svc-tag">{p.category}</span>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </span>
            <h3>{p.title}</h3>
            {p.description && <p>{p.description}</p>}
            <span className="svc-more">{p.readMinutes} min read <span aria-hidden="true">→</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
