import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BookList from './components/BookList';
import BookDetail from './components/BookDetail';
import books from './books';

function App() {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    // Simulate API fetch
    setBookData(books);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<BookList books={bookData} />} />
          <Route path="/book/:id" element={<BookDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
