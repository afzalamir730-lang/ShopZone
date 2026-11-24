import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Heart, ShoppingBag, Star, Truck, ShieldCheck } from "lucide-react";
import { formatPrice, products } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const [review, setReview] = useState("");

  if (!product) return <main className="container page-section empty-state">
    <h1>Product not found</h1>
    <Link to="/products" className="btn btn-primary">Back to shop</Link>
    </main>;

  const liked = wishlist.some(p => p.id === product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0,3);
  
  return <main className="container page-section">
    <div className="breadcrumbs">
      <Link to="/">Home</Link>
       / 
       <Link to="/products">Products</Link> 
       / {product.name}
       </div>
       <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name}/>
          </div>
          <div className="detail-copy">
            <span className="eyebrow">{product.category}</span>
            <h1>{product.name}</h1>
            <div className="rating"><Star size={16} fill="currentColor"/>
             {product.rating}
              <span>({product.reviews} reviews)</span>
              </div>
              <div className="detail-price">{formatPrice(product.price)} 
                <del>{formatPrice(product.oldPrice)}
                </del>
                <span className="sale-badge">-{product.discount}%</span>
                </div>
                <p>{product.description}</p>
                <p className={product.stock < 10 ? "stock low" : "stock"}>{product.stock > 0 ? `${product.stock} items available` : "Out of stock"}</p>
                <div className="detail-actions">
                  <button className="btn btn-primary" onClick={() => addToCart(product)} disabled={!product.stock}><ShoppingBag size={18}/> 
                  Add to cart
                  </button>
                  <button className={`btn btn-outline ${liked ? "liked" : ""}`} onClick={() => toggleWishlist(product)}><Heart size={18} fill={liked ? "currentColor" : "none"}/> {liked ? "Saved" : "Wishlist"}</button>
                  </div>
                  <div className="detail-promises">
                    <span><Truck/> Delivery information at checkout</span>
                    <span><ShieldCheck/> Demo secure shopping</span>
                    </div>
                    </div>
                    </div>
    <section className="review-panel">
      <h2>Customer reviews</h2>
      <p className="muted">This is sample review content for the frontend demo.</p>
      <div className="sample-review">
        <strong>★★★★★ &nbsp; Great value</strong>
        <p>Good quality and useful for everyday use.</p>
        <small>Sample customer · Verified demo review</small>
        </div>
        <form onSubmit={e => {e.preventDefault(); alert("Your demo review was submitted.");setReview("");}} className="review-form">
          <label htmlFor="review">Write a review</label>
          <textarea id="review" required value={review} onChange={e => setReview(e.target.value)} placeholder="Share your thoughts..."/>
            <button className="btn btn-primary">Submit review</button>
            </form>
            </section>
    {related.length > 0 && <section className="section">
      <div className="section-heading">
        <h2>You may also like</h2>
        </div>
        <div className="product-grid">{related.map(p => <ProductCard key={p.id} product={p}/>)}</div>
        </section>}
        </main>;
}