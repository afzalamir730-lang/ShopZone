import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";


export function Login() {

  const [email,setEmail] = useState("");
   const [password,setPassword] = useState("");
  const { login } = useShop();
   const navigate = useNavigate();

  function submit(e){e.preventDefault();login({name:email.split("@")[0],email});navigate("/account");}
  return <AuthLayout title="Welcome back" subtitle="Log in to your ShopZone demo account">
    <form onSubmit={submit} className="auth-form">
      <label>
        Email address
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
        </label>

        <label>
          Password
          <input type="password" required minLength="4" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter any demo password"/>
          </label>

          <button className="btn btn-primary full-btn">
            Log in
            </button>
            <p className="muted tiny">
              Demo only: any valid email and password work. No account is created on a server.
              </p>
              </form>

              <p className="auth-switch">
                New to ShopZone? 
                <Link to="/signup">Create an account</Link>
                </p>
                </AuthLayout>;
}
export function Signup() {
  const [name,setName] = useState("");
   const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
  const { login } = useShop();
   const navigate = useNavigate();
  function submit(e){e.preventDefault();login({name,email});navigate("/account");}
  return <AuthLayout title="Create your account" subtitle="Join ShopZone and keep your shopping organized">
    <form onSubmit={submit} className="auth-form">
      <label>
        Full name
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/>
        </label>

        <label>
          Email address
          <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
          </label>

          <label>
            Password
            <input type="password" minLength="4" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 4 characters"/>
            </label>
            <button className="btn btn-primary full-btn">
              Create account
              </button>

              <p className="muted tiny">
                Frontend demo only. Details are stored in this browser, not sent to a server.
                </p>
                </form>
                
                <p className="auth-switch">
                  Already registered? 
                  <Link to="/login">
                  Log in
                  </Link>
                  </p>
                  </AuthLayout>;
}
function AuthLayout({title,subtitle,children}) { return <main className="auth-page">
  <section className="auth-card">
    <span className="brand-mark">
      S
      </span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
      </section>
      </main>; }