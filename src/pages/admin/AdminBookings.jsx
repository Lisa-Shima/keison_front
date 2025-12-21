import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import { adminGetBookings } from '../../api/adminBookings.api';

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('ALL');
    const itemsPerPage = 10;

    useEffect(() => {
        fetchBookings();
    }, []);

    useEffect(() => {
        let filtered = bookings.filter(booking =>
            booking.bookingRef?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.passengerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.passengerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(booking => booking.status === statusFilter);
        }

        setFilteredBookings(filtered);
        setCurrentPage(1);
    }, [searchTerm, bookings, statusFilter]);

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

    const getTotalRevenue = () => {
        return bookings
            .filter(b => b.status === 'CONFIRMED')
            .reduce((sum, b) => sum + (parseFloat(b.totalAmount) || 0), 0)
            .toFixed(2);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Admin - Booking Management</h1>
                    
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search bookings by reference, passenger name, or email..."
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

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f5f5f5' }}>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Booking Ref</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Passenger</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Email</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Flight</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Amount</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Date</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Actions</th>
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
                                            {booking.passengerEmail || 'N/A'}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {booking.flightNo || 'N/A'}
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
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <div style={{ display: 'flex', gap: '5px' }}>
                                                <Button variant="secondary" size="small">View</Button>
                                                {booking.status === 'PENDING' && (
                                                    <Button variant="primary" size="small">Confirm</Button>
                                                )}
                                                {booking.status !== 'CANCELLED' && (
                                                    <Button variant="danger" size="small">Cancel</Button>
                                                )}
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
                        <h3>Booking Statistics</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                            <div>
                                <strong>Total Bookings:</strong> {bookings.length}
                            </div>
                            <div>
                                <strong>Confirmed:</strong> {bookings.filter(b => b.status === 'CONFIRMED').length}
                            </div>
                            <div>
                                <strong>Pending:</strong> {bookings.filter(b => b.status === 'PENDING').length}
                            </div>
                            <div>
                                <strong>Cancelled:</strong> {bookings.filter(b => b.status === 'CANCELLED').length}
                            </div>
                            <div>
                                <strong>Total Revenue:</strong> ${getTotalRevenue()}
                            </div>
                        </div>
                    </div>

                    {filteredBookings.length === 0 && (
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>
                            {searchTerm || statusFilter !== 'ALL' ? 'No bookings found matching your criteria.' : 'No bookings available.'}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminBookings;