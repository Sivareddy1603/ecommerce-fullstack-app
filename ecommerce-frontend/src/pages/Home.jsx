// // // // import { useEffect, useState, useContext } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import { getAllProducts } from "../api/productApi";
// // // // import { addToCart } from "../api/cartApi";
// // // // import { CartContext } from "../context/CartContext";
// // // // import { toast } from "react-toastify";

// // // // function Home() {

// // // //     const [products, setProducts] = useState([]);
// // // //     const [loading, setLoading] = useState(true);
// // // //     const [search, setSearch] = useState("");
// // // //     const [page, setPage] = useState(0);
// // // //     const [category, setCategory] = useState("all");

// // // //     const cartContext = useContext(CartContext);
// // // //     const loadCartCount = cartContext?.loadCartCount;

// // // //     const navigate = useNavigate();

// // // //     useEffect(() => {
// // // //         loadProducts();
// // // //     }, [page]);

// // // //     const loadProducts = async () => {

// // // //         try {

// // // //             setLoading(true);

// // // //             const res = await getAllProducts(page);

// // // //             let productList = [];

// // // //             if (res.data?.data?.content) {
// // // //                 productList = res.data.data.content;
// // // //             }
// // // //             else if (res.data?.content) {
// // // //                 productList = res.data.content;
// // // //             }
// // // //             else if (Array.isArray(res.data)) {
// // // //                 productList = res.data;
// // // //             }

// // // //             setProducts(productList || []);

// // // //         } catch (error) {

// // // //             console.error("Error loading products:", error);
// // // //             toast.error("Failed to load products");

// // // //         } finally {

// // // //             setLoading(false);

// // // //         }

// // // //     };

// // // //     const handleAddToCart = async (e, productId) => {

// // // //         e.stopPropagation();

// // // //         try {

// // // //             await addToCart(productId, 1);

// // // //             if (loadCartCount) {
// // // //                 loadCartCount();
// // // //             }

// // // //             toast.success("Product added to cart");

// // // //         } catch (error) {

// // // //             console.error("Add to cart error:", error);
// // // //             toast.error("Failed to add product to cart");

// // // //         }

// // // //     };

// // // //     const filteredProducts = products
// // // //         .filter((product) =>
// // // //             product?.name?.toLowerCase().includes(search.toLowerCase())
// // // //         )
// // // //         .filter((product) => {

// // // //             if (category === "all") return true;

// // // //             return String(product?.category?.id) === String(category);

// // // //         });

// // // //     if (loading) {
// // // //         return (
// // // //             <div style={{ padding: "40px" }}>
// // // //                 <h2>Loading products...</h2>
// // // //             </div>
// // // //         );
// // // //     }

// // // //     return (

// // // //         <div style={{ padding: "40px", maxWidth: "1200px", margin: "auto" }}>

// // // //             <h1 style={{ marginBottom: "20px" }}>🛍 E-Commerce Store</h1>

// // // //             <input
// // // //                 type="text"
// // // //                 placeholder="Search products..."
// // // //                 value={search}
// // // //                 onChange={(e) => setSearch(e.target.value)}
// // // //                 style={{
// // // //                     padding: "10px",
// // // //                     marginBottom: "20px",
// // // //                     width: "300px",
// // // //                     borderRadius: "6px",
// // // //                     border: "1px solid #ccc"
// // // //                 }}
// // // //             />

// // // //             <div style={{ marginBottom: "25px" }}>

// // // //                 <button
// // // //                     onClick={() => setCategory("all")}
// // // //                     style={{ marginRight: "10px" }}
// // // //                 >
// // // //                     All
// // // //                 </button>

// // // //                 <button
// // // //                     onClick={() => setCategory("1")}
// // // //                     style={{ marginRight: "10px" }}
// // // //                 >
// // // //                     Laptops
// // // //                 </button>

// // // //                 <button
// // // //                     onClick={() => setCategory("2")}
// // // //                     style={{ marginRight: "10px" }}
// // // //                 >
// // // //                     Phones
// // // //                 </button>

// // // //                 <button
// // // //                     onClick={() => setCategory("3")}
// // // //                 >
// // // //                     Accessories
// // // //                 </button>

// // // //             </div>

// // // //             <div
// // // //                 style={{
// // // //                     display: "grid",
// // // //                     gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
// // // //                     gap: "25px"
// // // //                 }}
// // // //             >

// // // //                 {filteredProducts.length === 0 ? (

