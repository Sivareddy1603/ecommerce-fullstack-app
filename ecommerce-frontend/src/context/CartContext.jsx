// import { createContext, useState, useEffect } from "react";
// import { getCart } from "../api/cartApi";

// export const CartContext = createContext(null);

// export const CartProvider = ({ children }) => {

//     const [cartCount, setCartCount] = useState(0);

//     const loadCartCount = async () => {

//         try {

//             const res = await getCart();

//             console.log("Cart Response:", res.data);

//             let items = [];

//             // Handle backend responses safely
//             if (Array.isArray(res.data)) {
//                 items = res.data;
//             }
//             else if (res.data && res.data.items) {
//                 items = res.data.items;
//             }

//             const totalItems = items.reduce(
//                 (sum, item) => sum + (item.quantity || 0),
//                 0
//             );

//             setCartCount(totalItems);

//         } catch (error) {

//             console.error("Cart count error:", error);
//             setCartCount(0);

//         }

//     };

//     useEffect(() => {
//         loadCartCount();
//     }, []);

//     return (
//         <CartContext.Provider
//             value={{
//                 cartCount,
//                 loadCartCount
//             }}
//         >
//             {children}
//         </CartContext.Provider>
//     );

// };

import { createContext, useState, useEffect } from "react";
import { getCart } from "../api/cartApi";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

    const [cartCount, setCartCount] = useState(0);

    const loadCartCount = async () => {

        try {

            const data = await getCart();

            console.log("Cart Response:", data);

            let items = [];

            if (Array.isArray(data)) {
                items = data;
            }
            else if (data && data.items) {
                items = data.items;
            }

            const totalItems = items.reduce(
                (sum, item) => sum + (item.quantity || 0),
                0
            );

            setCartCount(totalItems);

        } catch (error) {

            console.error("Cart count error:", error);
            setCartCount(0);

        }

    };

    useEffect(() => {
        loadCartCount();
    }, []);

    return (

        <CartContext.Provider
            value={{
                cartCount,
                loadCartCount
            }}
        >

            {children}

        </CartContext.Provider>

    );

};