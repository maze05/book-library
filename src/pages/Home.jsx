
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Book Library</h1>
      <p>Welcome to the Book Library website.</p>

      <Link to="/books" className="catalog-link">
        View Book Catalog
      </Link>
    </div>
  );
}

export default Home;
