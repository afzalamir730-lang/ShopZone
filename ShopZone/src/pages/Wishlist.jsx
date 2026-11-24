import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const { wishlist } = useShop();

  
  return <main className="container page-section">
    <div className="page-title">
      <span className="eyebrow">SAVED ITEMS</span>
      <h1>Your wishlist</h1>
      <p>Products you want to keep an eye on.</p>
      </div>
      {wishlist.length ? 
      <div className="product-grid">
        {wishlist.map(p => <ProductCard key={p.id} product={p}/>)}
        </div>
         : 
         <div className="empty-state">
          <div className="empty-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save products using the heart icon.</p>
          <Link to="/products" className="btn btn-primary">Explore products</Link>
          </div>}
          </main>;
}