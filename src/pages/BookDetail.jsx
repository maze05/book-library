
import { useParams, Link } from 'react-router-dom';

function BookDetail() {
  const { id } = useParams();

  return (
    <div className="book-detail">
      <Link to="/books" className="back-link">
        ← Back to Catalog
      </Link>

      <h2>Book Details</h2>

      <p>
        <strong>Book ID:</strong> {id}
      </p>
    </div>
  );
}

export default BookDetail;

