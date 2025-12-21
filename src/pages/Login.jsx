import { useState } from "react";
import { login as loginApi, verify2FA } from "../api/auth.api";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [requires2FA, setRequires2FA] = useState(false);
    const [userId, setUserId] = useState(null);
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await loginApi(form);
            if (res.requires2FA) {
                setRequires2FA(true);
                setUserId(res.userId);
            } else {
                login(res);
                if (res.role === "PASSENGER") navigate("/passenger");
                if (res.role === "STAFF") navigate("/staff");
                if (res.role === "ADMIN") navigate("/admin");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    const submit2FA = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await verify2FA(userId, code);
            login(res);
            if (res.role === "PASSENGER") navigate("/passenger");
            if (res.role === "STAFF") navigate("/staff");
            if (res.role === "ADMIN") navigate("/admin");
        } catch (err) {
            setError(err.response?.data?.message || "Invalid code");
        }
    };

    if (requires2FA) {
        return (
            <form onSubmit={submit2FA}>
                <h2>Enter 2FA Code</h2>
                <p>Check your email for the 6-digit code.</p>
                <input
                    placeholder="6-digit code"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    maxLength={6}
                    required
                />
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <Button variant="primary" type="submit">Verify</Button>
                <p><button type="button" onClick={() => { setRequires2FA(false); setCode(""); setError(""); }}>Back</button></p>
            </form>
        );
    }

    return (
        <form onSubmit={submit}>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} required />
            <div style={{ position: 'relative' }}>
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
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
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <Button variant="primary" type="submit">Login</Button>
            <p><a href="/forgot-password">Forgot Password?</a></p>
        </form>
    );
};

export default Login;
