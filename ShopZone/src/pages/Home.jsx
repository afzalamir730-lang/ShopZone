import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Headphones, RefreshCw } from "lucide-react";
import { categories, products } from "../data/products";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featured = products.filter((product) => product.rating >= 4.6).slice(0, 4);
  const benefits = [{ icon: <Truck/>,
     title: "Free delivery",
      text: "On selected orders" },
       {
         icon: <ShieldCheck/>,
         title: "Secure shopping",
          text: "A safe demo checkout" },
           { 
            icon: <Headphones/>,
             title: "Helpful support", 
             text: "We're here to help"
             },
              {
                 icon: <RefreshCw/>, 
                 title: "Easy returns",
                  text: "Simple return information" 
                }];
  return <main>

    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker">THE SMART WAY TO SHOP</span>
          <h1>Find your next<br/>
          <span>everyday favorite.</span>
          </h1>
          <p>
            Explore electronics, fashion, bags and accessories in one simple shopping experience.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">Shop now <ArrowRight size={18}/></Link>
              <Link to="/categories" className="text-link">Explore categories</Link>
              </div>

              <div className="hero-note">★ 4.8/5 average customer rating</div>
              </div>
              
              <div className="hero-visual">
                <img src="https://images.unsplash.com/photo- shopping?auto=format&fit=crop&w=1200&q=80" 
                onError={(e) => {e.currentTarget.src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"}} 
                alt="Shopping bags and fashion store"/>
                <div className="floating-card">
                  <strong>Fresh finds</strong>
                  <span>New styles and useful tech</span>
                  </div>
                  </div>
                  </div>
                  </section>
    <section className="benefits">
      <div className="container benefit-grid">{benefits.map((item) => 
        <div className="benefit" key={item.title}><
          span>{item.icon}</span>
          <div>
            <strong>{item.title}</strong>
            <small>{item.text}</small>
            </div>
            </div>)}</div>
            </section>
    <section className="section container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">BROWSE BY TYPE</span>
          <h2>Shop by category</h2>
          </div>
          <Link to="/categories" className="text-link">View all <ArrowRight size={16}/></Link>
          </div>
          <div className="category-grid">{categories.map((category) => <CategoryCard key={category.id} category={category}/>)}
          </div>
          </section>
    <section className="section soft-section">
      <div className="container"><div className="section-heading">
        <div>
          <span className="eyebrow">HANDPICKED FOR YOU</span>
          <h2>Featured products</h2>
          <p className="muted">Popular picks worth a closer look.</p>
          </div>
          <Link to="/products" className="text-link">Shop all products <ArrowRight size={16}/>
          </Link>
          </div>
          <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product}/>)}
          </div>
          </div>
          </section>
    <section className="newsletter container">
      <div>
        <span className="eyebrow">STAY IN THE LOOP</span>
        <h2>Good finds, straight to your inbox.</h2>
        <p>Join our demo newsletter for updates and shopping inspiration.</p>
        </div>
        <form onSubmit={(e) => {e.preventDefault(); alert("Thanks for subscribing to the ShopZone demo!");}}>
          <input type="email" required placeholder="Enter your email address"/>
          <button className="btn btn-primary">Subscribe</button>
          </form>
          </section>
  </main>;
}