import { useState, useEffect } from 'react';
import { bookingService } from '../services/api';
import Loader from '../components/Loader';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await bookingService.getMyBookings();
            setBookings(response.data.data);
        } catch (err) {
            setError('Failed to load bookings.');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await bookingService.cancelBooking(id);
            fetchBookings(); // Refresh list
        } catch (err) {
            alert(err.response?.data?.message || 'Cancellation failed.');
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

                {error && <div className="bg-red-50 text-red-600 p-4 rounded-md mb-6">{error}</div>}

                {bookings.length === 0 ? (
                    <div className="bg-white p-10 rounded-xl shadow-sm text-center text-gray-500">
                        You haven't booked any events yet.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{booking.eventName}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {booking.tickets} Tickets | Total: ₹{booking.totalPrice}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Booked on: {new Date(booking.bookingTime).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {booking.status}
                                    </span>
                                    {booking.status === 'CONFIRMED' && (
                                        <button
                                            onClick={() => handleCancel(booking.id)}
                                            className="block mt-3 text-sm text-red-600 hover:text-red-800 font-medium"
                                        >
                                            Cancel Booking
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;