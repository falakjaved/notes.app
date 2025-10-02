export const metadata = {
  title: "Notes App",
  description: "Simple Notes App with Next.js + Tailwind",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-purple-100">
        {children}
      </body>
    </html>
  );
}
