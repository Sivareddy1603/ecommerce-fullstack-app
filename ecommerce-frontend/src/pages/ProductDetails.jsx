
// // import { useEffect, useState, useContext } from "react";
// // import { useParams } from "react-router-dom";
// // import { CartContext } from "../context/CartContext";

// // function ProductDetails() {

// //     const { id } = useParams();
// //     const [product, setProduct] = useState(null);

// //     const { loadCartCount } = useContext(CartContext);

// //     useEffect(() => {

// //         const fetchProduct = async () => {

// //             try {

// //                 const response = await fetch(`http://localhost:8080/products/${id}`);
// //                 const data = await response.json();

// //                 console.log("Product Data:", data);

// //                 setProduct(data);

// //             } catch (error) {

// //                 console.error("Error fetching product:", error);

// //             }

// //         };

// //         fetchProduct();

// //     }, [id]);

// //     const handleAddToCart = async () => {

// //         try {

// //             const token = localStorage.getItem("token");

// //             const response = await fetch(
// //                 `http://localhost:8080/cart/add?productId=${product.id}&quantity=1`,
// //                 {
// //                     method: "POST",
// //                     headers: {
// //                         "Authorization": "Bearer " + token,
// //                         "Content-Type": "application/json"
// //                     }
// //                 }
// //             );

// //             if (response.ok) {

// //                 alert("Product added to cart successfully!");

// //                 // ⭐ Refresh navbar cart count
// //                 loadCartCount();

// //             } else {

// //                 alert("Failed to add product to cart");

// //             }

// //         } catch (error) {

// //             console.error("Add to cart error:", error);

// //         }

// //     };

// //     if (!product) {
// //         return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading...</h2>;
// //     }

// //     return (

// //         <div style={{
// //             display: "flex",
// //             gap: "40px",
// //             padding: "40px",
// //             justifyContent: "center",
// //             alignItems: "center"
// //         }}>

// //             {/* Product Image */}
// //             <img
// //                 src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
// //                 alt="product"
// //                 style={{
// //                     width: "350px",
// //                     height: "350px",
// //                     borderRadius: "10px",
// //                     objectFit: "cover"
// //                 }}
// //             />

// //             {/* Product Info */}
// //             <div>

// //                 <h1>{product.name}</h1>

// //                 <h2 style={{ color: "#B12704" }}>
// //                     ₹{product.price}
// //                 </h2>

// //                 <p style={{ marginTop: "10px" }}>
// //                     {product.description}
// //                 </p>

// //                 <button
// //                     onClick={handleAddToCart}
// //                     style={{
// //                         marginTop: "20px",
// //                         padding: "12px 25px",
// //                         background: "#ff9900",
// //                         border: "none",
// //                         borderRadius: "6px",
// //                         color: "white",
// //                         fontWeight: "bold",
// //                         cursor: "pointer"
// //                     }}
// //                 >
// //                     Add to Cart
// //                 </button>

// //             </div>

// //         </div>

// //     );

// // }

// // export default ProductDetails;
// import { useEffect, useState, useContext } from "react";
// import { useParams, Link } from "react-router-dom";
// import { CartContext } from "../context/CartContext";

// function ProductDetails() {

//     const { id } = useParams();

//     const [product, setProduct] = useState(null);
//     const [relatedProducts, setRelatedProducts] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const [rating, setRating] = useState(0);
//     const [review, setReview] = useState("");

//     const { loadCartCount } = useContext(CartContext);

//     useEffect(() => {

//         fetchProduct();
//         fetchRelatedProducts();

//     }, [id]);

//     const fetchProduct = async () => {

//         try {

//             const response = await fetch(`http://localhost:8080/products/${id}`);
//             const data = await response.json();

//             console.log("Product Data:", data);

//             setProduct(data);

//         } catch (error) {

//             console.error("Error fetching product:", error);

//         } finally {

//             setLoading(false);

//         }

//     };

