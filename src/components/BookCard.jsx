
import { Link } from 'react-router-dom';

function BookCard({ bookId, title, author, genre, availability, viewUrl }) {
  return (
    <div className="book-card">
      <h3>{title}</h3>

      <p><strong>Book ID:</strong> {bookId}</p>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p><strong>Availability:</strong> {availability}</p>

      <Link to={viewUrl} className="view-link">
        View book
      </Link>
    </div>
  );
}

export default BookCard;
