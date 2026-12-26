const Header = ({ blogName }) => (
  <header className="site-header">
    <div className="container header-content">
      <a className="blog-name" href="#top">{blogName}</a>
      <nav aria-label="Main navigation">
        <a href="#posts">Posts</a>
      </nav>
    </div>
  </header>
);

export default Header;