// // // //                     <p>No products found</p>

// // // //                 ) : (

// // // //                     filteredProducts.map((product) => (

// // // //                         <div
// // // //                             key={product.id}
// // // //                             onClick={() => navigate(`/product/${product.id}`)}
// // // //                             style={{
// // // //                                 background: "white",
// // // //                                 color: "black",
// // // //                                 padding: "15px",
// // // //                                 borderRadius: "10px",
// // // //                                 boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
// // // //                                 transition: "all 0.25s ease",
// // // //                                 cursor: "pointer"
// // // //                             }}
// // // //                             onMouseEnter={(e) =>
// // // //                                 e.currentTarget.style.transform = "translateY(-5px)"
// // // //                             }
// // // //                             onMouseLeave={(e) =>
// // // //                                 e.currentTarget.style.transform = "translateY(0)"
// // // //                             }
// // // //                         >

// // // //                             <img
// // // //                                 src={product.imageUrl || "https://via.placeholder.com/300x200"}
// // // //                                 alt={product.name}
// // // //                                 style={{
// // // //                                     width: "100%",
// // // //                                     height: "170px",
// // // //                                     objectFit: "cover",
// // // //                                     borderRadius: "8px",
// // // //                                     marginBottom: "10px"
// // // //                                 }}
// // // //                             />

// // // //                             <h3 style={{ fontSize: "18px" }}>
// // // //                                 {product.name}
// // // //                             </h3>

// // // //                             <div style={{ color: "#ffa41c", margin: "5px 0" }}>
// // // //                                 ⭐⭐⭐⭐☆
// // // //                             </div>

// // // //                             <p
// // // //                                 style={{
// // // //                                     fontSize: "18px",
// // // //                                     fontWeight: "bold",
// // // //                                     color: "#B12704"
// // // //                                 }}
// // // //                             >
// // // //                                 ₹{product.price}
// // // //                             </p>

// // // //                             <button
// // // //                                 onClick={(e) => handleAddToCart(e, product.id)}
// // // //                                 style={{
// // // //                                     padding: "10px",
// // // //                                     width: "100%",
// // // //                                     border: "none",
// // // //                                     background: "#ff9900",
// // // //                                     color: "white",
// // // //                                     borderRadius: "6px",
// // // //                                     cursor: "pointer",
// // // //                                     fontWeight: "bold"
// // // //                                 }}
// // // //                             >
// // // //                                 Add to Cart
// // // //                             </button>

// // // //                         </div>

// // // //                     ))

// // // //                 )}

// // // //             </div>

// // // //             <div style={{ marginTop: "35px", textAlign: "center" }}>

// // // //                 <button
// // // //                     onClick={() => setPage(page - 1)}
// // // //                     disabled={page === 0}
// // // //                     style={{ marginRight: "15px", padding: "8px 14px" }}
// // // //                 >
// // // //                     Previous
// // // //                 </button>

// // // //                 <span>Page {page + 1}</span>

// // // //                 <button
// // // //                     onClick={() => setPage(page + 1)}
// // // //                     style={{ marginLeft: "15px", padding: "8px 14px" }}
// // // //                 >
// // // //                     Next
// // // //                 </button>

// // // //             </div>

// // // //         </div>

// // // //     );
// // // // }

// // // // export default Home;

// // // import { useEffect, useState, useContext } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { getAllProducts } from "../api/productApi";
// // // import { addToCart } from "../api/cartApi";
// // // import { CartContext } from "../context/CartContext";
// // // import { toast } from "react-toastify";

// // // function Home() {

// // //     const [products, setProducts] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [search, setSearch] = useState("");
// // //     const [page, setPage] = useState(0);
// // //     const [category, setCategory] = useState("all");

// // //     const cartContext = useContext(CartContext);
// // //     const loadCartCount = cartContext?.loadCartCount;

// // //     const navigate = useNavigate();

// // //     useEffect(() => {
// // //         loadProducts();
// // //     }, [page, category]);

// // //     const loadProducts = async () => {

// // //         try {

// // //             setLoading(true);

// // //             const res = await getAllProducts(page);

// // //             let productList = [];

// // //             if (res.data?.data?.content) {
// // //                 productList = res.data.data.content;
// // //             } else if (res.data?.content) {
// // //                 productList = res.data.content;
// // //             } else if (Array.isArray(res.data)) {
// // //                 productList = res.data;
// // //             }

