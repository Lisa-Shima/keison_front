import React, { useState, useEffect } from 'react';
import { searchFlights } from '../api/flights.api';
import { myBookings } from '../api/bookings.api';
import { adminGetUsers } from '../api/adminUsers.api';
import { useAuth } from '../auth/AuthContext';

const GlobalSearch = ({ onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({
        flights: [],
        bookings: [],
        users: []
    });
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('all');
    const { user } = useAuth();

    useEffect(() => {
        if (query.length >= 2) {
            performSearch();
        } else {
            setResults({ flights: [], bookings: [], users: [] });
        }
    }, [query]);

    const performSearch = async () => {
        setLoading(true);
        const searchResults = { flights: [], bookings: [], users: [] };

        try {
            // Search flights
            if (query.length >= 3) {
                try {
                    const flightResults = await searchFlights({ 
                        origin: query.toUpperCase(), 
                        dest: '' 
                    });
                    searchResults.flights = flightResults.filter(f => 
                        f.flightNo?.toLowerCase().includes(query.toLowerCase()) ||
                        f.airline?.toLowerCase().includes(query.toLowerCase()) ||
                        f.originAirportCode?.toLowerCase().includes(query.toLowerCase()) ||
                        f.destAirportCode?.toLowerCase().includes(query.toLowerCase())
                    );
                } catch (error) {
                    console.log('Flight search error:', error);
                }
            }

            // Search bookings
            if (user?.role === 'PASSENGER') {
                try {
                    const bookingResults = await myBookings();
                    searchResults.bookings = bookingResults.filter(b =>
                        (b.bookingRef || b.id.toString()).toLowerCase().includes(query.toLowerCase()) ||
                        b.status?.toLowerCase().includes(query.toLowerCase())
                    );
                } catch (error) {
                    console.log('Booking search error:', error);
                }
            }

            // Search users (admin only)
            if (user?.role === 'ADMIN') {
                try {
                    const userResults = await adminGetUsers();
                    searchResults.users = userResults.data.filter(u =>
                        u.email?.toLowerCase().includes(query.toLowerCase()) ||
                        u.firstName?.toLowerCase().includes(query.toLowerCase()) ||
                        u.lastName?.toLowerCase().includes(query.toLowerCase()) ||
                        u.role?.toLowerCase().includes(query.toLowerCase())
                    );
                } catch (error) {
                    console.log('User search error:', error);
                }
            }

            setResults(searchResults);
        } catch (error) {
            console.error('Global search error:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTotalResults = () => {
        return results.flights.length + results.bookings.length + results.users.length;
    };

    const renderFlightResult = (flight) => (
        <div key={flight.id} style={{
            padding: '12px',
            border: '1px solid #e0e0e0',
            borderRadius: '6px',
            marginBottom: '8px',
            cursor: 'pointer',
            backgroundColor: '#f8f9fa'
        }}>
            <div style={{ fontWeight: 'bold', color: '#1976d2' }}>
                {flight.flightNo} - {flight.airline}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
                {flight.originAirportCode} → {flight.destAirportCode}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>
                {new Date(flight.departureTime).toLocaleString()}
            </div>
        </div>
    );

    const renderBookingResult = (booking) => (
        <div key={booking.id} style={{
            padding: '12px',
            border: '1px solid #e0e0e0',
            borderRadius: '6px',
            marginBottom: '8px',
            cursor: 'pointer',
            backgroundColor: '#f8f9fa'
        }}>
            <div style={{ fontWeight: 'bold', color: '#28a745' }}>
                Booking: {booking.bookingRef || booking.id}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
                Status: {booking.status} | Amount: ${booking.totalAmount}
            </div>
        </div>
    );

    const renderUserResult = (userResult) => (
        <div key={userResult.id} style={{
            padding: '12px',
            border: '1px solid #e0e0e0',
            borderRadius: '6px',
            marginBottom: '8px',
            cursor: 'pointer',
            backgroundColor: '#f8f9fa'
        }}>
            <div style={{ fontWeight: 'bold', color: '#dc3545' }}>
                {userResult.firstName} {userResult.lastName}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
                {userResult.email} | Role: {userResult.role}
            </div>
        </div>
    );

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '100px'
        }}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '24px',
                width: '90%',
                maxWidth: '600px',
                maxHeight: '70vh',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ margin: 0, color: '#333' }}>Global Search</h2>
                    <button 
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '24px',
                            cursor: 'pointer',
                            color: '#666'
                        }}
                    >
                        ×
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Search flights, bookings, users..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        border: '2px solid #e0e0e0',
                        borderRadius: '8px',
                        fontSize: '16px',
                        marginBottom: '20px',
                        outline: 'none'
                    }}
                    autoFocus
                />

                {loading && (
                    <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                        Searching...
                    </div>
                )}

                {!loading && query.length >= 2 && (
                    <>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                            <button
                                onClick={() => setActiveTab('all')}
                                style={{
                                    padding: '8px 16px',
                                    border: '1px solid #ccc',
                                    borderRadius: '4px',
                                    backgroundColor: activeTab === 'all' ? '#1976d2' : 'white',
                                    color: activeTab === 'all' ? 'white' : '#333',
                                    cursor: 'pointer'
                                }}
                            >
                                All ({getTotalResults()})
                            </button>
                            {results.flights.length > 0 && (
                                <button
                                    onClick={() => setActiveTab('flights')}
                                    style={{
                                        padding: '8px 16px',
                                        border: '1px solid #ccc',
                                        borderRadius: '4px',
                                        backgroundColor: activeTab === 'flights' ? '#1976d2' : 'white',
                                        color: activeTab === 'flights' ? 'white' : '#333',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Flights ({results.flights.length})
                                </button>
                            )}
                            {results.bookings.length > 0 && (
                                <button
                                    onClick={() => setActiveTab('bookings')}
                                    style={{
                                        padding: '8px 16px',
                                        border: '1px solid #ccc',
                                        borderRadius: '4px',
                                        backgroundColor: activeTab === 'bookings' ? '#1976d2' : 'white',
                                        color: activeTab === 'bookings' ? 'white' : '#333',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Bookings ({results.bookings.length})
                                </button>
                            )}
                            {results.users.length > 0 && user?.role === 'ADMIN' && (
                                <button
                                    onClick={() => setActiveTab('users')}
                                    style={{
                                        padding: '8px 16px',
                                        border: '1px solid #ccc',
                                        borderRadius: '4px',
                                        backgroundColor: activeTab === 'users' ? '#1976d2' : 'white',
                                        color: activeTab === 'users' ? 'white' : '#333',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Users ({results.users.length})
                                </button>
                            )}
                        </div>

                        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            {(activeTab === 'all' || activeTab === 'flights') && results.flights.length > 0 && (
                                <div>
                                    <h4 style={{ color: '#1976d2', marginBottom: '10px' }}>Flights</h4>
                                    {results.flights.slice(0, activeTab === 'flights' ? 20 : 3).map(renderFlightResult)}
                                </div>
                            )}

                            {(activeTab === 'all' || activeTab === 'bookings') && results.bookings.length > 0 && (
                                <div>
                                    <h4 style={{ color: '#28a745', marginBottom: '10px' }}>Bookings</h4>
                                    {results.bookings.slice(0, activeTab === 'bookings' ? 20 : 3).map(renderBookingResult)}
                                </div>
                            )}

                            {(activeTab === 'all' || activeTab === 'users') && results.users.length > 0 && user?.role === 'ADMIN' && (
                                <div>
                                    <h4 style={{ color: '#dc3545', marginBottom: '10px' }}>Users</h4>
                                    {results.users.slice(0, activeTab === 'users' ? 20 : 3).map(renderUserResult)}
                                </div>
                            )}

                            {getTotalResults() === 0 && query.length >= 2 && (
                                <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                    No results found for "{query}"
                                </div>
                            )}
                        </div>
                    </>
                )}

                {query.length < 2 && (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        Type at least 2 characters to search
                    </div>
                )}
            </div>
        </div>
    );
};

export default GlobalSearch;