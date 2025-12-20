import React, { useState, useEffect } from 'react';
import { registerPassenger } from '../api/auth.api';
import { getProvinces, getDistricts, getSectors, getCells, getVillages } from '../api/locations.api';

const Register = () => {
    const [role, setRole] = useState('PASSENGER');
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        phoneNumber: '',
        passportNo: '',
        nationality: '',
        dateOfBirth: '',
        gender: '',
        provinceId: '',
        districtId: '',
        sectorId: '',
        cellId: '',
        villageId: '',
        department: '',
        position: ''
    });
    const [locations, setLocations] = useState({
        provinces: [],
        districts: [],
        sectors: [],
        cells: [],
        villages: []
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchProvinces = async () => {
            try {
                const provinces = await getProvinces();
                setLocations(prev => ({ ...prev, provinces }));
            } catch (err) {
                console.error('Failed to fetch provinces', err);
            }
        };
        fetchProvinces();
    }, []);

    const handleChange = async (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'provinceId') {
            try {
                const districts = await getDistricts(value);
                setLocations(prev => ({ ...prev, districts, sectors: [], cells: [], villages: [] }));
                setFormData(prev => ({ ...prev, districtId: '', sectorId: '', cellId: '', villageId: '' }));
            } catch (err) {
                console.error('Failed to fetch districts', err);
            }
        } else if (name === 'districtId') {
            try {
                const sectors = await getSectors(value);
                setLocations(prev => ({ ...prev, sectors, cells: [], villages: [] }));
                setFormData(prev => ({ ...prev, sectorId: '', cellId: '', villageId: '' }));
            } catch (err) {
                console.error('Failed to fetch sectors', err);
            }
        } else if (name === 'sectorId') {
            try {
                const cells = await getCells(value);
                setLocations(prev => ({ ...prev, cells, villages: [] }));
                setFormData(prev => ({ ...prev, cellId: '', villageId: '' }));
            } catch (err) {
                console.error('Failed to fetch cells', err);
            }
        } else if (name === 'cellId') {
            try {
                const villages = await getVillages(value);
                setLocations(prev => ({ ...prev, villages }));
                setFormData(prev => ({ ...prev, villageId: '' }));
            } catch (err) {
                console.error('Failed to fetch villages', err);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (role === 'PASSENGER') {
            try {
                const data = {
                    email: formData.email,
                    password: formData.password,
                    fullName: formData.fullName,
                    phoneNumber: formData.phoneNumber,
                    passportNo: formData.passportNo,
                    nationality: formData.nationality,
                    dateOfBirth: formData.dateOfBirth,
                    gender: formData.gender,
                    provinceId: formData.provinceId,
                    districtId: formData.districtId,
                    sectorId: formData.sectorId,
                    cellId: formData.cellId,
                    villageId: formData.villageId
                };
                await registerPassenger(data);
                setSuccess('Registration successful! Please login.');
            } catch (err) {
                setError('Registration failed. Please try again.');
            }
        } else {
            setError('Registration for staff/admin is not available. Please contact an administrator.');
        }
    };

    return (
        <div className="register-container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Role:</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="PASSENGER">Passenger</option>
                        <option value="STAFF">Staff</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                </div>

                {role === 'PASSENGER' && (
                    <>
                        <div>
                            <label>Email:</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Password:</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: 10,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label>Full Name:</label>
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Phone Number:</label>
                            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
                        </div>
                        <div>
                            <label>Passport No:</label>
                            <input type="text" name="passportNo" value={formData.passportNo} onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Nationality:</label>
                            <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Date of Birth:</label>
                            <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Gender:</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} required>
                                <option value="">Select</option>
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                            </select>
                        </div>
                        <div>
                            <label>Province:</label>
                            <select name="provinceId" value={formData.provinceId} onChange={handleChange} required>
                                <option value="">Select Province</option>
                                {locations.provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label>District:</label>
                            <select name="districtId" value={formData.districtId} onChange={handleChange} required disabled={!formData.provinceId}>
                                <option value="">Select District</option>
                                {locations.districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label>Sector:</label>
                            <select name="sectorId" value={formData.sectorId} onChange={handleChange} required disabled={!formData.districtId}>
                                <option value="">Select Sector</option>
                                {locations.sectors.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label>Cell:</label>
                            <select name="cellId" value={formData.cellId} onChange={handleChange} required disabled={!formData.sectorId}>
                                <option value="">Select Cell</option>
                                {locations.cells.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label>Village:</label>
                            <select name="villageId" value={formData.villageId} onChange={handleChange} required disabled={!formData.cellId}>
                                <option value="">Select Village</option>
                                {locations.villages.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                            </select>
                        </div>
                    </>
                )}

                {(role === 'STAFF' || role === 'ADMIN') && (
                    <p>To register as {role.toLowerCase()}, please contact an administrator.</p>
                )}

                <button type="submit">Register</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {success && <p style={{ color: 'green' }}>{success}</p>}
        </div>
    );
};

export default Register;