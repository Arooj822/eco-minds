import React from "react";
import { Link } from "react-router-dom";
import blogs from "../data/blogs";

const BlogList = () => {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Eco Minds Blog</h1>
      <div>
        {blogs.map((blog) => (
          <div key={blog.id} style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
            <img src={blog.image} alt={blog.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <h2>{blog.title}</h2>
            <p>{blog.date}</p>
            <p>{blog.snippet}</p>
            <Link to={`/blog/${blog.id}`}>Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
