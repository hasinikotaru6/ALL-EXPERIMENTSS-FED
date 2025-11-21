import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{book.title}</h3>
      <p className="text-gray-600 mb-2">by {book.author}</p>
      <Link
        to={`/book/${book.id}`}
        className="text-blue-500 hover:text-blue-700 font-medium"
      >
        View Details
      </Link>
    </div>
  );
}

export default BookCard;