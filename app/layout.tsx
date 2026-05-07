import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TimeSync — Resolve Remote Team Timezone Conflicts',
  description: 'Automatically analyze team calendars across timezones, find optimal meeting times, and reschedule conflicts instantly.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f5e2d8e3-a11a-411d-aac7-358fb219a4bf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
