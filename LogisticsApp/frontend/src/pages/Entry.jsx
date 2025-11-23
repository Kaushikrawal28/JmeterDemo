import React, { useState, useEffect } from 'react';
import { ClipboardList, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import api from '../api';

const Entry = () => {
    const [formData, setFormData] = useState({
        plant: 'Plant A',
        driver_id: '',
        vehicle_id: '',
        material_details: ''
    });
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', text: 'Validating...' });
        try {
            await api.post('/entries/', formData);
            setStatus({ type: 'success', text: 'Entry Allowed! Gate Pass Generated.' });
            setFormData({ ...formData, material_details: '' });
        } catch (error) {
            setStatus({ type: 'error', text: error.response?.data?.detail || 'Entry Denied!' });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div>
            <h2 className="text-3xl font-black text-dhl-red italic mb-8">Gate Entry Processing</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-surface p-8 rounded-xl border border-gray-200 shadow-card">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                        <div className="bg-dhl-yellow p-2 rounded-lg text-dhl-red">
                            <ClipboardList size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">New Entry Details</h3>
                            <p className="text-sm text-gray-500">Fill in the shipment and transport details</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Plant Location</label>
                            <select
                                name="plant"
                                value={formData.plant}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                            >
                                <option>Plant A</option>
                                <option>Plant B</option>
                                <option>Warehouse 1</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Driver ID</label>
                                <input
                                    type="number"
                                    name="driver_id"
                                    value={formData.driver_id}
                                    onChange={handleChange}
                                    placeholder="Enter ID"
                                    className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle ID</label>
                                <input
                                    type="number"
                                    name="vehicle_id"
                                    value={formData.vehicle_id}
                                    onChange={handleChange}
                                    placeholder="Enter ID"
                                    className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Material Details</label>
                            <textarea
                                name="material_details"
                                value={formData.material_details}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Description of goods..."
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red transition-all"
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-dhl-red hover:bg-red-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-red-200 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-lg"
                        >
                            Generate Gate Pass <ArrowRight size={20} />
                        </button>
                    </form>
                </div>

                {/* Status Display */}
                <div className="flex flex-col gap-6">
                    <div className="bg-gradient-to-br from-dhl-red to-red-700 rounded-xl p-6 text-white shadow-lg">
                        <h4 className="font-bold text-lg mb-2 opacity-90">Quick Stats</h4>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-3xl font-black">128</p>
                                <p className="text-sm opacity-75">Entries Today</p>
                            </div>
                            <div className="bg-white/20 p-2 rounded-lg">
                                <ClipboardList size={24} />
                            </div>
                        </div>
                    </div>

                    {status && (
                        <div className={`p-6 rounded-xl border-2 shadow-sm transition-all duration-300 ${status.type === 'success'
                                ? 'bg-green-50 border-green-200 text-green-800'
                                : status.type === 'error'
                                    ? 'bg-red-50 border-red-200 text-red-800'
                                    : 'bg-blue-50 border-blue-200 text-blue-800'
                            }`}>
                            <div className="flex flex-col items-center text-center gap-4">
                                <div className={`p-4 rounded-full ${status.type === 'success' ? 'bg-green-100' : status.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
                                    }`}>
                                    {status.type === 'success' ? (
                                        <CheckCircle size={40} className="text-green-600" />
                                    ) : status.type === 'error' ? (
                                        <AlertTriangle size={40} className="text-red-600" />
                                    ) : (
                                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-current text-blue-600"></div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-1">
                                        {status.type === 'success' ? 'Approved' : status.type === 'error' ? 'Entry Denied' : 'Processing'}
                                    </h3>
                                    <p className="text-sm opacity-80 font-medium">{status.text}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Entry;