// // //             setProducts(productList);

// // //         } catch (error) {

// // //             console.error("Error loading products:", error);
// // //             toast.error("Failed to load products");

// // //         } finally {

// // //             setLoading(false);
// // //         }
// // //     };

// // //     const handleAddToCart = async (e, productId) => {

// // //         e.stopPropagation();

// // //         try {

// // //             await addToCart(productId, 1);

// // //             if (loadCartCount) {
// // //                 loadCartCount();
// // //             }

// // //             toast.success("Product added to cart");

// // //         } catch (error) {

// // //             console.error("Add to cart error:", error);
// // //             toast.error("Failed to add product to cart");
// // //         }
// // //     };

// // //     const filteredProducts = products
// // //         .filter(product =>
// // //             product?.name?.toLowerCase().includes(search.toLowerCase())
// // //         )
// // //         .filter(product => {

// // //             if (category === "all") return true;

// // //             const productCategoryId =
// // //                 product?.category?.id ||
// // //                 product?.categoryId;

// // //             return String(productCategoryId) === category;
// // //         });

// // //     if (loading) {
// // //         return (
// // //             <div className="container mt-5">
// // //                 <h3>Loading products...</h3>
// // //             </div>
// // //         );
// // //     }

// // //     return (

// // //         <div className="container mt-4">

// // //             <h2 className="mb-4">🛍 E-Commerce Store</h2>

// // //             {/* Search */}
// // //             <div className="row mb-3">
// // //                 <div className="col-md-4">
// // //                     <input
// // //                         type="text"
// // //                         className="form-control"
// // //                         placeholder="Search products..."
// // //                         value={search}
// // //                         onChange={(e) => setSearch(e.target.value)}
// // //                     />
// // //                 </div>
// // //             </div>

// // //             {/* Category Filter */}
// // //             <div className="mb-4">

// // //                 <button
// // //                     className="btn btn-outline-primary me-2"
// // //                     onClick={() => setCategory("all")}
// // //                 >
// // //                     All
// // //                 </button>

// // //                 <button
// // //                     className="btn btn-outline-primary me-2"
// // //                     onClick={() => setCategory("1")}
// // //                 >
// // //                     Laptops
// // //                 </button>

// // //                 <button
// // //                     className="btn btn-outline-primary me-2"
// // //                     onClick={() => setCategory("2")}
// // //                 >
// // //                     Phones
// // //                 </button>

// // //                 <button
// // //                     className="btn btn-outline-primary"
// // //                     onClick={() => setCategory("3")}
// // //                 >
// // //                     Accessories
// // //                 </button>

// // //             </div>

// // //             {/* Product Grid */}
// // //             <div className="row">

// // //                 {filteredProducts.length === 0 ? (

// // //                     <p>No products found</p>

// // //                 ) : (

// // //                     filteredProducts.map(product => (

// // //                         <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">

// // //                             <div
// // //                                 className="card h-100 shadow-sm"
// // //                                 style={{ cursor: "pointer" }}
// // //                                 onClick={() => navigate(`/product/${product.id}`)}
// // //                             >

// // //                                 <img
// // //                                     src={product.imageUrl || "https://via.placeholder.com/300x200"}
// // //                                     className="card-img-top"
// // //                                     alt={product.name}
// // //                                     style={{ height: "200px", objectFit: "cover" }}
// // //                                 />

// // //                                 <div className="card-body">

// // //                                     <h5 className="card-title">
// // //                                         {product.name}
// // //                                     </h5>

// // //                                     <p className="text-warning mb-2">
// // //                                         ⭐⭐⭐⭐☆
// // //                                     </p>

// // //                                     <p className="fw-bold text-danger">
// // //                                         ₹{product.price}
// // //                                     </p>

// // //                                     <button
// // //                                         className="btn btn-warning w-100"
// // //                                         onClick={(e) => handleAddToCart(e, product.id)}
// // //                                     >
// // //                                         Add to Cart
// // //                                     </button>

// // //                                 </div>

// // //                             </div>

// // //                         </div>

// // //                     ))

// // //                 )}

// // //             </div>

// // //             {/* Pagination */}
// // //             <div className="text-center mt-4">

// // //                 <button
// // //                     className="btn btn-secondary me-3"
// // //                     onClick={() => setPage(page - 1)}
// // //                     disabled={page === 0}
// // //                 >
// // //                     Previous
// // //                 </button>

