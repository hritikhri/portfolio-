import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";

export const metadata = {
  title: "Portfolio - Hritik",
  description: "Created for the professional onece...",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`HtmlBody`}>
        <ThemeProvider>
          <header>
            <Navbar/>
          </header>

          <div style={{marginTop:"100px"}}>{children}</div>

          <footer>
            <Footer />
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
