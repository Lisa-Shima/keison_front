import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import { myBookings } from '../../api/bookings.api';
import { myTickets } from '../../api/tickets.api';
import { useAuth } from '../../auth/AuthContext';

const PassengerDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const bookingsRes = await myBookings();
                setBookings(bookingsRes.data || []);
            } catch (error) {
                console.error('Error fetching bookings:', error);
                setBookings([]);
            }

            if (user?.passengerId) {
                try {
                    const ticketsRes = await myTickets(user.passengerId);
                    setTickets(ticketsRes.data || []);
                } catch (error) {
                    console.error('Error fetching tickets:', error);
                    setTickets([]);
                }
            }

            setLoading(false);
        };
        fetchData();
    }, [user]);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Passenger Dashboard</h1>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', flex: 1 }}>
                            <h3>Total Bookings</h3>
                            <p>{bookings.length}</p>
                        </div>
                        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', flex: 1 }}>
                            <h3>Total Tickets</h3>
                            <p>{tickets.length}</p>
                        </div>
                    </div>
                    <Button variant="primary" onClick={() => window.location.href = '/passenger/flights'}>Search Flights</Button>
                    <Button variant="secondary" onClick={() => window.location.href = '/passenger/bookings'}>My Bookings</Button>
                    <Button variant="outline" onClick={() => window.location.href = '/passenger/tickets'}>My Tickets</Button>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PassengerDashboard;
