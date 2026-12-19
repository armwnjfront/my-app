import "./globals.css";

export const metadata = {
  title: {
    template: "next.app / %s",
    default: "next.app",
  },
  description: "A creative space for ideas, stories, and thoughtful posts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="app-shell">{children}</body>
    </html>
  );
}
