
import { Link } from "react-router-dom";

export default function BlogCard({
    category,
    title,
    excerpt,
    date,
    readTime,
    slug
}) {
    return (
        <article className="blog-card">

            <div className="blog-card-top">
                <span className="blog-category">
                    {category}
                </span>

                <span className="blog-read-time">
                    {readTime}
                </span>
            </div>

            <h3>{title}</h3>

            <p>{excerpt}</p>

            <div className="blog-card-footer">
                <span>{date}</span>

                <Link to={`/blog/${slug}`}>
                    Read article →
                </Link>
            </div>

        </article>
    );
}
