import Header from "@/app/(main)/_component/Header";
import "./globals.css";


export const metadata = {
  title: {
    template : "Ekala / %s",
    default: " Ekala "
  }
}



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen ">{children}</body>
    </html>
  );
}
