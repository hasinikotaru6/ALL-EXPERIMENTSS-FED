import { Link, useParams } from 'react-router-dom';
import books from '../books';

function BookDetail() {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return <div className="text-center mt-8">Book not found</div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">{book.title}</h1>
      <p className="text-lg text-gray-700 mb-2">Author: {book.author}</p>
      <p className="text-gray-600 mb-4">{book.description}</p>
      <p className="text-yellow-500 font-semibold">Rating: {book.rating}/5</p>
      <Link
        to="/"
        className="mt-4 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Back to Books
      </Link>
    </div>
  );
}

export default BookDetail;