export const ProductCard = ({ cardData }) => {
  const { name, price, quantity, category, description, image } = cardData;

  return (
    <div
      className="card-component"
      style={{
        border: "1px solid #eee",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
      }}
    >
      {/* Product Image */}
      <div
        style={{
          height: "220px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f9f9f9",
          overflow: "hidden",
        }}
      >
        <img
          src={image}
          alt={name}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain", // ✅ Image poori dikhegi
          }}
        />
      </div>
      {/* Product Info */}
      <div style={{ padding: "15px" }}>
        <h2
          style={{
            margin: "0 0 8px 0",
            fontSize: "1.1rem",
            fontWeight: "600",
            color: "#222",
          }}
        >
          {name}
        </h2>
        <p
          style={{
            margin: "0 0 12px 0",
            fontSize: "0.9rem",
            color: "#555",
            lineHeight: "1.4",
          }}
        >
          {description}
        </p>

        {/* Price + Category */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <span
            style={{ fontSize: "1rem", fontWeight: "bold", color: "#16a34a" }}
          >
            {price} PKR
          </span>
          <span
            style={{
              background: "#f1f5f9",
              padding: "4px 10px",
              borderRadius: "12px",
              fontSize: "0.8rem",
              color: "#475569",
            }}
          >
            {category}
          </span>
        </div>

        {/* Stock + Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#444" }}>
            In Stock: <b>{quantity}</b>
          </p>
          <button
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.9rem",
              fontWeight: "500",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#1e40af")}
            onMouseLeave={(e) => (e.target.style.background = "#2563eb")}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

































































// export const ProductCard = (props) => {
//   const { name, price, quantity, category, description, image } = props.cardData;

//   return (
//     <div
//   className="card-component"
//   style={{
//     border: "1px solid #ccc",
//     padding: "15px",
//     borderRadius: "8px",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//     background: "#fff",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "space-between",
//     height: "500px",
//     width: "100%",
//     maxWidth: "300px",
//     margin: "0 auto"
//   }}
// >
//       <img
//         src={image}
//         alt={name}
//         style={{
//           width: "100%",
//           height: "350px",
//           objectFit: "cover",
//           borderRadius: "4px",
//         }}
//       />
//       <div style={{ flexGrow: 1 }}>
//         <h2 style={{ margin: "8px 0", fontSize: "1.1rem" }}>{name}</h2>
//         <p style={{ margin: 0, fontSize: "0.9rem", color: "#555" }}>{description}</p>
//       </div>
//       <div>
//         <p style={{ margin: "4px 0", fontWeight: "bold" }}>Price: {price} PKR</p>
//         <p style={{ margin: "4px 0" }}>Category: {category}</p>
//         <p style={{ margin: "4px 0" }}>In Stock: {quantity}</p>
//       </div>
//     </div>
//   );
// };
