import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {

    const { cartCount = 0, loadCartCount } = useContext(CartContext) || {};
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");

        if (loadCartCount) {
            loadCartCount();
        }

        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

            <Link className="navbar-brand fw-bold" to="/">
                🛒 MyStore
            </Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarContent"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarContent">

                <ul className="navbar-nav ms-auto align-items-lg-center">

                    <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/orders">Orders</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/cart">
                            Cart ({cartCount})
                        </Link>
                    </li>

                    {token && (
                        <li className="nav-item">
                            <Link className="nav-link" to="/admin">
                                Admin
                            </Link>
                        </li>
                    )}

                    {!token ? (
                        <>
                            <li className="nav-item">
                                <Link className="nav-link" to="/login">
                                    Login
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/register">
                                    Register
                                </Link>
                            </li>
                        </>
                    ) : (
                        <li className="nav-item ms-lg-3">
                            <button
                                onClick={handleLogout}
                                className="btn btn-warning btn-sm"
                            >
                                Logout
                            </button>
                        </li>
                    )}

                </ul>

            </div>

        </nav>

    );
}

export default Navbar;