// // //                 <span className="fw-bold">Page {page + 1}</span>

// // //                 <button
// // //                     className="btn btn-secondary ms-3"
// // //                     onClick={() => setPage(page + 1)}
// // //                 >
// // //                     Next
// // //                 </button>

// // //             </div>

// // //         </div>

// // //     );
// // // }

// // // export default Home;




// // import { useEffect, useState, useContext } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { getAllProducts } from "../api/productApi";
// // import { addToCart } from "../api/cartApi";
// // import { CartContext } from "../context/CartContext";
// // import { toast } from "react-toastify";
// // import { IMAGE_BASE_URL } from "../utils/constants";

// // function Home() {

// //     const [products, setProducts] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [search, setSearch] = useState("");
// //     const [page, setPage] = useState(0);
// //     const [category, setCategory] = useState("all");
// //     const [sortOption, setSortOption] = useState("");
// //     const [wishlist, setWishlist] = useState([]);

// //     const cartContext = useContext(CartContext);
// //     const loadCartCount = cartContext?.loadCartCount;

// //     const navigate = useNavigate();

// //     useEffect(() => {
// //         loadProducts();
// //     }, [page]);

// //     const loadProducts = async () => {

// //         try {

// //             setLoading(true);

// //             const res = await getAllProducts(page);

// //             let productList = [];

// //             if (res.data?.data?.content) {
// //                 productList = res.data.data.content;
// //             } else if (res.data?.content) {
// //                 productList = res.data.content;
// //             } else if (Array.isArray(res.data)) {
// //                 productList = res.data;
// //             }

// //             // add demo rating
// //             productList = productList.map(p => ({
// //                 ...p,
// //                 rating: Math.floor(Math.random() * 5) + 1
// //             }));

// //             setProducts(productList);

// //         } catch (error) {

// //             console.error("Error loading products:", error);
// //             toast.error("Failed to load products");

// //         } finally {

// //             setLoading(false);
// //         }
// //     };

// //     const handleAddToCart = async (e, productId) => {

// //         e.stopPropagation();

// //         try {

// //             await addToCart(productId, 1);

// //             if (loadCartCount) {
// //                 loadCartCount();
// //             }

// //             toast.success("Product added to cart");

// //         } catch (error) {

// //             console.error("Add to cart error:", error);
// //             toast.error("Failed to add product to cart");
// //         }
// //     };

// //     const toggleWishlist = (e, productId) => {

// //         e.stopPropagation();

// //         setWishlist(prev => {

// //             if (prev.includes(productId)) {
// //                 toast.info("Removed from wishlist");
// //                 return prev.filter(id => id !== productId);
// //             } else {
// //                 toast.success("Added to wishlist");
// //                 return [...prev, productId];
// //             }

// //         });
// //     };

// //     // SEARCH + CATEGORY FILTER
// //     let filteredProducts = products
// //         .filter(product =>
// //             product?.name?.toLowerCase().includes(search.toLowerCase())
// //         )
// //         .filter(product => {

// //             if (category === "all") return true;

// //             const productCategoryId =
// //                 product?.category?.id ||
// //                 product?.categoryId;

// //             return String(productCategoryId) === category;
// //         });

// //     // SORTING
// //     if (sortOption === "priceLow") {
// //         filteredProducts.sort((a, b) => a.price - b.price);
// //     }

// //     if (sortOption === "priceHigh") {
// //         filteredProducts.sort((a, b) => b.price - a.price);
// //     }

// //     if (sortOption === "name") {
// //         filteredProducts.sort((a, b) =>
// //             a.name.localeCompare(b.name)
// //         );
// //     }

// //     if (loading) {
// //         return (
// //             <div className="container mt-5">
// //                 <h3>Loading products...</h3>
// //             </div>
// //         );
// //     }

// //     return (

// //         <div className="container mt-4">

// //             <h2 className="mb-4">🛍 E-Commerce Store</h2>

// //             {/* SEARCH */}
// //             <div className="row mb-3">

// //                 <div className="col-md-4">
// //                     <input
// //                         type="text"
// //                         className="form-control"
// //                         placeholder="Search products..."
// //                         value={search}
// //                         onChange={(e) => setSearch(e.target.value)}
// //                     />
// //                 </div>

