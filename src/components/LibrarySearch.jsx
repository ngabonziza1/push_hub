import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const books = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780446310789', year: 1960 },
  { id: 2, title: '1984', author: 'George Orwell', isbn: '9780451524935', year: 1949 },
  { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '9780141439518', year: 1813 },
  { id: 4, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', year: 1925 },
  { id: 5, title: 'Brave New World', author: 'Aldous Huxley', isbn: '9780060850524', year: 1932 },
];

const LibrarySearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (term) {
      setSearchParams({ search: term });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="library-container">
      <h2>Library Management</h2>
      <input
        type="text"
        placeholder="Search books by title..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
      <div className="books-grid">
        {filteredBooks.map(book => (
          <div key={book.id} className="card book-card">
            <h2>{book.title}</h2>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>ISBN:</strong> {book.isbn}</p>
            <p><strong>Year:</strong> {book.year}</p>
          </div>
        )) || (
          <p>No books found matching "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
};

export default LibrarySearch;
