import { useState } from "react";
import { login as loginApi } from "../api/auth.api";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        const res = await loginApi(form);
        login(res);

        if (res.role === "PASSENGER") navigate("/passenger");
        if (res.role === "STAFF") navigate("/staff");
        if (res.role === "ADMIN") navigate("/admin");
    };

    return (
        <form onSubmit={submit}>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
            <div style={{ position: 'relative' }}>
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                        position: 'absolute',
                        right: 10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    {showPassword ? '🙈' : '👁️'}
                </button>
            </div>
            <button>Login</button>
        </form>
    );
};

export default Login;
