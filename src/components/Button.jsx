const Button = ({ children, onClick, type = "button", variant = "primary", size = "medium", disabled = false, ...props }) => {
    const baseStyles = {
        border: "none",
        borderRadius: "5px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: size === "small" ? "14px" : size === "large" ? "18px" : "16px",
        padding: size === "small" ? "6px 12px" : size === "large" ? "14px 28px" : "10px 20px",
        transition: "background-color 0.3s, transform 0.1s",
        fontWeight: "500",
    };

    const variants = {
        primary: {
            backgroundColor: disabled ? "#ccc" : "#007bff",
            color: "white",
        },
        secondary: {
            backgroundColor: disabled ? "#ccc" : "#6c757d",
            color: "white",
        },
        danger: {
            backgroundColor: disabled ? "#ccc" : "#dc3545",
            color: "white",
        },
        success: {
            backgroundColor: disabled ? "#ccc" : "#28a745",
            color: "white",
        },
        warning: {
            backgroundColor: disabled ? "#ccc" : "#ffc107",
            color: "#212529",
        },
        outline: {
            backgroundColor: "transparent",
            color: disabled ? "#ccc" : "#007bff",
            border: `1px solid ${disabled ? "#ccc" : "#007bff"}`,
        },
    };

    const handleMouseDown = (e) => {
        if (!disabled) {
            e.target.style.transform = "scale(0.98)";
        }
    };

    const handleMouseUp = (e) => {
        if (!disabled) {
            e.target.style.transform = "scale(1)";
        }
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            style={{ ...baseStyles, ...variants[variant] }}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;