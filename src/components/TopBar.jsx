import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import GlobalSearch from "./GlobalSearch";

const TopBar = () => {
    const { user } = useAuth();
    const [showSearch, setShowSearch] = useState(false);

    // Add keyboard shortcut for search
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setShowSearch(true);
            }
            if (e.key === 'Escape') {
                setShowSearch(false);
            }
        };
        
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <>
            <div style={{
                height: "60px",
                backgroundColor: "#007bff",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                paddingLeft: "270px",
            }}>
                <h2>Flight Reservation System</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button
                        onClick={() => setShowSearch(true)}
                        style={{
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            border: '1px solid rgba(255,255,255,0.3)',
                            color: 'white',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        🔍 Search (Ctrl+K)
                    </button>
                    <div>Welcome, {user?.firstName || user?.email}</div>
                </div>
            </div>
            
            {showSearch && (
                <GlobalSearch onClose={() => setShowSearch(false)} />
            )}
        </>
    );
};

export default TopBar;