// //                 {/* SORT */}
// //                 <div className="col-md-3">
// //                     <select
// //                         className="form-select"
// //                         value={sortOption}
// //                         onChange={(e) => setSortOption(e.target.value)}
// //                     >
// //                         <option value="">Sort By</option>
// //                         <option value="priceLow">Price: Low → High</option>
// //                         <option value="priceHigh">Price: High → Low</option>
// //                         <option value="name">Name A → Z</option>
// //                     </select>
// //                 </div>

// //             </div>

// //             {/* CATEGORY FILTER */}
// //             <div className="mb-4">

// //                 <button
// //                     className="btn btn-outline-primary me-2"
// //                     onClick={() => setCategory("all")}
// //                 >
// //                     All
// //                 </button>

// //                 <button
// //                     className="btn btn-outline-primary me-2"
// //                     onClick={() => setCategory("1")}
// //                 >
// //                     Laptops
// //                 </button>

// //                 <button
// //                     className="btn btn-outline-primary me-2"
// //                     onClick={() => setCategory("2")}
// //                 >
// //                     Phones
// //                 </button>

// //                 <button
// //                     className="btn btn-outline-primary"
// //                     onClick={() => setCategory("3")}
// //                 >
// //                     Accessories
// //                 </button>

// //             </div>

// //             {/* PRODUCT GRID */}
// //             <div className="row">

// //                 {filteredProducts.length === 0 ? (

// //                     <p>No products found</p>

// //                 ) : (

// //                     filteredProducts.map(product => (

// //                         <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">

// //                             <div
// //                                 className="card h-100 shadow-sm position-relative"
// //                                 style={{ cursor: "pointer" }}
// //                                 onClick={() => navigate(`/product/${product.id}`)}
// //                             >

// //                                 {/* WISHLIST ICON */}
// //                                 <div
// //                                     style={{
// //                                         position: "absolute",
// //                                         top: "10px",
// //                                         right: "10px",
// //                                         fontSize: "22px",
// //                                         cursor: "pointer"
// //                                     }}
// //                                     onClick={(e) => toggleWishlist(e, product.id)}
// //                                 >
// //                                     {wishlist.includes(product.id) ? "❤️" : "🤍"}
// //                                 </div>

// //                                 <img
// //                                     src={
// //                                         product.imageUrl
// //                                             ? `${IMAGE_BASE_URL}${product.imageUrl}`
// //                                             : "https://via.placeholder.com/300x200"
// //                                     }
// //                                     onError={(e) => {
// //                                         e.target.src = "https://via.placeholder.com/300x200";
// //                                     }}
// //                                     className="card-img-top"
// //                                     alt={product.name}
// //                                     style={{ height: "200px", objectFit: "cover" }}
// //                                 />

// //                                 <div className="card-body">

// //                                     <h5 className="card-title">
// //                                         {product.name}
// //                                     </h5>

// //                                     {/* RATING */}
// //                                     <div className="text-warning mb-2">
// //                                         {"⭐".repeat(Math.floor(product.rating || 4))}
// //                                         {"☆".repeat(5 - Math.floor(product.rating || 4))}
// //                                     </div>

// //                                     <p className="fw-bold text-danger">
// //                                         ₹{product.price}
// //                                     </p>

// //                                     <button
// //                                         className="btn btn-warning w-100"
// //                                         onClick={(e) => handleAddToCart(e, product.id)}
// //                                     >
// //                                         Add to Cart
// //                                     </button>

// //                                 </div>

// //                             </div>

// //                         </div>

// //                     ))

// //                 )}

// //             </div>

// //             {/* PAGINATION */}
// //             <div className="text-center mt-4">

// //                 <button
// //                     className="btn btn-secondary me-3"
// //                     onClick={() => setPage(page - 1)}
// //                     disabled={page === 0}
// //                 >
// //                     Previous
// //                 </button>

// //                 <span className="fw-bold">Page {page + 1}</span>

// //                 <button
// //                     className="btn btn-secondary ms-3"
// //                     onClick={() => setPage(page + 1)}
// //                 >
// //                     Next
// //                 </button>

// //             </div>

// //         </div>

// //     );
// // }

// // export default Home;













// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { getAllProducts } from "../api/productApi";
// import { addToCart } from "../api/cartApi";
// import { CartContext } from "../context/CartContext";
// import { toast } from "react-toastify";
// import { IMAGE_BASE_URL } from "../utils/constants";

// function Home() {

//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [search, setSearch] = useState("");
//     const [page, setPage] = useState(0);
//     const [category, setCategory] = useState("all");
//     const [sortOption, setSortOption] = useState("");
//     const [wishlist, setWishlist] = useState([]);

