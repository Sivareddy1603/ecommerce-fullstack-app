import { useState } from "react";
import { registerUser } from "../../api/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await registerUser({
                name,
                email,
                password
            });

            toast.success("Registration successful");

            navigate("/login");

        } catch (error) {

            console.error("Register error:", error);

            toast.error("Registration failed");
        }
    };

    return (

        <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>

            <h2>Register</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "#007bff",
                        border: "none",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "5px"
                    }}
                >
                    Register
                </button>

            </form>

        </div>

    );
}

export default Register;