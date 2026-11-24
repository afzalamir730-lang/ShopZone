import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatPrice } from "../data/products";
import { useShop } from "../context/ShopContext";

export default function Checkout() {
  const { cart, cartTotal, placeOrder, user } = useShop(); const navigate = useNavigate();
  const [form,setForm] = useState({name:user?.name || "",
    email:user?.email || "",phone:"",address:"",city:""});
  if (!cart.length) 

    return <main className="container page-section empty-state">
      <h1>No items to checkout</h1>
      <Link to="/products" className="btn btn-primary">Shop products</Link>
      </main>;


  function change(e){
    setForm({...form,[e.target.name]:e.target.value});
}


  function submit(e){
    e.preventDefault();
    const order={id:`SZ-${Date.now().toString().slice(-7)}`,
    date:new Date().toLocaleDateString(),
    items:cart,total:cartTotal,
    customer:form};placeOrder(order);navigate("/order-success",{state:{order}});
  }


  return <main className="container page-section">
    <div className="page-title">
      <span className="eyebrow">ALMOST THERE</span>
      <h1>Checkout</h1>
      <p>Enter delivery details to place a demo order.</p>
      </div>

      <div className="cart-layout checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <h2>Delivery details</h2>
          <div className="form-grid">
            <label>Full name
              <input name="name" required value={form.name} onChange={change}/>
              </label>

              <label>Email
                <input name="email" type="email" required value={form.email} onChange={change}/>
                </label>

                <label>Phone number<input name="phone" required value={form.phone} onChange={change}/></label>
                <label>City
                  <input name="city" required value={form.city} onChange={change}/>
                  </label>

                  <label className="span-two">
                    Delivery address
                    <textarea name="address" required value={form.address} onChange={change}/>
                    </label>

                    </div>

                    <h2>Payment method</h2>
                    <div className="demo-payment">
                      <strong>Cash on delivery (demo)</strong>
                      <p>No real payment will be collected.</p>
                      </div>

                      <button className="btn btn-primary full-btn">
                        Place demo order · {formatPrice(cartTotal)}
                        </button>
                        </form>
                        
                        <aside className="summary-card">
                          <h2>Your order</h2>
                          {cart.map(item=>
                          <div key={item.id}>
                            <span>{item.name} × {item.quantity}</span>
                            <strong>
                              {formatPrice(item.price*item.quantity)}
                              </strong>
                              </div>
                              )}
                              <div className="summary-total">
                                <span>Total</span>
                                <strong>{formatPrice(cartTotal)}</strong>
                                </div>
                                </aside>
                                </div>
                                </main>;
}