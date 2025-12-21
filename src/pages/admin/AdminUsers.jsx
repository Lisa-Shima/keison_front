import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import TopBar from '../../components/TopBar';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import CreateStaff from './components/CreateStaff';
import { adminGetUsers } from '../../api/adminUsers.api';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showCreateStaff, setShowCreateStaff] = useState(false);
    const [roleFilter, setRoleFilter] = useState('ALL');
    const itemsPerPage = 10;

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        let filtered = users.filter(user =>
            user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.role?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (roleFilter !== 'ALL') {
            filtered = filtered.filter(user => user.role === roleFilter);
        }

        setFilteredUsers(filtered);
        setCurrentPage(1);
    }, [searchTerm, users, roleFilter]);

    const fetchUsers = async () => {
        try {
            const response = await adminGetUsers();
            setUsers(response.data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <TopBar />
            <div style={{ display: 'flex', flex: 1, marginTop: '60px' }}>
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <Sidebar />
                </div>
                <div style={{ flex: 1, padding: '20px', overflow: 'hidden' }}>
                    <h1>Manage Users</h1>
                    
                    <div style={{ marginBottom: '20px' }}>
                        <Button variant="primary" onClick={() => setShowCreateStaff(!showCreateStaff)}>
                            {showCreateStaff ? 'Hide' : 'Create Staff'}
                        </Button>
                    </div>

                    {showCreateStaff && (
                        <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
                            <CreateStaff onSuccess={fetchUsers} />
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search users by email, name, or role..."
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
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            style={{ 
                                padding: '10px', 
                                border: '1px solid #ccc', 
                                borderRadius: '4px' 
                            }}
                        >
                            <option value="ALL">All Roles</option>
                            <option value="ADMIN">Admin</option>
                            <option value="STAFF">Staff</option>
                            <option value="PASSENGER">Passenger</option>
                        </select>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ccc' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f5f5f5' }}>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Name</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Email</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Role</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Status</th>
                                    <th style={{ padding: '10px', border: '1px solid #ccc' }}>Created</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {user.firstName} {user.lastName}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>{user.email}</td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            <span style={{ 
                                                padding: '4px 8px', 
                                                borderRadius: '4px',
                                                backgroundColor: user.role === 'ADMIN' ? '#d1ecf1' : 
                                                               user.role === 'STAFF' ? '#d4edda' : '#fff3cd',
                                                color: user.role === 'ADMIN' ? '#0c5460' : 
                                                       user.role === 'STAFF' ? '#155724' : '#856404'
                                            }}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </td>
                                        <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                                            {new Date(user.createdAt).toLocaleDateString()}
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

                    {filteredUsers.length === 0 && (
                        <p style={{ textAlign: 'center', marginTop: '20px' }}>
                            {searchTerm || roleFilter !== 'ALL' ? 'No users found matching your criteria.' : 'No users available.'}
                        </p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminUsers;