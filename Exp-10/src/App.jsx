import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFeedback } from './features/feedbackSlice';

function App() {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const dispatch = useDispatch();
  const feedbacks = useSelector((state) => state.feedback.feedbacks);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      alert('Please select a rating');
      return;
    }
    const feedback = {
      id: Date.now(),
      rating: parseInt(rating),
      comment: comment.trim(),
    };
    dispatch(addFeedback(feedback));
    setRating('');
    setComment('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Feedback Collector</h1>
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Rating (1-5):</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            >
              <option value="">Select rating</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Comment (optional):</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows="3"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Submit Feedback
          </button>
        </form>
        <div>
          <h2 className="text-xl font-semibold mb-4">Feedback List</h2>
          {feedbacks.length === 0 ? (
            <p className="text-gray-500">No feedback yet.</p>
          ) : (
            <ul className="space-y-2">
              {feedbacks.map((fb) => (
                <li key={fb.id} className="p-3 border border-gray-200 rounded">
                  <p><strong>Rating:</strong> {fb.rating}/5</p>
                  {fb.comment && <p><strong>Comment:</strong> {fb.comment}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
