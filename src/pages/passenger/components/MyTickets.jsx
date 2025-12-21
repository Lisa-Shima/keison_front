import { useEffect, useState } from "react";
import { myTickets } from "../../../api/tickets.api";
import { useAuth } from "../../../auth/AuthContext";

const MyTickets = () => {
    const { user } = useAuth();
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        if (user?.passengerId) {
            myTickets(user.passengerId)
                .then(data => {
                    setItems(data.data || data);
                    setFilteredItems(data.data || data);
                })
                .catch((err) => setError(err?.response?.data?.message || "Failed to load tickets"));
        }
    }, [user]);

    useEffect(() => {
        let filtered = items.filter(ticket =>
            ticket.ticketNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.flightNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.seatNumber?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (statusFilter !== "ALL") {
            filtered = filtered.filter(ticket => ticket.status === statusFilter);
        }

        setFilteredItems(filtered);
        setCurrentPage(1);
    }, [searchTerm, statusFilter, items]);

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentTickets = filteredItems.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div>
            <h2>My Tickets</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search by ticket number, flight, or seat..."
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
                    <option value="ACTIVE">Active</option>
                    <option value="USED">Used</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            {currentTickets.map((t) => (
                <div key={t.id} style={{ 
                    border: "1px solid #ddd", 
                    padding: 20, 
                    marginBottom: 15,
                    borderRadius: '8px',
                    backgroundColor: t.status === 'ACTIVE' ? '#f8fff8' : 
                                   t.status === 'CANCELLED' ? '#fff8f8' : 'white',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
                                Ticket: {t.ticketNumber}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '14px' }}>
                                <div><strong>Flight:</strong> {t.flightNo}</div>
                                <div><strong>Route:</strong> {t.origin} → {t.destination}</div>
                                <div><strong>Seat:</strong> {t.seatNumber} ({t.travelClass})</div>
                                <div><strong>Price:</strong> ${t.price}</div>
                                <div><strong>Issued:</strong> {new Date(t.issuedAt).toLocaleDateString()}</div>
                                <div><strong>Departure:</strong> {t.departureTime ? new Date(t.departureTime).toLocaleString() : 'N/A'}</div>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '12px',
                                fontWeight: 'bold',
                                backgroundColor: t.status === 'ACTIVE' ? '#d4edda' :
                                               t.status === 'USED' ? '#d1ecf1' : '#f8d7da',
                                color: t.status === 'ACTIVE' ? '#155724' :
                                       t.status === 'USED' ? '#0c5460' : '#721c24'
                            }}>
                                {t.status}
                            </span>
                            {t.status === 'ACTIVE' && (
                                <div style={{ marginTop: '10px' }}>
                                    <button style={{
                                        padding: '6px 12px',
                                        backgroundColor: '#007bff',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '12px'
                                    }}>
                                        Download PDF
                                    </button>
                                </div>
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
                <div style={{ 
                    textAlign: 'center', 
                    padding: '60px 20px', 
                    color: '#666',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px',
                    border: '2px dashed #dee2e6'
                }}>
                    {searchTerm || statusFilter !== 'ALL' ? 
                        'No tickets found matching your criteria.' : 
                        'No tickets yet. Complete a booking and payment to see your tickets here!'}
                </div>
            )}
        </div>
    );
};

export default MyTickets;
