
// import { useEffect, useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { checkout } from "../api/orderApi";
// import {
//   getCart,
//   removeFromCart,
//   increaseQuantity,
//   decreaseQuantity
// } from "../api/cartApi";

// function Cart() {

//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const { loadCartCount } = useContext(CartContext);

//   useEffect(() => {
//     loadCart();
//   }, []);

//   const loadCart = async () => {

//     try {

//       const res = await getCart();

//       console.log("Cart response:", res.data);

//       if (Array.isArray(res.data)) {
//         setCartItems(res.data);
//       }
//       else if (res.data?.items) {
//         setCartItems(res.data.items);
//       }
//       else {
//         setCartItems([]);
//       }

//     } catch (error) {

//       console.error("Error loading cart:", error);
//       setCartItems([]);

//     } finally {
//       setLoading(false);
//     }

//   };

//   const handleRemove = async (cartItemId) => {

//     try {

//       await removeFromCart(cartItemId);

//       alert("Item removed from cart");

//       loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error removing item:", error);

//     }

//   };

//   const handleIncrease = async (cartItemId) => {

//     try {

//       await increaseQuantity(cartItemId);

//       loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error increasing quantity:", error);

//     }

//   };

//   const handleDecrease = async (cartItemId, quantity) => {

//     if (quantity <= 1) {
//       return;
//     }

//     try {

//       await decreaseQuantity(cartItemId);

//       loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error decreasing quantity:", error);

//     }

//   };

//   const handleCheckout = async () => {

//     try {

//       await checkout();

//       alert("Order placed successfully 🎉");

//       loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Checkout error:", error);
//       alert("Checkout failed");

//     }

//   };

//   const calculateTotal = () => {

//     return cartItems.reduce(
//       (total, item) => total + item.product.price * item.quantity,
//       0
//     );

//   };

//   if (loading) {
//     return (
//       <div style={{ padding: "40px" }}>
//         <h2>Loading cart...</h2>
//       </div>
//     );
//   }

//   return (

//     <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>

//       <h1 style={{ marginBottom: "20px" }}>Cart Items</h1>

//       {cartItems.length === 0 ? (

//         <p>Your cart is empty</p>

//       ) : (

//         <div>

//           {cartItems.map((item) => (

//             <div
//               key={item.id}
//               style={{
//                 background: "white",
//                 color: "black",
//                 padding: "20px",
//                 marginBottom: "15px",
//                 borderRadius: "10px",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
//               }}
//             >

//               <div>

//                 <h3>{item.product?.name}</h3>

//                 <p>Price: ₹{item.product?.price}</p>

//                 <p>
//                   Subtotal: ₹{item.product?.price * item.quantity}
//                 </p>

//               </div>

//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

//                 <button
//                   onClick={() => handleDecrease(item.id, item.quantity)}
//                   style={{
//                     padding: "6px 10px",
//                     cursor: "pointer"
//                   }}
//                 >
//                   -
//                 </button>

//                 <span style={{ fontWeight: "bold" }}>
//                   {item.quantity}
//                 </span>

//                 <button
//                   onClick={() => handleIncrease(item.id)}
//                   style={{
//                     padding: "6px 10px",
//                     cursor: "pointer"
//                   }}
//                 >
//                   +
//                 </button>

//               </div>

//               <button
//                 onClick={() => handleRemove(item.id)}
//                 style={{
//                   background: "red",
//                   color: "white",
//                   border: "none",
//                   padding: "8px 12px",
//                   borderRadius: "5px",
//                   cursor: "pointer"
//                 }}
//               >
//                 Remove
//               </button>

//             </div>

//           ))}

//           <h2 style={{ marginTop: "20px" }}>
//             Total: ₹{calculateTotal()}
//           </h2>

//           <button
//             onClick={handleCheckout}
//             style={{
//               background: "green",
//               color: "white",
//               border: "none",
//               padding: "12px 20px",
//               borderRadius: "5px",
//               cursor: "pointer",
//               marginTop: "15px"
//             }}
//           >
//             Checkout
//           </button>

//         </div>

//       )}

//     </div>

//   );

// }

// export default Cart;


// import { useEffect, useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { checkout } from "../api/orderApi";
// import {
//   getCart,
//   removeFromCart,
//   increaseQuantity,
//   decreaseQuantity
// } from "../api/cartApi";

// function Cart() {

//   const [cartItems, setCartItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);

//   const { loadCartCount } = useContext(CartContext);

//   useEffect(() => {
//     loadCart();
//   }, []);

//   const loadCart = async () => {

//     try {

//       const response = await getCart();

//       console.log("Cart API Response:", response);

//       // handle both axios response and direct data
//       const data = response?.data || response;

//       if (Array.isArray(data)) {
//         setCartItems(data);
//       } else {
//         setCartItems([]);
//       }

//     } catch (error) {

//       console.error("Error loading cart:", error);
//       setCartItems([]);

//     } finally {
//       setLoading(false);
//     }

//   };

//   const handleRemove = async (cartItemId) => {

//     try {

//       await removeFromCart(cartItemId);

//       alert("Item removed from cart");

//       await loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error removing item:", error);

//     }

//   };

//   const handleIncrease = async (cartItemId) => {

//     try {

//       await increaseQuantity(cartItemId);

//       await loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error increasing quantity:", error);

//     }

//   };

//   const handleDecrease = async (cartItemId, quantity) => {

//     if (quantity <= 1) return;

//     try {

//       await decreaseQuantity(cartItemId);

//       await loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Error decreasing quantity:", error);

//     }

//   };

//   const handleCheckout = async () => {

//     if (cartItems.length === 0) {
//       alert("Cart is empty");
//       return;
//     }

//     try {

//       setProcessing(true);

//       await checkout();

//       alert("Order placed successfully 🎉");

//       await loadCart();
//       loadCartCount();

//     } catch (error) {

//       console.error("Checkout error:", error);
//       alert("Checkout failed");

//     } finally {
//       setProcessing(false);
//     }

//   };

//   const calculateTotal = () => {

//     return cartItems.reduce(
//       (total, item) => total + item.product.price * item.quantity,
//       0
//     );

//   };

//   if (loading) {
//     return (
//       <div style={{ padding: "40px" }}>
//         <h2>Loading cart...</h2>
//       </div>
//     );
//   }

//   return (

//     <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>

//       <h1 style={{ marginBottom: "20px" }}>Cart Items</h1>

//       {cartItems.length === 0 ? (

//         <p>Your cart is empty</p>

//       ) : (

//         <div>

//           {cartItems.map((item) => (

//             <div
//               key={item.id}
//               style={{
//                 background: "white",
//                 color: "black",
//                 padding: "20px",
//                 marginBottom: "15px",
//                 borderRadius: "10px",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
//               }}
//             >

//               <div>

//                 <h3>{item.product?.name}</h3>

//                 <p>Price: ₹{item.product?.price}</p>

//                 <p>
//                   Subtotal: ₹{item.product?.price * item.quantity}
//                 </p>

//               </div>

//               <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

//                 <button
//                   onClick={() => handleDecrease(item.id, item.quantity)}
//                   style={{ padding: "6px 10px", cursor: "pointer" }}
//                 >
//                   -
//                 </button>

//                 <span style={{ fontWeight: "bold" }}>
//                   {item.quantity}
//                 </span>

//                 <button
//                   onClick={() => handleIncrease(item.id)}
//                   style={{ padding: "6px 10px", cursor: "pointer" }}
//                 >
//                   +
//                 </button>

//               </div>

//               <button
//                 onClick={() => handleRemove(item.id)}
//                 style={{
//                   background: "red",
//                   color: "white",
//                   border: "none",
//                   padding: "8px 12px",
//                   borderRadius: "5px",
//                   cursor: "pointer"
//                 }}
//               >
//                 Remove
//               </button>

//             </div>

//           ))}

//           <h2 style={{ marginTop: "20px" }}>
//             Total: ₹{calculateTotal()}
//           </h2>

//           <button
//             onClick={handleCheckout}
//             disabled={processing}
//             style={{
//               background: "green",
//               color: "white",
//               border: "none",
//               padding: "12px 20px",
//               borderRadius: "5px",
//               cursor: "pointer",
//               marginTop: "15px"
//             }}
//           >
//             {processing ? "Processing..." : "Checkout"}
//           </button>

//         </div>

//       )}

//     </div>

//   );

// }

// export default Cart;

import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { checkout } from "../api/orderApi";
import {
  getCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from "../api/cartApi";

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const { loadCartCount } = useContext(CartContext);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {

    try {

      const response = await getCart();

      console.log("Cart API Response:", response);

      const data = response?.data || response;

      if (Array.isArray(data)) {
        setCartItems(data);
      } else {
        setCartItems([]);
      }

    } catch (error) {

      console.error("Error loading cart:", error);
      setCartItems([]);

    } finally {
      setLoading(false);
    }

  };

  const handleRemove = async (cartItemId) => {

    try {

      await removeFromCart(cartItemId);

      await loadCart();
      loadCartCount();

    } catch (error) {

      console.error("Error removing item:", error);

    }

  };

  const handleIncrease = async (cartItemId) => {

    try {

      await increaseQuantity(cartItemId);

      await loadCart();
      loadCartCount();

    } catch (error) {

      console.error("Error increasing quantity:", error);

    }

  };

  const handleDecrease = async (cartItemId, quantity) => {

    if (quantity <= 1) return;

    try {

      await decreaseQuantity(cartItemId);

      await loadCart();
      loadCartCount();

    } catch (error) {

      console.error("Error decreasing quantity:", error);

    }

  };

  const handleCheckout = async () => {

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {

      setProcessing(true);

      await checkout();

      alert("Order placed successfully 🎉");

      await loadCart();
      loadCartCount();

    } catch (error) {

      console.error("Checkout error:", error);
      alert("Checkout failed");

    } finally {
      setProcessing(false);
    }

  };

  const calculateTotal = () => {

    return cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );

  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading cart...</h3>
      </div>
    );
  }

  return (

    <div className="container mt-4">

      <h2 className="mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (

        <p>Your cart is empty</p>

      ) : (

        <div className="row">

          {cartItems.map((item) => (

            <div key={item.id} className="col-md-12 mb-3">

              <div className="card p-3">

                <div className="d-flex justify-content-between align-items-center">

                  <div className="d-flex align-items-center gap-3">

                    <img
                      src={`http://localhost:8080/images/${item.product?.imageUrl}`}
                      alt={item.product?.name}
                      width="80"
                      height="80"
                      style={{ objectFit: "cover" }}
                    />

                    <div>

                      <h5>{item.product?.name}</h5>

                      <p className="mb-1">
                        Price: ₹{item.product?.price}
                      </p>

                      <p className="mb-0">
                        Subtotal: ₹{item.product?.price * item.quantity}
                      </p>

                    </div>

                  </div>

                  <div className="d-flex align-items-center gap-2">

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleDecrease(item.id, item.quantity)}
                    >
                      -
                    </button>

                    <span style={{ fontWeight: "bold", width: "30px", textAlign: "center" }}>
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleIncrease(item.id)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

          <div className="mt-3">

            <h4>Total: ₹{calculateTotal()}</h4>

            <button
              className="btn btn-success mt-2"
              onClick={handleCheckout}
              disabled={processing}
            >
              {processing ? "Processing..." : "Checkout"}
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default Cart;