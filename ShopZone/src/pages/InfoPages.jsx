import { Link } from "react-router-dom";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

export function About(){

    return <main className="container page-section info-page">
    <span className="eyebrow">OUR STORY</span>
    <h1>Shopping made simple.</h1>
    <p>ShopZone is a student-friendly frontend e-commerce project built to demonstrate modern React development. Browse sample products, manage a cart, save favorites and complete a simulated checkout.</p>
    <div className="info-highlight">
        <h2>Built to demonstrate React</h2>
        <p>Reusable components, props, hooks, routing, context, reducer state, forms, conditional rendering and JavaScript array methods.</p>
        <Link to="/products" className="btn btn-primary">Explore the shop</Link>
        </div>
        </main>
        }


export function Contact(){
    const [sent,setSent]=useState(false);
    return <main className="container page-section">
        <div className="page-title">
            <span className="eyebrow">WE'RE HERE TO HELP</span>
            <h1>Contact us</h1>
            <p>Send a message using this frontend demo form.</p>
            </div>
            <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}>
                <label>Your name<input required placeholder="Your name"/></label>
                <label>Email address<input type="email" required placeholder="you@example.com"/></label>
                <label>Message<textarea required placeholder="How can we help?"/></label>
                <button className="btn btn-primary">Send message</button>
                {sent&&
                <p className="success-message">Your demo message has been submitted locally.</p>
                }
                </form>
                </main>
                }


                
export function Account(){
    const {user,orders,logout}=useShop();
    if(!user)return <main className="container page-section empty-state">
        <h1>Please log in</h1>
        <Link to="/login" className="btn btn-primary">Log in</Link>
        </main>;
        return <main className="container page-section">
            <div className="page-title">
                <span className="eyebrow">YOUR PROFILE</span>
                <h1>Hello, {user.name}</h1>
                <p>{user.email}</p>
                </div>
                <section className="account-panel">
                    <h2>Recent orders</h2>
                    {orders.length?orders.map(o=><div className="order-row" key={o.id}>
                        <strong>{o.id}</strong>
                        <span>{o.date}</span>
                        <strong>Rs. {o.total.toLocaleString("en-PK")}</strong>
                        </div>
                        ):<p className="muted">No orders yet. Your demo orders will appear here.</p>}
                        <button className="btn btn-outline" onClick={logout}>Log out</button>
                        </section>
                        </main>
                        }