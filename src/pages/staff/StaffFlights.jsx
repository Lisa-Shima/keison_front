import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import CreateFlight from './components/CreateFlight';
import GenerateSeats from './components/GenerateSeats';
import { adminGetFlights } from '../../api/adminFlights.api';

const StaffFlights = () => {
    const [flights, setFlights] = useState([]);
    const [filteredFlights, setFilteredFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showCreateFlight, setShowCreateFlight] = useState(false);
    const [showGenerateSeats, setShowGenerateSeats] = useState(false);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchFlights();
    }, []);

    useEffect(() => {
        const filtered = flights.filter(flight =>
            flight.flightNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.airline?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.originAirportCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            flight.destAirportCode?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredFlights(filtered);
        setCurrentPage(1);
    }, [searchTerm, flights]);

    const fetchFlights = async () => {
        try {
            const flightsData = await adminGetFlights();
            console.log('Flights data:', flightsData); // Debug log
            setFlights(Array.isArray(flightsData) ? flightsData : []);
            setFilteredFlights(Array.isArray(flightsData) ? flightsData : []);
        } catch (error) {
            console.error('Error fetching flights:', error);
            setFlights([]);
            setFilteredFlights([]);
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
                    <h1>Manage Flights</h1>
                    
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <Button variant="primary" onClick={() => setShowCreateFlight(!showCreateFlight)}>
                            {showCreateFlight ? 'Hide' : 'Create Flight'}
                        </Button>
                        <Button variant="secondary" onClick={() => setShowGenerateSeats(!showGenerateSeats)}>
                            {showGenerateSeats ? 'Hide' : 'Generate Seats'}
                        </Button>
                    </div>

                    {showCreateFlight && (
                        <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                            <CreateFlight onSuccess={fetchFlights} />
                        </div>
                    )}

                    {showGenerateSeats && (
                        <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                            <GenerateSeats />
                        </div>
                    )}

                    <div style={{ marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search flights by flight number, airline, or airport codes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ 
                                width: '100%', 
                                padding: '10px', 
                                border: '1px solid #ccc', 
                                borderRadius: '4px' 
                            }}
                        />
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
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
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
                                            {new Date(flight.arrivalTime).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <span style={{
                                                padding: '4px 8px',
                                                borderRadius: '4px',
                                                backgroundColor: (flight.status || 'ACTIVE') === 'ACTIVE' ? '#d4edda' : '#f8d7da',
                                                color: (flight.status || 'ACTIVE') === 'ACTIVE' ? '#155724' : '#721c24'
                                            }}>
                                                {flight.status || 'ACTIVE'}
                                            </span>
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

                    {filteredFlights.length === 0 && (
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>
                            {searchTerm ? 'No flights found matching your search.' : 'No flights available.'}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default StaffFlights;