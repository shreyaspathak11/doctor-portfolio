import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Clock } from 'lucide-react';
import { blogPostsData } from '../data/blogs';
import './BlogPost.css';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPostsData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="section document-not-found">
        <h2>Blog post not found</h2>
        <Link to="/" className="btn btn-primary mt-4">Return Home</Link>
      </div>
    );
  }

  return (
    <article className="blog-post-page">
      <header className="blog-post-header">
        <div className="container header-container">
          <Link to="/" className="back-link mb-4">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          
          <div className="post-meta-data mb-3">
            <span className="blog-category-tag">{post.category}</span>
            <span className="meta-text">{post.date}</span>
            <span className="meta-divider">•</span>
            <span className="meta-text flex-center"><Clock size={14} className="mr-1" /> {post.readTime}</span>
          </div>
          
          <h1 className="post-main-title">{post.title}</h1>
        </div>
      </header>

      <div className="container post-image-wrapper">
        <img src={post.image} alt={post.title} className="post-hero-img" />
      </div>

      <div className="container">
        <div className="markdown-content">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