//     const cartContext = useContext(CartContext);
//     const loadCartCount = cartContext?.loadCartCount;

//     const navigate = useNavigate();

//     useEffect(() => {
//         loadProducts();
//     }, [page]);

//     const loadProducts = async () => {

//         try {

//             setLoading(true);

//             const res = await getAllProducts(page);

//             let productList = [];

//             if (res.data?.data?.content) {
//                 productList = res.data.data.content;
//             }
//             else if (res.data?.content) {
//                 productList = res.data.content;
//             }
//             else if (Array.isArray(res.data)) {
//                 productList = res.data;
//             }

//             productList = productList.map(p => ({
//                 ...p,
//                 rating: Math.floor(Math.random() * 5) + 1
//             }));

//             setProducts(productList);

//         } catch (error) {

//             console.error("Error loading products:", error);
//             toast.error("Failed to load products");

//         } finally {

//             setLoading(false);
//         }
//     };

//     const handleAddToCart = async (e, productId) => {

//         e.stopPropagation();

//         try {

//             await addToCart(productId, 1);

//             if (loadCartCount) {
//                 loadCartCount();
//             }

//             toast.success("Product added to cart");

//         } catch (error) {

//             console.error("Add to cart error:", error);
//             toast.error("Failed to add product to cart");
//         }
//     };

//     const toggleWishlist = (e, productId) => {

//         e.stopPropagation();

//         setWishlist(prev => {

//             if (prev.includes(productId)) {
//                 toast.info("Removed from wishlist");
//                 return prev.filter(id => id !== productId);
//             }
//             else {
//                 toast.success("Added to wishlist");
//                 return [...prev, productId];
//             }

//         });
//     };

//     let filteredProducts = products
//         .filter(product =>
//             product?.name?.toLowerCase().includes(search.toLowerCase())
//         )
//         .filter(product => {

//             if (category === "all") return true;

//             const productCategoryId =
//                 product?.category?.id ||
//                 product?.categoryId;

//             return String(productCategoryId) === category;
//         });

//     if (sortOption === "priceLow") {
//         filteredProducts.sort((a, b) => a.price - b.price);
//     }

//     if (sortOption === "priceHigh") {
//         filteredProducts.sort((a, b) => b.price - a.price);
//     }

//     if (sortOption === "name") {
//         filteredProducts.sort((a, b) =>
//             a.name.localeCompare(b.name)
//         );
//     }

//     if (loading) {
//         return (
//             <div className="container mt-5">
//                 <h3>Loading products...</h3>
//             </div>
//         );
//     }

//     return (

//         <div className="container mt-4">

//             <h2 className="mb-4">🛍 E-Commerce Store</h2>

//             {/* Search and Sort */}
//             <div className="row mb-3">

//                 <div className="col-md-4">
//                     <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Search products..."
//                         value={search}
//                         onChange={(e) => setSearch(e.target.value)}
//                     />
//                 </div>

//                 <div className="col-md-3">
//                     <select
//                         className="form-select"
//                         value={sortOption}
//                         onChange={(e) => setSortOption(e.target.value)}
//                     >
//                         <option value="">Sort By</option>
//                         <option value="priceLow">Price: Low → High</option>
//                         <option value="priceHigh">Price: High → Low</option>
//                         <option value="name">Name A → Z</option>
//                     </select>
//                 </div>

//             </div>

//             {/* Category Filter */}
//             <div className="mb-4">

//                 <button
//                     className="btn btn-outline-primary me-2"
//                     onClick={() => setCategory("all")}
//                 >
//                     All
//                 </button>

//                 <button
//                     className="btn btn-outline-primary me-2"
//                     onClick={() => setCategory("1")}
//                 >
//                     Laptops
//                 </button>

//                 <button
//                     className="btn btn-outline-primary me-2"
//                     onClick={() => setCategory("2")}
//                 >
//                     Phones
//                 </button>

//                 <button
//                     className="btn btn-outline-primary"
//                     onClick={() => setCategory("3")}
//                 >
//                     Accessories
//                 </button>

//             </div>

//             {/* Product Grid */}
//             <div className="row">

//                 {filteredProducts.length === 0 ? (

//                     <p>No products found</p>

//                 ) : (

//                     filteredProducts.map(product => {

//                         const imageName = product.imageUrl;

//                         return (

