function ProductCard({ name, price, description, image, onAdd }) {
  return (
    <div
      style={{
        border: "1px solid #e5d3c5",
        borderRadius: "14px",
        padding: "22px",
        width: "230px",
        textAlign: "center",
        background: "white",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "120px",
          objectFit: "cover",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />

      <h3 style={{ color: "#5a3a22", marginBottom: "10px" }}>{name}</h3>

      <p style={{ color: "#555", minHeight: "50px" }}>{description}</p>

      <strong style={{ color: "#8B5A2B", fontSize: "18px" }}>{price}</strong>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAdd();
        }}
        style={{
          marginTop: "15px",
          padding: "10px 18px",
          background: "#8B5A2B",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Agregar
      </button>
    </div>
  );
}

export default ProductCard;