'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import Link from 'next/link'

export default function Home() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-6">Authentication App</h1>
        {session ? (
          <div className="text-center">
            <p className="mb-4">Welcome, {session.user.name}!</p>
            <Link href="/dashboard" className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600">
              Go to Dashboard
            </Link>
            <button onClick={() => signOut()} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
              Sign Out
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="mb-4">Please sign in to access the dashboard.</p>
            <button onClick={() => signIn('github')} className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900">
              Sign In with GitHub
            </button>
          </div>
        )}
      </div>
    </div>
  )
}