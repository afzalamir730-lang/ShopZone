import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {           // here pop used which recieve data
  return <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="category-card">
     {/* It converts special characters and spaces into URL-safe characters.  */}
    <span className="category-emoji">{category.icon}</span>
    <div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      </div>
      <span className="category-arrow">↗</span>
  </Link>;
}