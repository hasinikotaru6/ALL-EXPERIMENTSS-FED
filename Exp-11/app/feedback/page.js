'use client'

import { useState, useEffect } from 'react'

export default function Feedback() {
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchFeedbacks()
  }, [])

  const fetchFeedbacks = async () => {
    try {
      const res = await fetch('/api/feedback')
      const data = await res.json()
      setFeedbacks(data)
    } catch (error) {
      console.error('Error fetching feedbacks:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !comment.trim()) {
      alert('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, comment }),
      })
      if (res.ok) {
        setName('')
        setComment('')
        fetchFeedbacks()
      } else {
        alert('Error submitting feedback')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error submitting feedback')
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-6 text-center">Feedback Form</h1>
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Comment:</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              rows="4"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
        <div>
          <h2 className="text-xl font-semibold mb-4">All Feedbacks</h2>
          {feedbacks.length === 0 ? (
            <p className="text-gray-500">No feedbacks yet.</p>
          ) : (
            <ul className="space-y-4">
              {feedbacks.map((fb, index) => (
                <li key={index} className="p-4 border border-gray-200 rounded">
                  <p><strong>Name:</strong> {fb.name}</p>
                  <p><strong>Comment:</strong> {fb.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  )
}