//                             <div
//                                 key={product.id}
//                                 className="col-lg-3 col-md-4 col-sm-6 mb-4"
//                             >

//                                 <div
//                                     className="card h-100 shadow-sm position-relative"
//                                     style={{ cursor: "pointer" }}
//                                     onClick={() =>
//                                         navigate(`/product/${product.id}`)
//                                     }
//                                 >

//                                     {/* Wishlist */}
//                                     <div
//                                         style={{
//                                             position: "absolute",
//                                             top: "10px",
//                                             right: "10px",
//                                             fontSize: "22px",
//                                             cursor: "pointer"
//                                         }}
//                                         onClick={(e) =>
//                                             toggleWishlist(e, product.id)
//                                         }
//                                     >
//                                         {wishlist.includes(product.id)
//                                             ? "❤️"
//                                             : "🤍"}
//                                     </div>

//                                     {/* Product Image */}
//                                     <img
//                                         src={
//                                             imageName
//                                                 ? `${IMAGE_BASE_URL}${imageName}`
//                                                 : "https://via.placeholder.com/300x200"
//                                         }
//                                         alt={product.name}
//                                         className="card-img-top"
//                                         style={{
//                                             height: "200px",
//                                             objectFit: "cover"
//                                         }}
//                                         onError={(e) => {
//                                             e.target.src =
//                                                 "https://via.placeholder.com/300x200";
//                                         }}
//                                     />

//                                     {/* Product Info */}
//                                     <div className="card-body">

//                                         <h5 className="card-title">
//                                             {product.name}
//                                         </h5>

//                                         <div className="text-warning mb-2">
//                                             {"⭐".repeat(
//                                                 Math.floor(product.rating || 4)
//                                             )}
//                                             {"☆".repeat(
//                                                 5 -
//                                                 Math.floor(
//                                                     product.rating || 4
//                                                 )
//                                             )}
//                                         </div>

//                                         <p className="fw-bold text-danger">
//                                             ₹{product.price}
//                                         </p>

//                                         <button
//                                             className="btn btn-warning w-100"
//                                             onClick={(e) =>
//                                                 handleAddToCart(
//                                                     e,
//                                                     product.id
//                                                 )
//                                             }
//                                         >
//                                             Add to Cart
//                                         </button>

//                                     </div>

//                                 </div>

//                             </div>

//                         );

//                     })

//                 )}

//             </div>

//             {/* Pagination */}
//             <div className="text-center mt-4">

//                 <button
//                     className="btn btn-secondary me-3"
//                     onClick={() => setPage(page - 1)}
//                     disabled={page === 0}
//                 >
//                     Previous
//                 </button>

//                 <span className="fw-bold">
//                     Page {page + 1}
//                 </span>

//                 <button
//                     className="btn btn-secondary ms-3"
//                     onClick={() => setPage(page + 1)}
//                 >
//                     Next
//                 </button>

//             </div>

//         </div>

//     );
// }

// export default Home;


import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getAllProducts } from "../api/productApi";
import { addToCart } from "../api/cartApi";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import { IMAGE_BASE_URL } from "../utils/constants";

