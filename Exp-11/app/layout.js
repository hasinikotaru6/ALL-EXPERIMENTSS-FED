import './globals.css'

export const metadata = {
  title: 'Feedback Form',
  description: 'Full-stack feedback form with MongoDB',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}