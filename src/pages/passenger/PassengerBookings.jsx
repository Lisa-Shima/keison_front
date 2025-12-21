import React from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import MyBookings from './components/MyBookings';

const PassengerBookings = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <MyBookings />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PassengerBookings;