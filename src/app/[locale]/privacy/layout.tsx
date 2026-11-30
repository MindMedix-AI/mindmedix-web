import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | MindMedix AI',
  description: 'MindMedix AI Privacy Policy. How information submitted through this website is handled and protected.',
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
