import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { categories, products } from "../data/products";

export default function Products() {


  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const category = params.get("category") || "All";
  const filtered = useMemo(() => {

    let result = products.filter((p) => (category === "All" || p.category === category) && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") result = [...result].sort((a,b) => a.price-b.price);
    if (sort === "high") result = [...result].sort((a,b) => b.price-a.price);
    if (sort === "discount") result = [...result].sort((a,b) => b.discount-a.discount);
    if (sort === "rating") result = [...result].sort((a,b) => b.rating-a.rating);
    return result;
  },
   [category, search, sort]);

   
  return <main className="container page-section">
    <div className="page-title">
      <span className="eyebrow">THE SHOP</span>
      <h1>All products</h1>
      <p>Search, filter and discover your next favorite item.</p>
      </div>
    <div className="toolbar">
      <SearchBar value={search} onChange={setSearch}/>
      <select value={category} onChange={(e) => setParams(e.target.value === "All" ? {} : {category:e.target.value})}>
        <option>All</option>
        {categories.map(c => 
        <option key={c.id}>{c.name}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="discount">Biggest discount</option>
          <option value="rating">Top rated</option>
          </select>
          </div>
    <p className="result-count">{filtered.length} product{filtered.length === 1 ? "" : "s"} found</p>
    {filtered.length ? 
    <div className="product-grid">
      {filtered.map(p => <ProductCard key={p.id} product={p}/>)}
      </div>
       : 
       <div className="empty-state">
        <h2>No products found</h2>
        <p>Try another search or category.</p>
        <button className="btn btn-primary" onClick={() => {setSearch("");setParams({});}}>Clear filters
          </button>
          </div>}
  </main>;
}