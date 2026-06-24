import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'One8 Patina Lab | Leather Aging Intelligence Platform',
  description: "The World's First Leather Aging & Lifecycle Intelligence Platform for One8 Select",
  keywords: 'One8 Select, leather shoes, patina, leather care, premium footwear, India',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-body">
        {children}
      </body>
    </html>
  )
}
