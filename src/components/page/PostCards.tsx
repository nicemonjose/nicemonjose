import { formatDate, type Post } from "@/lib/blog";

/** Article cards for the blog index and service pages. */
export function PostCards({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-grid">
      {posts.map((p, i) => (
        <li key={p.slug} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
          <a href={`/blog/${p.slug}/`} className="post-card" data-spotlight data-cursor="Read">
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
