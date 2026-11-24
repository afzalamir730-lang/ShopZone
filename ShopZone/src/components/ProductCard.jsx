import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { formatPrice } from "../data/products";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const liked = wishlist.some((item) => item.id === product.id);

  return <article className="product-card">

    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      {product.discount > 0 && <span className="sale-badge">-{product.discount}%</span>}
      {product.badge && <span className="product-tag">{product.badge}</span>}
      <button className={`wishlist-float ${liked ? "liked" : ""}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist">
        <Heart fill={liked ? "currentColor" : "none"} />
        </button>
    </div>

    <div className="product-info">
      <span className="eyebrow">{product.category}</span>
      <Link to={`/products/${product.id}`} className="product-name">{product.name}
      </Link>
      <div className="rating">
        <Star size={15} fill="currentColor" /> {product.rating} <span>({product.reviews} reviews)</span>
      </div>

      <div className="price-row"><strong>{formatPrice(product.price)}</strong>
      <del>{formatPrice(product.oldPrice)}
        </del>
        </div>
        
      <button className="btn btn-outline add-btn" onClick={() => addToCart(product)}>
        <ShoppingBag size={16}/> Add to cart</button>
    </div>
  </article>;
}