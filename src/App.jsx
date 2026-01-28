import { useEffect, useState } from "react";
import ProductList from "./assets/components/productlist";



function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedProducts = localStorage.getItem("products")

    if (storedProducts) {
      const parsed = JSON.parse(storedProducts);
      setProducts(parsed);
      setFilteredProducts(parsed);
      setCategories(["all", ...new Set(parsed.map(p => p.category))]);
      setLoading(false);
    } else {
      fetchProducts();
    }
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();

      setProducts(data);
      setFilteredProducts(data);
      setCategories(["all", ...new Set(data.map(p => p.category))]);
      localStorage.setItem("products", JSON.stringify(data));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  if (loading) return <h2>Loading data...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{fontFamily: "cursive", textDecoration:"underline"}}>Smart Product Intelligence Dashboard</h1>

      <select style={{backgroundColor:"lightcoral", padding:"10px", borderRadius:"8px"}}
        value={selectedCategory}
        onChange={(e) => handleFilter(e.target.value)}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat.toUpperCase()}
          </option>
        ))}
      </select>

      <p>Showing {filteredProducts.length} products</p>

      <ProductList products={filteredProducts} />
      
    </div>
  );
}

export default App;
