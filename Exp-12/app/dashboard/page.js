'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'

export default function Dashboard() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!session) {
    return <div className="flex items-center justify-center min-h-screen">Access denied. Please sign in.</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Welcome, {session.user.name}!</h2>
          <div className="space-y-2">
            <p><strong>Name:</strong> {session.user.name}</p>
            <p><strong>Email:</strong> {session.user.email}</p>
            {session.user.image && (
              <div>
                <strong>Profile Picture:</strong>
                <img src={session.user.image} alt="Profile" className="w-16 h-16 rounded-full mt-2" />
              </div>
            )}
          </div>
        </div>
        <div className="flex space-x-4">
          <Link href="/" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Back to Home
          </Link>
          <button onClick={() => signOut()} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}