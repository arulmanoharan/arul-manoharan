
import BlogCard from "./BlogCard.jsx";
import posts from "../data/posts.js";

export default function Blog() {
    return (
        <section id="blog" className="blog">

            <div className="section-heading">
                <p className="greeting">THOUGHTS & IDEAS</p>

                <h2>Latest Articles</h2>

                <p>
                    Things I've learned, built and explored.
                </p>
            </div>

            <div className="blog-grid">
                {posts.map((post) => (
                    <BlogCard
                        key={post.slug}
                        {...post}
                    />
                ))}
            </div>

        </section>
    );
}
