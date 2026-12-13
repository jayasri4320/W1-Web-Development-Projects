
import React, { useState } from "react";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category))
  ];

  let filteredPosts = posts.filter((post) => {
    const text = search.toLowerCase();

    const matchesSearch =
      post.title.toLowerCase().includes(text) ||
      post.description.toLowerCase().includes(text) ||
      post.author.toLowerCase().includes(text);

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  filteredPosts.sort((a, b) => {
    return sort === "newest"
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date);
  });

  const icons = {
    Technology: "💻",
    AI: "🤖",
    Lifestyle: "🌿"
  };

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">Blog<span>Space.</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#blogs">Articles</a>
          <a href="#about">About</a>
        </div>

        <a href="#blogs" className="nav-button">
          Explore Blogs
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR DAILY DOSE OF KNOWLEDGE
          </span>

          <h1>
            Discover Stories.<br />
            <span>Explore Ideas.</span>
          </h1>

          <p>
            Explore technology, artificial intelligence and
            lifestyle articles. Learn something new every day.
          </p>

          <a href="#blogs" className="hero-button">
            Explore Articles →
          </a>
        </div>

        <div className="hero-art">
          <div className="art-circle">📚</div>
          <div className="floating-icon icon-one">💡</div>
          <div className="floating-icon icon-two">🚀</div>
          <div className="floating-icon icon-three">✍️</div>
        </div>
      </section>

      {/* Blog Section */}
      <main className="blog-section" id="blogs">

        <div className="section-heading">
          <div>
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Latest Articles</h2>
            <p>Find inspiration and knowledge in every article.</p>
          </div>

          <div className="post-count">
            <strong>{filteredPosts.length}</strong>
            <span>Articles Found</span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="filter-panel">

          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search title, author or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                className="clear-button"
                onClick={() => setSearch("")}
              >
                ✕
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

        </div>

        {/* Category Buttons */}
        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat === "All" ? "🌐 All" : `${icons[cat] || "📌"} ${cat}`}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="blog-grid">

          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <article className="blog-card" key={post.id}>

                <div className={`card-art ${post.category.toLowerCase()}`}>
                  <span>{icons[post.category] || "📖"}</span>
                  <span className="art-label">
                    {post.category}
                  </span>
                </div>

                <div className="card-content">

                  <div className="card-meta">
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </div>

                  <h3>{post.title}</h3>

                  <p>{post.description}</p>

                  <div className="card-footer">
                    <div className="author">
                      <div className="avatar">
                        {post.author.charAt(0).toUpperCase()}
                      </div>
                      <span>{post.author}</span>
                    </div>

                    <button
                      className="read-button"
                      onClick={() => setSelectedPost(post)}
                    >
                      Read More →
                    </button>
                  </div>

                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <span>🔎</span>
              <h3>No articles found</h3>
              <p>Try another search or category.</p>
              <button onClick={() => {
                setSearch("");
                setCategory("All");
              }}>
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </main>

      {/* About Section */}
      <section className="about-section" id="about">
        <span>ABOUT BLOGSPACE</span>
        <h2>Knowledge is better when shared.</h2>
        <p>
          BlogSpace is a place to discover interesting ideas,
          explore new technologies and learn something every day.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="logo">Blog<span>Space.</span></div>
        <p>© 2026 BlogSpace. Made with ❤️ using React.</p>
      </footer>

      {/* Read More Popup */}
      {selectedPost && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedPost(null)}
            >
              ✕
            </button>

            <span className="modal-category">
              {icons[selectedPost.category]} {selectedPost.category}
            </span>

            <h2>{selectedPost.title}</h2>

            <p>{selectedPost.description}</p>

            <div className="modal-info">
              Written by {selectedPost.author}
              <br />
              Published on {selectedPost.date}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
