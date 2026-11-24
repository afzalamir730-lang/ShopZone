import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "../data/products";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useShop();

  if (!cart.length)
     return
     <main className="container page-section empty-state">
      <div className="empty-icon">🛍️
        </div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-primary">Start shopping</Link>
        </main>;

  return <main className="container page-section">
    <div className="page-title">
      <span className="eyebrow">YOUR BAG</span>
      <h1>Shopping cart</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map(item => 
          <article className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name}/>
            <div className="cart-item-info">
              <Link to={`/products/${item.id}`}>
              <strong>{item.name}</strong>
              </Link>
              <small>{item.category}</small>
              <strong>{formatPrice(item.price)}</strong>
              </div>

              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id,item.quantity-1)}>
                  <Minus size={14}/>
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id,item.quantity+1)}><Plus size={14}/>
                  </button>
                  </div>

                  <button className="icon-btn remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
                    <Trash2/>
                    </button>
                    </article>)
                    }
                    </div>

                    <aside className="summary-card">
                      <h2>Order summary</h2>
                      <div>
                        <span>Subtotal</span>
                        <strong>{formatPrice(cartTotal)}</strong>
                        </div>

                        <div>
                          <span>Delivery</span>
                          <strong>Calculated at checkout</strong>
                          </div>\

                          <div className="summary-total">
                            <span>Total</span>
                            <strong>{formatPrice(cartTotal)}</strong>
                            </div>
                            
                            <Link to="/checkout" className="btn btn-primary full-btn">
                            Continue to checkout
                            </Link>
                            <Link to="/products" className="text-link centered">
                            Continue shopping
                            </Link>
                            </aside>
                            </div>
                            </main>;
}