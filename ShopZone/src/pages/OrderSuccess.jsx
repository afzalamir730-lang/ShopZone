import { Link, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "../data/products";
import { useShop } from "../context/ShopContext";

export default function OrderSuccess() {
  const { state } = useLocation();
   const { orders } = useShop(); 
   const order = state?.order || orders[0];

   
  return <main className="container page-section success-page">
    <CheckCircle2 size={64}/>
    <span className="eyebrow">ORDER RECEIVED</span>
    <h1>Thank you for shopping!</h1>
    <p>Your frontend demo order has been created successfully.</p>
    {order && 
    <div className="summary-card order-receipt">
      <div>
        <span>Order number</span>
        <strong>{order.id}</strong>
        </div>
        <div>
          <span>Date</span>
          <strong>{order.date}</strong>
          </div>
          <div>
            <span>Total</span>
            <strong>{formatPrice(order.total)}</strong>
            </div>
            <p className="muted tiny">This is a local demonstration. No real order was sent to a store.</p>
            </div>
            }
            <Link to="/products" className="btn btn-primary">Continue shopping</Link>
            </main>;
}