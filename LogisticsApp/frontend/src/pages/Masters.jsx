import React, { useState } from 'react';
import { UserPlus, Truck, AlertCircle, Save } from 'lucide-react';
import api from '../api';

const Masters = () => {
    const [activeTab, setActiveTab] = useState('drivers');
    const [formData, setFormData] = useState({});
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            const endpoint = activeTab === 'drivers' ? '/drivers/' : '/vehicles/';
            await api.post(endpoint, formData);
            setMessage({ type: 'success', text: 'Saved successfully!' });
            setFormData({});
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.detail || 'Error saving data' });
        }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-dhl-red italic">Master Data Management</h2>
                <div className="flex bg-white rounded-lg shadow-sm p-1 border border-gray-200">
                    <button
                        onClick={() => setActiveTab('drivers')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-md font-bold transition-all ${activeTab === 'drivers'
                                ? 'bg-dhl-red text-white shadow-sm'
                                : 'text-gray-500 hover:bg-gray-50'
                            }`}
                    >
                        <UserPlus size={18} /> Drivers
                    </button>
                    <button
                        onClick={() => setActiveTab('vehicles')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-md font-bold transition-all ${activeTab === 'vehicles'
                                ? 'bg-dhl-red text-white shadow-sm'
                                : 'text-gray-500 hover:bg-gray-50'
                            }`}
                    >
                        <Truck size={18} /> Vehicles
                    </button>
                </div>
            </div>

            <div className="bg-surface p-8 rounded-xl border border-gray-200 shadow-card">
                <div className="border-b border-gray-100 pb-6 mb-6">
                    <h3 className="text-xl font-bold text-gray-800">
                        {activeTab === 'drivers' ? 'Add New Driver' : 'Add New Vehicle'}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                        Enter the details below to register a new {activeTab === 'drivers' ? 'driver' : 'vehicle'} in the system.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                    {activeTab === 'drivers' ? (
                        <>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Driver Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        placeholder="e.g. John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">License Number</label>
                                    <input
                                        type="text"
                                        name="license_no"
                                        value={formData.license_no || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        placeholder="e.g. DL-1234567890"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-lg">
                                <input
                                    type="checkbox"
                                    name="is_blacklisted"
                                    checked={formData.is_blacklisted || false}
                                    onChange={handleChange}
                                    className="w-5 h-5 rounded border-gray-300 text-dhl-red focus:ring-dhl-red"
                                />
                                <label className="text-dhl-red font-bold">Blacklist this driver (Security Risk)</label>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Number</label>
                                    <input
                                        type="text"
                                        name="vehicle_no"
                                        value={formData.vehicle_no || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        placeholder="e.g. KA-01-AB-1234"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Type</label>
                                    <select
                                        name="type"
                                        value={formData.type || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        required
                                    >
                                        <option value="">Select Type</option>
                                        <option value="Truck">Truck</option>
                                        <option value="Van">Van</option>
                                        <option value="Tanker">Tanker</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Registration Number</label>
                                    <input
                                        type="text"
                                        name="registration_no"
                                        value={formData.registration_no || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        placeholder="e.g. REG-2025-001"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Fitness Expiry Date</label>
                                    <input
                                        type="date"
                                        name="fitness_expiry_date"
                                        value={formData.fitness_expiry_date || ''}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                        required
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {message && (
                        <div className={`p-4 rounded-lg flex items-center gap-3 border ${message.type === 'success'
                                ? 'bg-green-50 border-green-200 text-green-700'
                                : 'bg-red-50 border-red-200 text-red-700'
                            }`}>
                            <AlertCircle size={20} />
                            <span className="font-medium">{message.text}</span>
                        </div>
                    )}

                    <div className="pt-4">
                        <button
                            type="submit"
                            className="bg-dhl-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-red-200 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                        >
                            <Save size={20} />
                            Save Details
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Masters;