//     const fetchRelatedProducts = async () => {

//         try {

//             const response = await fetch("http://localhost:8080/products");
//             const data = await response.json();

//             setRelatedProducts(data);

//         } catch (error) {

//             console.error("Error loading related products:", error);

//         }

//     };

//     const handleAddToCart = async () => {

//         try {

//             const token = localStorage.getItem("token");

//             const response = await fetch(
//                 `http://localhost:8080/cart/add?productId=${product.id}&quantity=1`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Authorization": "Bearer " + token,
//                         "Content-Type": "application/json"
//                     }
//                 }
//             );

//             if (response.ok) {

//                 alert("Product added to cart successfully!");
//                 loadCartCount();

//             } else {

//                 alert("Failed to add product to cart");

//             }

//         } catch (error) {

//             console.error("Add to cart error:", error);

//         }

//     };

//     const handleSubmitReview = () => {

//         if (rating === 0) {
//             alert("Please select rating");
//             return;
//         }

//         alert("Review submitted ⭐");

//         setRating(0);
//         setReview("");

//     };

//     if (loading) {
//         return (
//             <div className="container mt-5">
//                 <h3>Loading product...</h3>
//             </div>
//         );
//     }

//     if (!product) {
//         return (
//             <div className="container mt-5">
//                 <h3>Product not found</h3>
//             </div>
//         );
//     }

//     return (

//         <div className="container mt-4">

//             {/* Product Details */}

//             <div className="row mb-5">

//                 <div className="col-md-5">

//                     <img
//                         src={
//                             product.imageUrl
//                                 ? `http://localhost:8080/images/${product.imageUrl}`
//                                 : "https://via.placeholder.com/400x300?text=No+Image"
//                         }
//                         alt={product.name}
//                         className="img-fluid rounded"
//                         style={{ maxHeight: "400px", objectFit: "cover" }}
//                     />

//                 </div>

//                 <div className="col-md-7">

//                     <h2>{product.name}</h2>

//                     <h4 className="text-danger mt-2">
//                         ₹{product.price}
//                     </h4>

//                     <p className="mt-3">
//                         {product.description}
//                     </p>

//                     <button
//                         onClick={handleAddToCart}
//                         className="btn btn-warning mt-3"
//                     >
//                         Add to Cart
//                     </button>

//                     {/* Rating Section */}

//                     <div className="mt-4">

//                         <h5>Rate this product</h5>

//                         <div className="mb-2">

//                             {[1, 2, 3, 4, 5].map((star) => (

//                                 <span
//                                     key={star}
//                                     style={{
//                                         fontSize: "24px",
//                                         cursor: "pointer",
//                                         color: star <= rating ? "#ffc107" : "#ccc"
//                                     }}
//                                     onClick={() => setRating(star)}
//                                 >
//                                     ★
//                                 </span>

//                             ))}

//                         </div>

//                         <textarea
//                             className="form-control"
//                             rows="3"
//                             placeholder="Write your review..."
//                             value={review}
//                             onChange={(e) => setReview(e.target.value)}
//                         />

//                         <button
//                             className="btn btn-primary mt-2"
//                             onClick={handleSubmitReview}
//                         >
//                             Submit Review
//                         </button>

//                     </div>

//                 </div>

//             </div>

//             {/* Related Products */}

//             <h3 className="mb-3">Related Products</h3>

//             <div className="row">

//                 {relatedProducts
//                     .filter(p => p.id !== product.id)
//                     .slice(0, 4)
//                     .map((item) => (

//                         <div key={item.id} className="col-md-3 mb-3">

//                             <Link
//                                 to={`/product/${item.id}`}
//                                 style={{ textDecoration: "none", color: "black" }}
//                             >

//                                 <div className="card h-100">

//                                     <img
//                                         src={`http://localhost:8080/images/${item.imageUrl}`}
//                                         className="card-img-top"
//                                         style={{ height: "180px", objectFit: "cover" }}
//                                     />

