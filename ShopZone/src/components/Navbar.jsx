import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Heart, UserRound, Menu, X, Sun, Moon } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist, theme, toggleTheme, user } = useShop();
  const links = [["Home", "/"], ["Shop", "/products"], ["Categories", "/categories"],
                  ["About", "/about"], ["Contact", "/contact"]];

  return <header className="site-header">
    
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
      <span className="brand-mark">S</span> Shop<span>Zone</span>
      </Link>
      <button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, path]) => 
        <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}
        </NavLink>)}
      </nav>

      <div className="nav-actions">
        <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">{theme === "light" ? <Moon /> : <Sun />}
        </button>
        <Link className="icon-btn with-count" to="/wishlist" aria-label="Wishlist">
        <Heart /><small>{wishlist.length}</small>
        </Link>
        <Link className="icon-btn with-count" to="/cart" aria-label="Cart">
        <ShoppingBag /><small>{cartCount}</small>
        </Link>
        <Link className="icon-btn account-link" to={user ? "/account" : "/login"} aria-label="Account">
        <UserRound /></Link>
      </div>
    </div>

  </header>;
}