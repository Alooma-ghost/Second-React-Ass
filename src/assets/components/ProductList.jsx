import ProductCard from "./productCard";


function ProductList({ products }) {
    
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          category={product.category}
          rating={product.rating.rate}
          ratingCount={product.rating.count}
          image={product.image}
        />
      ))}
    </div>
  );
}

export default ProductList;


