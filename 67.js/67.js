

const genres = [
  'Nonfiction', 'Sci-Fiction', 'Fantasy', 'Fiction', 
  'History', 'Horror', 'Thriller', 'Mystery', 
  'Biography', 'Childrenbooks', 'Poetries'
];

const relatedBooks = [
  { id: 1, title: 'The Lean Startup', author: 'Eric Ries', image: '67.js/67.img/2.jpg' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', image: '67.js/67.img/3.jpg' },
  { id: 3, title: 'The $100 Startup', author: 'Chris Guillebeau', image: '67.js/67.img/4.jpg' },
  { id: 4, title: 'Zero to One', author: 'Peter Thiel', image: '67.js/67.img/5.jpg' },
  { id: 5, title: 'Unshakeable', author: 'Tony Robbins', image: '67.js/67.img/6.jpg' },
];
 function BookDetails() {
  return (
    <div className="page-container">
      <a className="skip-link" href="#store">Skip to book details</a>
      {/* Шапка сайта */}
      <header className="navbar" id="home">
        <a className="logo" href="index.html" aria-label="Book Store homepage">📚 Book Store</a>
        <nav className="nav-links">
          <a href="index.html">Home</a>
          <a href="#book-description">About</a>
          <a href="#store">Store</a>
        </nav>
        <div className="nav-actions">
          <label>
            <span className="sr-only">Search for books</span>
            <input type="search" name="q" aria-label="Search for books" placeholder="Search..." className="search-input" />
          </label>
          <button type="button" className="btn-primary">Account</button>
        </div>
      </header>

      {/* Фильтры жанров */}
      <div className="genres-filter">
        {genres.map((genre) => (
          <label key={genre} className="genre-item">
            <input type="checkbox" />
            <span>{genre}</span>
          </label>
        ))}
      </div>

      {/* Основная карточка книги */}
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Book Store</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">A Promised Land</span>
      </nav>
      <main className="book-main" id="store">
        <div className="book-cover">
          <img src="67.js/67.img/1.jpg" alt="A Promised Land book cover by Barack Obama" width="300" height="450" fetchPriority="high" />
        </div>
        <div className="book-info">
          <h1 className="book-title">A Promised Land by Barack Obama</h1>
          <p className="book-author">Barack Obama</p>
          <p className="book-meta">Political memoir</p>
          <p className="book-date">November 17, 2020</p>
          <p className="book-price">Price: <strong>Rs. 2500</strong></p>
          <p className="book-status">Status: <span className="status-available">Available</span></p>
          
          <button type="button" className="btn-primary btn-add-cart">Add to Cart</button>
        </div>
      </main>

      {/* Описание книги */}
      <section className="section" id="book-description">
        <h2>Book Description</h2>
        <p className="description-text">
          A Promised Land is a memoir by Barack Obama, the 44th President of the United States from 2009 to 2017. 
          Published on November 17, 2020, it is the first of a planned two-volume series.
        </p>
      </section>

      {/* Рекомендации */}
      <section className="section">
        <h2>Most Relevant</h2>
        <div className="related-grid">
          {relatedBooks.map((book) => (
            <div key={book.id} className="related-card">
              <img src={book.image} alt={`Cover of ${book.title}`} width="150" height="220" loading="lazy" />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <button type="button" className="btn-primary btn-sm">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Секция регистрации */}
      <section className="signup-banner">
        <h2>Sign Up for Our New Collection</h2>
        <button type="button" className="btn-primary">Sign up</button>
      </section>

      {/* Подвал с подпиской */}
      <footer className="footer">
        <div className="subscribe-box">
          <h3>Subscribe to our offers</h3>
          <div className="subscribe-form">
            <input type="email" name="email" aria-label="Email address" placeholder="Enter your email" />
            <button type="submit" className="btn-primary">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="logo" href="index.html" aria-label="Book Store homepage">📚 Book Store</a>
          <div className="footer-links">
            <a href="#home">About Us</a>
            <a href="index.html">Book Store</a>
            <a href="#store">Featured Book</a>
            <a href="#home">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("bo"));
root.render(<BookDetails />);