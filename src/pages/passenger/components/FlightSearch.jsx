import { useState } from "react";
import { searchFlights } from "../../../api/flights.api";
import FlightSeats from "./FlightSeats";

const FlightSearch = () => {
    const [origin, setOrigin] = useState("");
    const [dest, setDest] = useState("");
    const [flights, setFlights] = useState([]);
    const [filteredFlights, setFilteredFlights] = useState([]);
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setSelectedFlight(null);

        try {
            const data = await searchFlights({
                origin: origin.trim().toUpperCase(),
                dest: dest.trim().toUpperCase(),
            });
            setFlights(data);
            setFilteredFlights(data);
            setCurrentPage(1);
        } catch (err) {
            setError(err?.response?.data?.message || "Failed to search flights");
        }
    };

    return (
        <div>
            <h2>Search Flights</h2>

            <form onSubmit={submit} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input
                    placeholder="Origin code (e.g. KGL)"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                />
                <input
                    placeholder="Destination code (e.g. NBO)"
                    value={dest}
                    onChange={(e) => setDest(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {flights.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                    <h3>Search Results ({filteredFlights.length} flights found)</h3>
                    
                    <input
                        type="text"
                        placeholder="Filter results by flight number, airline..."
                        value={searchTerm}
                        onChange={(e) => {
                            const term = e.target.value;
                            setSearchTerm(term);
                            const filtered = flights.filter(f =>
                                f.flightNo?.toLowerCase().includes(term.toLowerCase()) ||
                                f.airline?.toLowerCase().includes(term.toLowerCase())
                            );
                            setFilteredFlights(filtered);
                            setCurrentPage(1);
                        }}
                        style={{
                            width: '100%',
                            padding: '10px',
                            marginBottom: '15px',
                            border: '1px solid #ccc',
                            borderRadius: '4px'
                        }}
                    />
                    
                    {(() => {
                        const totalPages = Math.ceil(filteredFlights.length / itemsPerPage);
                        const startIndex = (currentPage - 1) * itemsPerPage;
                        const currentFlights = filteredFlights.slice(startIndex, startIndex + itemsPerPage);
                        
                        return (
                            <>
                                {currentFlights.map((f) => (
                                    <div
                                        key={f.id}
                                        style={{
                                            border: "1px solid #ddd",
                                            padding: 15,
                                            marginBottom: 8,
                                            cursor: "pointer",
                                            borderRadius: '8px',
                                            backgroundColor: selectedFlight?.id === f.id ? '#e3f2fd' : 'white'
                                        }}
                                        onClick={() => setSelectedFlight(f)}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <div><b>{f.flightNo}</b> — {f.airline}</div>
                                                <div style={{ color: '#666', marginTop: '5px' }}>
                                                    {f.originAirportCode} → {f.destAirportCode}
                                                </div>
                                                <div style={{ color: '#666', fontSize: '14px' }}>
                                                    Depart: {new Date(f.departureTime).toLocaleString()}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1976d2' }}>
                                                    ${f.price || 'N/A'}
                                                </div>
                                                <div style={{ fontSize: '12px', color: '#666' }}>per seat</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                
                                {totalPages > 1 && (
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px' }}>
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
                            </>
                        );
                    })()}
                </div>
            )}

            {selectedFlight && (
                <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #1976d2', borderRadius: '8px', backgroundColor: '#f8f9ff' }}>
                    <h3 style={{ color: '#1976d2', marginBottom: '15px' }}>Selected Flight: {selectedFlight.flightNo}</h3>
                    <FlightSeats flight={selectedFlight} />
                </div>
            )}
        </div>
    );
};

export default FlightSearch;
