
import { Link, useParams } from "react-router-dom";
import posts from "../data/posts.js";

export default function BlogPost() {

    const { slug } = useParams();

    const post = posts.find(
        (item) => item.slug === slug
    );

    if (!post) {
        return (
            <section className="article-page">
                <h1>Article not found</h1>
                <Link to="/">Back to home</Link>
            </section>
        );
    }

    return (
        <article className="article-page">

            <Link to="/#blog" className="back-link">
                ← Back to articles
            </Link>

            <p className="blog-category">
                {post.category}
            </p>

            <h1>{post.title}</h1>

            <p className="article-meta">
                {post.date} · {post.readTime}
            </p>

            <div className="article-content">
                {post.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>

        </article>
    );
}
