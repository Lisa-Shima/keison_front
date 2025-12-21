import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import { adminGetFlights } from '../../api/adminFlights.api';

const AdminFlights = () => {
    const [flights, setFlights] = useState([]);
    const [filteredFlights, setFilteredFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('ALL');
    const itemsPerPage = 10;

    useEffect(() => {
        fetchFlights();
    }, []);

    useEffect(() => {
        let filtered = flights.filter(flight =>
            flight.flightNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.airline?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.originAirportCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.destAirportCode?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(flight => (flight.status || 'ACTIVE') === statusFilter);
        }

        setFilteredFlights(filtered);
        setCurrentPage(1);
    }, [searchTerm, flights, statusFilter]);

    const fetchFlights = async () => {
        try {
            const response = await adminGetFlights();
            setFlights(response.data || []);
        } catch (error) {
            console.error('Error fetching flights:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(filteredFlights.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentFlights = filteredFlights.slice(startIndex, startIndex + itemsPerPage);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Admin - Flight Management</h1>
                    
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search flights by flight number, airline, or airport codes..."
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
                            <option value="CANCELLED">Cancelled</option>
                            <option value="DELAYED">Delayed</option>
                        </select>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f5f5f5' }}>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Flight No</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Airline</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Route</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Departure</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Arrival</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Price</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentFlights.map((flight) => (
                                    <tr key={flight.id}>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>{flight.flightNo}</td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>{flight.airline}</td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {flight.originAirportCode} → {flight.destAirportCode}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {new Date(flight.departureTime).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {flight.arrivalTime ? new Date(flight.arrivalTime).toLocaleString() : 'N/A'}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            ${flight.price || 'N/A'}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <span style={{ 
                                                padding: '4px 8px', 
                                                borderRadius: '4px',
                                                backgroundColor: (flight.status || 'ACTIVE') === 'ACTIVE' ? '#d4edda' : 
                                                               (flight.status || 'ACTIVE') === 'CANCELLED' ? '#f8d7da' : '#fff3cd',
                                                color: (flight.status || 'ACTIVE') === 'ACTIVE' ? '#155724' : 
                                                       (flight.status || 'ACTIVE') === 'CANCELLED' ? '#721c24' : '#856404'
                                            }}>
                                                {flight.status || 'ACTIVE'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <div style={{ display: 'flex', gap: '5px' }}>
                                                <Button variant="secondary" size="small">Edit</Button>
                                                <Button variant="danger" size="small">Cancel</Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                            <Button 
                                variant="secondary" 
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </Button>
                            <span style={{ padding: '10px' }}>
                                Page {currentPage} of {totalPages}
                            </span>
                            <Button 
                                variant="secondary" 
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </Button>
                        </div>
                    )}

                    <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                        <h3>Flight Statistics</h3>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div>Total Flights: {flights.length}</div>
                            <div>Active: {flights.filter(f => (f.status || 'ACTIVE') === 'ACTIVE').length}</div>
                            <div>Cancelled: {flights.filter(f => f.status === 'CANCELLED').length}</div>
                            <div>Delayed: {flights.filter(f => f.status === 'DELAYED').length}</div>
                        </div>
                    </div>

                    {filteredFlights.length === 0 && (
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>
                            {searchTerm || statusFilter !== 'ALL' ? 'No flights found matching your criteria.' : 'No flights available.'}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminFlights;