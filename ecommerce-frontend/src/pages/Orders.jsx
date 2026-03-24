

// import { useEffect, useState } from "react";
// import { getOrders } from "../api/orderApi";

// function Orders() {

//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         loadOrders();
//     }, []);

//     const loadOrders = async () => {

//         try {

//             const data = await getOrders();

//             console.log("Orders:", data);

//             setOrders(Array.isArray(data) ? data : []);

//         } catch (error) {

//             console.error("Error loading orders:", error);
//             setOrders([]);

//         } finally {

//             setLoading(false);

//         }

//     };

//     if (loading) {
//         return (
//             <div style={{ padding: "40px" }}>
//                 <h2>Loading orders...</h2>
//             </div>
//         );
//     }

//     return (

//         <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>

//             <h1 style={{ marginBottom: "20px" }}>My Orders</h1>

//             {orders.length === 0 ? (

//                 <div>
//                     <p>No orders yet</p>
//                     <button onClick={loadOrders} style={{ marginTop: "10px" }}>
//                         Refresh
//                     </button>
//                 </div>

//             ) : (

//                 orders.map((order) => (

//                     <div
//                         key={order.id}
//                         style={{
//                             background: "white",
//                             color: "black",
//                             padding: "20px",
//                             marginBottom: "15px",
//                             borderRadius: "10px",
//                             boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
//                         }}
//                     >

//                         <h3>Order #{order.id}</h3>

//                         <p>
//                             <strong>Total:</strong> ₹{order.totalAmount}
//                         </p>

//                         <p>
//                             <strong>Date:</strong>{" "}
//                             {order.orderDate
//                                 ? new Date(order.orderDate).toLocaleString()
//                                 : "N/A"}
//                         </p>

//                         {order.items && order.items.length > 0 && (

//                             <div style={{ marginTop: "10px" }}>

//                                 <h4>Items</h4>

//                                 {order.items.map((item) => (

//                                     <div
//                                         key={item.id}
//                                         style={{
//                                             display: "flex",
//                                             justifyContent: "space-between",
//                                             borderBottom: "1px solid #eee",
//                                             padding: "6px 0"
//                                         }}
//                                     >

//                                         <span>{item.product?.name}</span>

//                                         <span>
//                                             {item.quantity} × ₹{item.price}
//                                         </span>

//                                     </div>

//                                 ))}

//                             </div>

//                         )}

//                     </div>

//                 ))

//             )}

//         </div>

//     );

// }

// export default Orders;

// import { useEffect, useState } from "react";
// import { getOrders } from "../api/orderApi";

// function Orders() {

//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         loadOrders();
//     }, []);

//     const loadOrders = async () => {

//         try {

//             const data = await getOrders();

//             console.log("Orders:", data);

//             setOrders(Array.isArray(data) ? data : []);

//         } catch (error) {

//             console.error("Error loading orders:", error);
//             setOrders([]);

//         } finally {

//             setLoading(false);

//         }

//     };

//     if (loading) {
//         return (
//             <div className="container mt-5">
//                 <h3>Loading orders...</h3>
//             </div>
//         );
//     }

//     return (

//         <div className="container mt-4">

//             <h2 className="mb-4">My Orders</h2>

//             {orders.length === 0 ? (

//                 <div>
//                     <p>No orders yet</p>
//                     <button
//                         onClick={loadOrders}
//                         className="btn btn-primary mt-2"
//                     >
//                         Refresh
//                     </button>
//                 </div>

//             ) : (

//                 orders.map((order) => (

//                     <div key={order.id} className="card mb-4">

//                         <div className="card-body">

//                             <div className="d-flex justify-content-between mb-2">

//                                 <h5>Order #{order.id}</h5>

//                                 <span>
//                                     {order.orderDate
//                                         ? new Date(order.orderDate).toLocaleString()
//                                         : "N/A"}
//                                 </span>

//                             </div>

//                             <p>
//                                 <strong>Total:</strong> ₹{order.totalAmount}
//                             </p>

//                             {order.items && order.items.length > 0 && (

//                                 <div className="mt-3">

//                                     <h6>Items</h6>

//                                     {order.items.map((item) => (

//                                         <div
//                                             key={item.id}
//                                             className="d-flex align-items-center justify-content-between border-bottom py-2"
//                                         >

//                                             <div className="d-flex align-items-center gap-3">

//                                                 <img
//                                                     src={`http://localhost:8080/images/${item.product?.imageUrl}`}
//                                                     alt={item.product?.name}
//                                                     width="60"
//                                                     height="60"
//                                                     style={{ objectFit: "cover" }}
//                                                 />

//                                                 <span>{item.product?.name}</span>

//                                             </div>

//                                             <span>
//                                                 {item.quantity} × ₹{item.price}
//                                             </span>

//                                         </div>

//                                     ))}

//                                 </div>

//                             )}

//                         </div>

//                     </div>

//                 ))

//             )}

//         </div>

//     );

// }

// export default Orders;

import { useEffect, useState } from "react";
import { getOrders } from "../api/orderApi";

function Orders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const data = await getOrders();

            console.log("Orders:", data);

            setOrders(Array.isArray(data) ? data : []);

        } catch (error) {

            console.error("Error loading orders:", error);
            setOrders([]);

        } finally {

            setLoading(false);

        }

    };

    const getStatusBadge = (status) => {

        if (!status) return "secondary";

        switch (status.toUpperCase()) {
            case "PLACED":
                return "primary";
            case "PROCESSING":
                return "warning";
            case "SHIPPED":
                return "info";
            case "DELIVERED":
                return "success";
            default:
                return "secondary";
        }

    };

    if (loading) {
        return (
            <div className="container mt-5">
                <h3>Loading orders...</h3>
            </div>
        );
    }

    return (

        <div className="container mt-4">

            <h2 className="mb-4">My Orders</h2>

            {orders.length === 0 ? (

                <div>
                    <p>No orders yet</p>
                    <button
                        onClick={loadOrders}
                        className="btn btn-primary mt-2"
                    >
                        Refresh
                    </button>
                </div>

            ) : (

                orders.map((order) => (

                    <div key={order.id} className="card mb-4 shadow-sm">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-2">

                                <h5>Order #{order.id}</h5>

                                <span className={`badge bg-${getStatusBadge(order.status)}`}>
                                    {order.status || "PLACED"}
                                </span>

                            </div>

                            <p className="mb-1">
                                <strong>Total:</strong> ₹{order.totalAmount}
                            </p>

                            <p className="mb-3">
                                <strong>Date:</strong>{" "}
                                {order.orderDate
                                    ? new Date(order.orderDate).toLocaleString()
                                    : "N/A"}
                            </p>

                            {order.items && order.items.length > 0 && (

                                <div>

                                    {order.items.map((item) => (

                                        <div
                                            key={item.id}
                                            className="d-flex align-items-center justify-content-between border-bottom py-2"
                                        >

                                            <div className="d-flex align-items-center gap-3">

                                                <img
                                                    src={`http://localhost:8080/images/${item.product?.imageUrl}`}
                                                    alt={item.product?.name}
                                                    width="60"
                                                    height="60"
                                                    style={{ objectFit: "cover", borderRadius: "6px" }}
                                                />

                                                <div>

                                                    <div>{item.product?.name}</div>

                                                    <small className="text-muted">
                                                        Qty: {item.quantity}
                                                    </small>

                                                </div>

                                            </div>

                                            <strong>
                                                ₹{item.price * item.quantity}
                                            </strong>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default Orders;