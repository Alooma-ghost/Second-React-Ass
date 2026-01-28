const ProductCard= ({
  title,
  price,
  category,
  rating,
  ratingCount,
  image
}) => {
  
  let quality = "Poor";
  if (rating >= 4.5) quality = "Excellent";
  else if (rating >= 3.5) quality = "Good";
  else if (rating >= 2.5) quality = "Average";


  const demandStatus = ratingCount > 100 ? "High Demand" : "Low Demand";

  
  const borderColor = {
    Excellent: "green",
    Good: "blue",
    Average: "orange",
    Poor: "red"
  };

  const cardStyle = {
    width: "250px",
    padding: "15px",
    borderRadius: "8px",
    border: `2px solid ${borderColor[quality]}`,
    backgroundColor: demandStatus === "High Demand" ? "#fff9c4" : "#fff"
  };

  return (
    <div style={cardStyle}>
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: "150px", objectFit: "contain" }}
      />

      <h3>{title}</h3>
      <p><strong>Price:</strong> ${price}</p>
      <p><strong>Category:</strong> {category}</p>
      <p><strong>Quality:</strong> {quality}</p>
      <p><strong>Status:</strong> {demandStatus}</p>

      ve sel
      {rating >= 4 && ratingCount >= 200 && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          🔥 Trending Product
        </p>
      )}

      {rating < 3 && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠️ Low Rating Warning
        </p>
      )}
    </div>
  );
}

export default ProductCard;
