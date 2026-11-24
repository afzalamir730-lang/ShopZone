import CategoryCard from "../components/CategoryCard";
import { categories, products } from "../data/products";

export default function Categories() {
  return <main className="container page-section">

    <div className="page-title">
      <span className="eyebrow">FIND YOUR STYLE</span>
      <h1>Categories</h1>
      <p>Browse the ShopZone collection by category.</p>
      </div>

      <div className="category-grid category-grid-large">
        {categories.map(c => <CategoryCard key={c.id} category={c}/>)}
        </div>

        <div className="category-summary">
          {categories.map(c => 
          <div key={c.id}>
            <strong>{products.filter(p => p.category === c.name).length}</strong>
            <span>{c.name} products</span>
            </div>
            
            )}
            </div>
            </main>;
}