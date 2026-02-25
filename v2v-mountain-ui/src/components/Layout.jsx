import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="container page">{children}</main>
      <footer className="footer">
        <div className="container footerInner">
          © {new Date().getFullYear()} — V2V Communication in mountain terrains
        </div>
      </footer>
    </div>
  );
}