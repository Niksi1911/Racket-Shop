import { useState } from "react";
import { CartContext } from "../context";


function CartProvider({ children }) {

    const [cart, setCart] = useState([]);

    function addToCart(racket) {
        const exists = cart.find((item) => item._id === racket._id);

        if (exists) {
            const newCart = cart.map((item) => {
                if (item._id === racket._id) {
                    return { ...item, quantity: item.quantity + 1 };
                } else {
                    return item;
                }
            });
            setCart(newCart);
        } else {
            setCart([...cart, { ...racket, quantity: 1 }]);
        }
    }

    return (
        <CartContext.Provider value={{ cart, addToCart }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;