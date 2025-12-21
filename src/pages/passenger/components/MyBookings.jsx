import { useEffect, useState } from "react";
import { cancelBooking, myBookings } from "../../../api/bookings.api";
import { payBooking } from "../../../api/payments.api";

const MyBookings = () => {
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [error, setError] = useState("");
    const [busyId, setBusyId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const load = async () => {
        setError("");
        try {
            const data = await myBookings();
            setItems(data);
            setFilteredItems(data);
        } catch (err) {
            setError(err?.response?.data?.message || "Failed to load bookings");
        }
    };

    useEffect(() => {
        load();
    }, []);

    useEffect(() => {
        let filtered = items.filter(booking =>
            (booking.bookingRef || booking.id.toString()).toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (statusFilter !== "ALL") {
            filtered = filtered.filter(booking => booking.status === statusFilter);
        }

        setFilteredItems(filtered);
        setCurrentPage(1);
    }, [searchTerm, statusFilter, items]);

    const cancel = async (id) => {
        setBusyId(id);
        setError("");
        try {
            await cancelBooking(id);
            await load();
        } catch (err) {
            setError(err?.response?.data?.message || "Failed to cancel booking");
        } finally {
            setBusyId(null);
        }
    };

    const pay = async (id) => {
        setBusyId(id);
        setError("");
        try {
            await payBooking({ bookingId: id });
            await load();
            alert("Payment successful! Your ticket(s) should now appear in My Tickets.");
        } catch (err) {
            setError(err?.response?.data?.message || "Payment failed");
        } finally {
            setBusyId(null);
        }
    };

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBookings = filteredItems.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div>
            <h2>My Bookings</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search by booking reference..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '4px'
                    }}
                />
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '4px'
                    }}
                >
                    <option value="ALL">All Status</option>
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            {currentBookings.map((b) => (
                <div key={b.id} style={{ 
                    border: "1px solid #ddd", 
                    padding: 15, 
                    marginBottom: 12,
                    borderRadius: '8px',
                    backgroundColor: b.status === 'CONFIRMED' ? '#f8fff8' : 
                                   b.status === 'CANCELLED' ? '#fff8f8' : 'white'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div><b>Booking: {b.bookingRef || b.id}</b></div>
                            <div style={{ marginTop: '5px' }}>Status: 
                                <span style={{
                                    marginLeft: '8px',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    backgroundColor: b.status === 'CONFIRMED' ? '#d4edda' :
                                                   b.status === 'PENDING' ? '#fff3cd' : '#f8d7da',
                                    color: b.status === 'CONFIRMED' ? '#155724' :
                                           b.status === 'PENDING' ? '#856404' : '#721c24'
                                }}>
                                    {b.status}
                                </span>
                            </div>
                            <div style={{ marginTop: '5px' }}>Total: <b>${b.totalAmount}</b></div>
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                            {b.status === "PENDING" && (
                                <>
                                    <button 
                                        disabled={busyId === b.id} 
                                        onClick={() => pay(b.id)}
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: '#28a745',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: busyId === b.id ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        {busyId === b.id ? "Paying..." : "Pay Now"}
                                    </button>

                                    <button 
                                        disabled={busyId === b.id} 
                                        onClick={() => cancel(b.id)}
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: '#dc3545',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: busyId === b.id ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        {busyId === b.id ? "Cancelling..." : "Cancel"}
                                    </button>
                                </>
                            )}

                            {b.status === "CONFIRMED" && (
                                <span style={{ color: "green", fontWeight: 'bold' }}>Confirmed ✅</span>
                            )}

                            {b.status === "CANCELLED" && (
                                <span style={{ color: "#999" }}>Cancelled ❌</span>
                            )}
                        </div>
                    </div>
                </div>
            ))}

            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                    <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        style={{ padding: '8px 16px', border: '1px solid #ccc', borderRadius: '4px' }}
                    >
                        Previous
                    </button>
                    <span style={{ padding: '8px 16px' }}>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        style={{ padding: '8px 16px', border: '1px solid #ccc', borderRadius: '4px' }}
                    >
                        Next
                    </button>
                </div>
            )}

            {filteredItems.length === 0 && (
                <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                    {searchTerm || statusFilter !== 'ALL' ? 'No bookings found matching your criteria.' : 'No bookings yet. Start by searching for flights!'}
                </p>
            )}
        </div>
    );
};

export default MyBookings;
