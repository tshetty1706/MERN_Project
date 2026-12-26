const BlogCard = ({ title, description, category, author, date, onOpen }) => {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <article
      className="blog-card"
      role="button"
      tabIndex="0"
      aria-label={`Read ${title}`}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
    >
      <span className="category-badge">{category}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="card-meta">
        <span>By {author}</span>
        <time dateTime={date}>{date}</time>
      </div>
    </article>
  );
};

export default BlogCard;
