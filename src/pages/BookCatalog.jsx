
import { Link, useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';

function BookCatalog() {
  const [searchParams] = useSearchParams();
  const selectedGenre = searchParams.get('genre');

  const books = [
    {
      bookId: 'BK01',
      title: 'The Secret Garden',
      author: 'Frances Hodgson Burnett',
      genre: 'Fiction',
      availability: 'Available',
      viewUrl: '/books/BK01'
    },
    {
      bookId: 'BK02',
      title: 'A Brief History of Time',
      author: 'Stephen Hawking',
      genre: 'Science',
      availability: 'On loan',
      viewUrl: '/books/BK02'
    },
    {
      bookId: 'BK03',
      title: 'The Time Machine',
      author: 'H. G. Wells',
      genre: 'Fiction',
      availability: 'Available',
      viewUrl: '/books/BK03'
    },
    {
      bookId: 'BK04',
      title: 'Cosmos',
      author: 'Carl Sagan',
      genre: 'Science',
      availability: 'Available',
      viewUrl: '/books/BK04'
    }
  ];

  const filteredBooks = selectedGenre
    ? books.filter(
        (book) =>
          book.genre.toLowerCase() === selectedGenre.toLowerCase()
      )
    : books;

  return (
    <div className="catalog">
      <h1>Book Catalog</h1>

      <nav className="genre-nav">
        <Link to="/books">All Books</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {selectedGenre && (
        <h3>Selected genre: {selectedGenre}</h3>
      )}

      <div className="book-container">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.bookId}
            bookId={book.bookId}
            title={book.title}
            author={book.author}
            genre={book.genre}
            availability={book.availability}
            viewUrl={book.viewUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default BookCatalog;
