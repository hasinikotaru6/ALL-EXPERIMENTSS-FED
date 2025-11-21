import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'Authentication App',
  description: 'NextAuth.js authentication',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}