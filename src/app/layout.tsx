export const metadata = {
  title: 'Faith for Peace',
  description: 'Uniting spiritual traditions and beliefs in the pursuit of global peace',
}

// <html> and <body> are rendered in [locale]/layout.tsx, so that lang and dir match the language
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
