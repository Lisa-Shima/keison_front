import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import ManageBookings from './components/ManageBookings';
import { adminGetBookings } from '../../api/adminBookings.api';

const StaffBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showManageBookings, setShowManageBookings] = useState(false);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchBookings();
    }, []);

    useEffect(() => {
        const filtered = bookings.filter(booking =>
            booking.bookingRef?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.passengerName?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredBookings(filtered);
        setCurrentPage(1);
    }, [searchTerm, bookings]);

    const fetchBookings = async () => {
        try {
            const response = await adminGetBookings();
            setBookings(response.data || []);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Manage Bookings</h1>
                    
                    <div style={{ marginBottom: '20px' }}>
                        <Button variant="primary" onClick={() => setShowManageBookings(!showManageBookings)}>
                            {showManageBookings ? 'Hide' : 'Show'} Booking Management Tools
                        </Button>
                    </div>

                    {showManageBookings && (
                        <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                            <ManageBookings onUpdate={fetchBookings} />
                        </div>
                    )}

                    <div style={{ marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search bookings by reference, status, or passenger name..."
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
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Booking Ref</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Passenger</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Total Amount</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Created</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentBookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {booking.bookingRef || booking.id}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {booking.passengerName || 'N/A'}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <span style={{ 
                                                padding: '4px 8px', 
                                                borderRadius: '4px',
                                                backgroundColor: booking.status === 'CONFIRMED' ? '#d4edda' : 
                                                               booking.status === 'PENDING' ? '#fff3cd' : '#f8d7da',
                                                color: booking.status === 'CONFIRMED' ? '#155724' : 
                                                       booking.status === 'PENDING' ? '#856404' : '#721c24'
                                            }}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            ${booking.totalAmount}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {new Date(booking.createdAt || booking.bookingDate).toLocaleDateString()}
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

                    {filteredBookings.length === 0 && (
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>
                            {searchTerm ? 'No bookings found matching your search.' : 'No bookings available.'}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default StaffBookings;