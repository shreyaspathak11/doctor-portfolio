import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPostsData } from '../data/blogs';
import './Blog.css';

const blogPosts = Object.entries(blogPostsData).map(([slug, post]) => ({
  slug,
  ...post
}));

const Blog = () => {
  return (
    <section className="section" id="blog">
      <div className="container">
        <div className="blog-header">
          <div>
            <h2 className="section-title">Blog & Insights</h2>
            <p className="services-subtitle">
              Stay updated with the latest health tips, medical news, and wellness advice from Dr. Carter.
            </p>
          </div>
          <button className="btn btn-outline">
            View All Posts <ArrowRight size={18} />
          </button>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article className="blog-card animate-fade-in" key={index} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="blog-image-container">
                <img src={post.image} alt={post.title} className="blog-image" />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span className="meta-divider">•</span>
                  <span className="flex-center"><Clock size={14} className="mr-1" /> {post.readTime}</span>
                </div>
                <h3 className="blog-title">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="read-more">Read Full Article <ArrowRight size={16} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