function Home() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [category, setCategory] = useState("all");
    const [sortOption, setSortOption] = useState("");
    const [wishlist, setWishlist] = useState([]);

    const cartContext = useContext(CartContext);
    const loadCartCount = cartContext?.loadCartCount;

    const navigate = useNavigate();

    useEffect(() => {
        loadProducts();
    }, [page]);

    const loadProducts = async () => {

        try {

            setLoading(true);

            const res = await getAllProducts(page);

            let productList = [];

            if (res.data?.data?.content) {
                productList = res.data.data.content;
            }
            else if (res.data?.content) {
                productList = res.data.content;
            }
            else if (Array.isArray(res.data)) {
                productList = res.data;
            }

            productList = productList.map(p => ({
                ...p,
                rating: Math.floor(Math.random() * 5) + 1
            }));

            setProducts(productList);

        } catch (error) {

            console.error("Error loading products:", error);
            toast.error("Failed to load products");

        } finally {

            setLoading(false);
        }
    };

    const handleAddToCart = async (e, productId) => {

        e.stopPropagation();

        try {

            await addToCart(productId, 1);

            if (loadCartCount) {
                loadCartCount();
            }

            toast.success("Product added to cart");

        } catch (error) {

            console.error("Add to cart error:", error);
            toast.error("Failed to add product to cart");
        }
    };

    const toggleWishlist = (e, productId) => {

        e.stopPropagation();

        setWishlist(prev => {

            if (prev.includes(productId)) {
                toast.info("Removed from wishlist");
                return prev.filter(id => id !== productId);
            }
            else {
                toast.success("Added to wishlist");
                return [...prev, productId];
            }

        });
    };

    let filteredProducts = products
        .filter(product =>
            product?.name?.toLowerCase().includes(search.toLowerCase())
        )
        .filter(product => {

            if (category === "all") return true;

            const productCategoryId =
                product?.category?.id ||
                product?.categoryId;

            return String(productCategoryId) === category;
        });

    if (sortOption === "priceLow") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "priceHigh") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (loading) {
        return (
            <div className="container mt-5">
                <h3>Loading products...</h3>
            </div>
        );
    }

    return (

        <div className="container mt-4">

            <h2 className="mb-4">🛍 E-Commerce Store</h2>

            {/* Search and Sort */}
            <div className="row mb-3">

                <div className="col-md-4">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <select
                        className="form-select"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="">Sort By</option>
                        <option value="priceLow">Price: Low → High</option>
                        <option value="priceHigh">Price: High → Low</option>
                        <option value="name">Name A → Z</option>
                    </select>
                </div>

            </div>

            {/* Category Filter */}
            <div className="mb-4">

                <button
                    className="btn btn-outline-primary me-2"
                    onClick={() => setCategory("all")}
                >
                    All
                </button>

                <button
                    className="btn btn-outline-primary me-2"
                    onClick={() => setCategory("1")}
                >
                    Laptops
                </button>

                <button
                    className="btn btn-outline-primary me-2"
                    onClick={() => setCategory("2")}
                >
                    Phones
                </button>

                <button
                    className="btn btn-outline-primary"
                    onClick={() => setCategory("3")}
                >
                    Accessories
                </button>

            </div>

            {/* Product Grid */}
            <div className="row">

                {filteredProducts.length === 0 ? (

                    <p>No products found</p>

                ) : (

                    filteredProducts.map(product => {

                        const imageName =
                            product.imageUrl ||
                            product.image_url ||
                            product.image;

                        return (

                            <div
                                key={product.id}
                                className="col-lg-3 col-md-4 col-sm-6 mb-4"
                            >

                                <div
                                    className="card h-100 shadow-sm position-relative"
                                    style={{ cursor: "pointer" }}
                                    onClick={() =>
                                        navigate(`/product/${product.id}`)
                                    }
                                >

                                    {/* Wishlist */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "10px",
                                            right: "10px",
                                            fontSize: "22px",
                                            cursor: "pointer"
                                        }}
                                        onClick={(e) =>
                                            toggleWishlist(e, product.id)
                                        }
                                    >
                                        {wishlist.includes(product.id)
                                            ? "❤️"
                                            : "🤍"}
                                    </div>

                                    {/* Product Image */}
                                    <img
                                        src={
                                            imageName
                                                ? `${IMAGE_BASE_URL}${imageName}`
                                                : "https://via.placeholder.com/300x200"
                                        }
                                        alt={product.name}
                                        className="card-img-top"
                                        style={{
                                            height: "200px",
                                            objectFit: "cover"
                                        }}
                                        onError={(e) => {
                                            e.target.src =
                                                "https://via.placeholder.com/300x200";
                                        }}
                                    />

                                    {/* Product Info */}
                                    <div className="card-body">

                                        <h5 className="card-title">
                                            {product.name}
                                        </h5>

                                        <div className="text-warning mb-2">
                                            {"⭐".repeat(
                                                Math.floor(product.rating || 4)
                                            )}
                                            {"☆".repeat(
                                                5 -
                                                Math.floor(product.rating || 4)
                                            )}
                                        </div>

                                        <p className="fw-bold text-danger">
                                            ₹{product.price}
                                        </p>

                                        <button
                                            className="btn btn-warning w-100"
                                            onClick={(e) =>
                                                handleAddToCart(
                                                    e,
                                                    product.id
                                                )
                                            }
                                        >
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );

                    })

                )}

            </div>

            {/* Pagination */}
            <div className="text-center mt-4">

                <button
                    className="btn btn-secondary me-3"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 0}
                >
                    Previous
                </button>

                <span className="fw-bold">
                    Page {page + 1}
                </span>

                <button
                    className="btn btn-secondary ms-3"
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

            </div>

        </div>

    );
}

export default Home;

