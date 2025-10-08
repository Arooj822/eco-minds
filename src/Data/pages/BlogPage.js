import React from "react";
import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";

const BlogPage = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <p>Blog not found.</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
      <Link to="/blogs">&larr; Back to Blogs</Link>
      <h1>{blog.title}</h1>
      <p>{blog.date}</p>
      <img src={blog.image} alt={blog.title} style={{ width: "100%", height: "300px", objectFit: "cover" }} />
      <pre style={{ whiteSpace: "pre-wrap" }}>{blog.content}</pre>
    </div>
  );
};

export default BlogPage;
