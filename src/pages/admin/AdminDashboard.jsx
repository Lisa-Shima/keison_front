import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import CreateStaff from "./components/CreateStaff";
import AuditLogs from "./components/AuditLogs";
import { adminGetBookings } from '../../api/adminBookings.api';
import { adminGetFlights } from '../../api/adminFlights.api';
import { adminGetUsers } from '../../api/adminUsers.api';

const AdminDashboard = () => {
    const [tab, setTab] = useState("staff");
    const [bookings, setBookings] = useState([]);
    const [flights, setFlights] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const bookingsRes = await adminGetBookings();
                setBookings(bookingsRes.data || []);
            } catch (error) {
                console.error('Error fetching bookings:', error);
                setBookings([]);
            }

            try {
                const flightsRes = await adminGetFlights();
                setFlights(flightsRes.data || []);
            } catch (error) {
                console.error('Error fetching flights:', error);
                setFlights([]);
            }

            try {
                const usersRes = await adminGetUsers();
                setUsers(usersRes.data || []);
            } catch (error) {
                console.error('Error fetching users:', error);
                setUsers([]);
            }

            setLoading(false);
        };
        fetchData();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Admin Dashboard</h1>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', flex: 1 }}>
                            <h3>Total Bookings</h3>
                            <p>{bookings.length}</p>
                        </div>
                        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', flex: 1 }}>
                            <h3>Total Flights</h3>
                            <p>{flights.length}</p>
                        </div>
                        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', flex: 1 }}>
                            <h3>Total Users</h3>
                            <p>{users.length}</p>
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                        <Button variant="primary" onClick={() => setTab("staff")}>Create Staff</Button>
                        <Button variant="secondary" onClick={() => setTab("audit")}>Audit Logs</Button>
                    </div>

                    {tab === "staff" && <CreateStaff />}
                    {tab === "audit" && <AuditLogs />}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminDashboard;
