export const metadata = {
  title: 'Faith for Peace',
  description: 'Living peacefully across differences',
}

// <html> and <body> are rendered in [locale]/layout.tsx, so that lang and dir match the language
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
