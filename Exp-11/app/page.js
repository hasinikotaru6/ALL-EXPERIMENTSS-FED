export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome</h1>
        <a href="/feedback" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Go to Feedback Form
        </a>
      </div>
    </main>
  )
}