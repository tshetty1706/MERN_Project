import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BlogCard from "./components/BlogCard";
import postsData from "./data/posts.json";

const categories = ["All", "React", "JavaScript", "Web Development", "Backend"];

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const normalizedSearch = searchTerm.toLowerCase();

  const filteredPosts = postsData.posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(normalizedSearch);
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const clearSearch = () => setSearchTerm("");

  const openPost = (post) => setSelectedPost(post);

  const backToPosts = () => setSelectedPost(null);

  return (
    <div className="app" id="top">
      <Header blogName="Tech Blog" />

      <main className="container" id="posts">
        {selectedPost ? (
          <article className="article-detail" aria-labelledby="article-title">
            <button className="back-button" type="button" onClick={backToPosts}>
              &larr; Back to posts
            </button>
            <span className="category-badge">{selectedPost.category}</span>
            <h1 id="article-title">{selectedPost.title}</h1>
            <div className="article-meta">
              <span>By {selectedPost.author}</span>
              <time dateTime={selectedPost.date}>{selectedPost.date}</time>
            </div>
            <p className="article-summary">{selectedPost.description}</p>
            <div className="article-content">
              {selectedPost.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        ) : (
          <>
            <section className="intro" aria-labelledby="page-title">
              <h1 id="page-title">Latest Tech Articles</h1>
              <p>Search by title or choose a category to find a useful article.</p>
            </section>

            <section className="controls" aria-label="Blog filters">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={(event) => setSearchTerm(event.target.value)}
                onClear={clearSearch}
              />
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </section>

            <p className="result-count" aria-live="polite">
              {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"} found
            </p>

            {filteredPosts.length > 0 ? (
              <section className="blog-grid" aria-label="Blog posts">
                {filteredPosts.map((post) => (
                  <BlogCard
                    key={post.id}
                    title={post.title}
                    description={post.description}
                    category={post.category}
                    author={post.author}
                    date={post.date}
                    onOpen={() => openPost(post)}
                  />
                ))}
              </section>
            ) : (
              <p className="no-results" role="status">No blog posts found.</p>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default App;
