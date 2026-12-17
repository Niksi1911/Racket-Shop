import racketLogo from "../src/assets/racket-logo.png"
import racketShop from "../src/assets/racket-shop.png"
import cartIcon from "../src/assets/cart-icon.png"
import { Link } from "react-router";
import "./NavBar.css";
import { useContext } from "react";
import { CartContext } from "./context";

function NavBar() {

    const { cart } = useContext(CartContext);

    let totalItems = 0;
    cart.forEach((item) => {
        totalItems = totalItems + item.quantity;
    });

    return (
        <div className="navbar">
            <div className="navbar-container">

                <div className="navbar-logo">
                    <img src={racketLogo} alt="" className="navbar-logo-icon" />
                    <img src={racketShop} alt="" className ="navbar-logo-text" />
                </div>

                <div className="navbar-links">
                    <Link to="/" className="navbar-link-home">
                        Home
                    </Link>

                    <Link to="/cart" className="navbar-cart">
                       <img src={cartIcon} alt="" className="navbar-cart-icon" />
                       <span> Cart ({totalItems})</span>
                    </Link>

                </div>
            </div>
        </div>
    );
}

export default NavBar;