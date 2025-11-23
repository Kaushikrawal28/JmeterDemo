import React, { useState, useEffect } from 'react';
import { ShieldCheck, Clock, CheckCircle, Search } from 'lucide-react';
import api from '../api';

const Security = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEntries = async () => {
        try {
            // Dummy data for UI visualization
            const dummyData = [
                { id: 101, plant: 'Plant A', driver_id: 'DRV-001', vehicle_id: 'KA-01-AB-1234', in_time: new Date().toISOString(), status: 'IN_PREMISES' },
                { id: 102, plant: 'Plant B', driver_id: 'DRV-005', vehicle_id: 'TN-22-XY-9876', in_time: new Date(Date.now() - 3600000).toISOString(), status: 'CLEARED' },
                { id: 103, plant: 'Warehouse 1', driver_id: 'DRV-012', vehicle_id: 'MH-12-ZZ-5555', in_time: new Date(Date.now() - 7200000).toISOString(), status: 'IN_PREMISES' },
            ];
            setEntries(dummyData);
            // const response = await api.get('/entries/');
            // setEntries(response.data);
        } catch (error) {
            console.error('Error fetching entries:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntries();
        const interval = setInterval(fetchEntries, 5000);
        return () => clearInterval(interval);
    }, []);

    const handlePunchIn = async (id) => {
        try {
            await api.put(`/security/${id}`);
            fetchEntries();
        } catch (error) {
            alert('Error updating status');
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-dhl-red italic">Security Check Dashboard</h2>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search Entry ID..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-dhl-red focus:ring-1 focus:ring-dhl-red w-64"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                </div>
            </div>

            <div className="bg-surface rounded-xl border border-gray-200 overflow-hidden shadow-card">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">ID</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">Plant</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">Driver ID</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">Vehicle ID</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">In Time</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                                <th className="p-5 font-bold text-gray-600 text-sm uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {entries.map((entry) => (
                                <tr key={entry.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="p-5 font-mono text-sm font-bold text-dhl-red">#{entry.id}</td>
                                    <td className="p-5 font-medium text-gray-800">{entry.plant}</td>
                                    <td className="p-5 text-gray-700">{entry.driver_id}</td>
                                    <td className="p-5 text-gray-700">{entry.vehicle_id}</td>
                                    <td className="p-5 text-sm text-gray-500">
                                        {new Date(entry.in_time).toLocaleString()}
                                    </td>
                                    <td className="p-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${entry.status === 'CLEARED'
                                                ? 'bg-green-100 text-green-700 border border-green-200'
                                                : 'bg-dhl-yellow/20 text-yellow-700 border border-yellow-200'
                                            }`}>
                                            {entry.status === 'CLEARED' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                            {entry.status}
                                        </span>
                                    </td>
                                    <td className="p-5">
                                        {entry.status !== 'CLEARED' && (
                                            <button
                                                onClick={() => handlePunchIn(entry.id)}
                                                className="bg-dhl-red hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-bold transition-all shadow-sm hover:shadow-md flex items-center gap-2"
                                            >
                                                <ShieldCheck size={16} />
                                                Punch In
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {entries.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="7" className="p-12 text-center text-gray-500 bg-gray-50/50">
                                        <div className="flex flex-col items-center gap-2">
                                            <ShieldCheck size={48} className="text-gray-300" />
                                            <p>No active entries found.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Security;
