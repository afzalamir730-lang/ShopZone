import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">

    <div>
      <Link to="/" className="brand footer-brand">
      <span className="brand-mark">S</span> Shop<span>Zone</span>
      </Link>
      <p>Your everyday shopping destination. Discover useful products at prices you'll love.</p>
      </div>

    <div>
      <h4>Explore</h4>
      <Link to="/products">All products</Link>
      <Link to="/categories">Categories</Link>
      <Link to="/about">About us</Link>
      </div>

    <div>
      <h4>Customer care</h4>
      <Link to="/contact">Contact</Link>
      <Link to="/account">My account</Link>
      <Link to="/cart">Shopping cart</Link>
    </div>

    <div>
      <h4>Get in touch</h4>
      <p><MapPin size={15}/> Pakistan</p>
      <p><Phone size={15}/> +92 300 0000000</p>
      <p><Mail size={15}/> hello@shopzone.example</p>
      <div className="socials">
        <a href="https://facebook.com" aria-label="Facebook"><Facebook /></a>
        <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
        </div>
      </div>
  </div>

  <div className="container copyright">
    © {new Date().getFullYear()} ShopZone. Frontend demo project.

  </div>
  </footer>;
}