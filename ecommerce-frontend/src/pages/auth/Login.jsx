import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await loginUser({
                email: email,
                password: password
            });

            console.log("LOGIN RESPONSE:", res.data);

            // Save JWT token
            const token = res.data;
            localStorage.setItem("token", token);

            toast.success("Login successful");

            // Redirect to home page
            navigate("/");

        } catch (error) {

            console.error("Login error:", error);

            toast.error("Invalid email or password");

        }
    };

    return (
        <div
            style={{
                padding: "40px",
                maxWidth: "400px",
                margin: "auto"
            }}
        >
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "15px"
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#ff9900",
                        border: "none",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;