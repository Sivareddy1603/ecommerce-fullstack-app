function ProductCard({ product }) {
    return (
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            margin: "10px",
            width: "200px",
            backgroundColor: "#fff",
            color: "#000"
        }}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <button style={{
                padding: "8px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
            }}>
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;