//                                     <div className="card-body">

//                                         <h6 className="card-title">
//                                             {item.name}
//                                         </h6>

//                                         <p className="text-danger">
//                                             ₹{item.price}
//                                         </p>

//                                     </div>

//                                 </div>

//                             </Link>

//                         </div>

//                     ))}

//             </div>

//         </div>

//     );

// }

// export default ProductDetails;



import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { IMAGE_BASE_URL } from "../utils/constants";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const { loadCartCount } = useContext(CartContext);

    const IMAGE_BASE_URL = "http://localhost:8080/uploads/";

    useEffect(() => {
        fetchProduct();
        fetchRelatedProducts();
    }, [id]);

    const fetchProduct = async () => {

        try {

            const response = await fetch(`http://localhost:8080/products/${id}`);
            const data = await response.json();

            console.log("Product Data:", data);

            setProduct(data);

        } catch (error) {

            console.error("Error fetching product:", error);

        } finally {

            setLoading(false);

        }

    };

    const fetchRelatedProducts = async () => {

        try {

            const response = await fetch("http://localhost:8080/products");
            const result = await response.json();

            console.log("Related Products:", result);

            let products = [];

            if (Array.isArray(result.data)) {
                products = result.data;
            }
            else if (result.data && Array.isArray(result.data.content)) {
                products = result.data.content;
            }

            setRelatedProducts(products);

        } catch (error) {

            console.error("Error loading related products:", error);
            setRelatedProducts([]);

        }

    };

    const handleAddToCart = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:8080/cart/add?productId=${product.id}&quantity=1`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": "Bearer " + token,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (response.ok) {

                alert("Product added to cart successfully!");
                loadCartCount();

            } else {

                alert("Failed to add product to cart");

            }

        } catch (error) {

            console.error("Add to cart error:", error);

        }

    };

    if (loading) {
        return (
            <div className="container mt-5">
                <h3>Loading product...</h3>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container mt-5">
                <h3>Product not found</h3>
            </div>
        );
    }

    return (

        <div className="container mt-4">

            {/* Product Details */}

            <div className="row mb-5">

                <div className="col-md-5">

                    <img
                        src={
                            product.imageUrl
                                ? `${IMAGE_BASE_URL}${product.imageUrl}`
                                : "https://via.placeholder.com/400x300"
                        }
                        alt={product.name}
                        className="img-fluid rounded"
                        style={{ maxHeight: "400px", objectFit: "cover" }}
                    />

                </div>

                <div className="col-md-7">

                    <h2>{product.name}</h2>

                    <h4 className="text-danger mt-2">
                        ₹{product.price}
                    </h4>

                    <p className="mt-3">
                        {product.description || "No description available"}
                    </p>

                    <button
                        onClick={handleAddToCart}
                        className="btn btn-warning mt-3"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

            {/* Related Products */}

            <h3 className="mb-3">Related Products</h3>

            <div className="row">

                {relatedProducts
                    .filter(p => p.id !== product.id)
                    .slice(0, 4)
                    .map((item) => (

                        <div key={item.id} className="col-md-3 mb-3">

                            <Link
                                to={`/product/${item.id}`}
                                style={{ textDecoration: "none", color: "black" }}
                            >

                                <div className="card h-100">

                                    <img
                                        src={
                                            item.imageUrl
                                                ? `${IMAGE_BASE_URL}${item.imageUrl}`
                                                : "https://via.placeholder.com/200"
                                        }
                                        className="card-img-top"
                                        style={{ height: "180px", objectFit: "cover" }}
                                        alt={item.name}
                                    />

                                    <div className="card-body">

                                        <h6 className="card-title">
                                            {item.name}
                                        </h6>

                                        <p className="text-danger">
                                            ₹{item.price}
                                        </p>

                                    </div>

                                </div>

                            </Link>

                        </div>

                    ))}

            </div>

        </div>

    );

}

export default ProductDetails;
