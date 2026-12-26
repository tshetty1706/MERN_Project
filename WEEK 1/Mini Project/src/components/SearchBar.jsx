const SearchBar = ({ searchTerm, onSearchChange, onClear }) => (
  <div className="search-bar">
    <label htmlFor="post-search">Search posts by title</label>
    <div className="search-controls">
      <input
        id="post-search"
        type="search"
        placeholder="Search blog posts..."
        value={searchTerm}
        onChange={onSearchChange}
      />
      {searchTerm && (
        <button type="button" onClick={onClear}>Clear</button>
      )}
    </div>
  </div>
);

export default SearchBar;
