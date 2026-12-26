const Header = ({ websiteName, navLinks }) => (
  <header className="site-header">
    <div className="container header-content">
      <a className="website-name" href="#top">{websiteName}</a>
      <nav aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </nav>
    </div>
  </header>
);

export default Header;
