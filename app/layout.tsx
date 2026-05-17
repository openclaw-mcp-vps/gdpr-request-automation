import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GDPR Request Automation — Automate GDPR data requests and responses',
  description: 'Automatically processes GDPR data access, deletion, and portability requests across multiple systems with audit trails and compliance reporting.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="445c0947-ec91-4cee-bf2a-a2d4af26a11f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
