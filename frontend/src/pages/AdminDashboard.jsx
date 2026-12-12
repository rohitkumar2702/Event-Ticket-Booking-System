import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Loader from '../components/Loader';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        eventCode: '',
        name: '',
        venue: '',
        category: 'Music',
        dateTime: '',
        ticketPrice: '',
        totalSeats: ''
    });

    useEffect(() => {
        if (user?.role !== 'ADMIN') {
            window.location.href = '/';
            return;
        }
        fetchEvents();
    }, [user]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const response = await api.get('/events');
            setEvents(response.data.data);
        } catch (err) {
            setError('Failed to load events. Check if backend is running.');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {

            let formattedDateTime = formData.dateTime;
            if (formattedDateTime && formattedDateTime.length === 16) {
                formattedDateTime = formattedDateTime + ":00"; // Add seconds if missing
            }

            const payload = {
                ...formData,
                dateTime: formattedDateTime,
                ticketPrice: parseFloat(formData.ticketPrice),
                totalSeats: parseInt(formData.totalSeats)
            };

            await api.post('/events', payload);

            setSuccess('Event created successfully!');
            setFormData({
                eventCode: '',
                name: '',
                venue: '',
                category: 'Music',
                dateTime: '',
                ticketPrice: '',
                totalSeats: ''
            });
            fetchEvents();

        } catch (err) {
            setSuccess('');
            const errorMsg = err.response?.data?.message || 'Failed to create event. Check all fields.';
            if (errorMsg.includes('duplicate key') || errorMsg.includes('already exists')) {
                setError('Event Code already exists. Please use a unique code.');
            } else {
                setError(errorMsg);
            }
        }
    };

    const handleDeleteEvent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;

        setError('');
        setSuccess('');

        try {
            await api.delete(`/events/${id}`);
            setSuccess('Event deleted successfully!');
            fetchEvents();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete event.');
        }
    };

    if (loading) return <Loader />;
    if (user?.role !== 'ADMIN') return null;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-md mb-4 border border-red-200">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="bg-green-50 text-green-600 p-4 rounded-md mb-4 border border-green-200">
                        {success}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Create Event Form */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Event</h2>
                        <form onSubmit={handleCreateEvent} className="space-y-4">
                            <input type="text" name="eventCode" placeholder="Event Code (e.g. EVT101)" required value={formData.eventCode} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />

                            <input type="text" name="name" placeholder="Event Name" required value={formData.name} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />

                            <input type="text" name="venue" placeholder="Venue" required value={formData.venue} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />

                            <select name="category" value={formData.category} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none">
                                <option value="Music">Music</option>
                                <option value="Comedy">Comedy</option>
                                <option value="Tech">Tech</option>
                                <option value="Sports">Sports</option>
                            </select>

                            <div>
                                <label className="text-xs text-gray-500 mb-1 block">Date & Time</label>
                                <input type="datetime-local" name="dateTime" required value={formData.dateTime} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />
                            </div>

                            <input type="number" name="ticketPrice" placeholder="Ticket Price (₹)" required value={formData.ticketPrice} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />

                            <input type="number" name="totalSeats" placeholder="Total Seats" required value={formData.totalSeats} onChange={handleInputChange} className="w-full border p-2 rounded-md focus:border-[#f84464] outline-none" />

                            <button type="submit" className="w-full bg-[#f84464] text-white py-2 rounded-md font-medium hover:bg-[#e03a57] transition-colors">
                                Create Event
                            </button>
                        </form>
                    </div>

                    {/* Manage Events List */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Manage Events</h2>

                        {events.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg">
                                No events found. Create your first event using the form.
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b text-gray-500 text-sm">
                                            <th className="pb-3 pl-2">Event</th>
                                            <th className="pb-3">Seats</th>
                                            <th className="pb-3">Price</th>
                                            <th className="pb-3 text-right pr-2">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {events.map(event => (
                                            <tr key={event.id} className="border-b last:border-0 text-sm hover:bg-gray-50 transition-colors">
                                                <td className="py-3 pl-2">
                                                    <p className="font-semibold text-gray-800">{event.name}</p>
                                                    <p className="text-gray-500 text-xs">{event.venue}</p>
                                                </td>
                                                <td className="py-3 text-gray-600">{event.availableSeats} / {event.totalSeats}</td>
                                                <td className="py-3 text-gray-600">₹{event.ticketPrice}</td>
                                                <td className="py-3 text-right pr-2">
                                                    <button onClick={() => handleDeleteEvent(event.id)} className="text-red-500 hover:text-red-700 text-sm font-medium border border-red-200 px-3 py-1 rounded hover:bg-red-50 transition-colors">
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;