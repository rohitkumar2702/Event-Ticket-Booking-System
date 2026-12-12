import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState(1);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {

        if (!user) {
            navigate('/login');
            return;
        }
        fetchEventDetails();
    }, [id, user, navigate]);

    const fetchEventDetails = async () => {
        try {
            const response = await eventService.getAllEvents();
            const foundEvent = response.data.data.find(e => e.id === parseInt(id));
            if (foundEvent) {
                setEvent(foundEvent);
            } else {
                setMessage({ type: 'error', text: 'Event not found.' });
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to load event details.' });
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async () => {

        if (user?.role === 'ADMIN') {
            setMessage({ type: 'error', text: 'Admins cannot book tickets.' });
            return;
        }

        setBookingLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await eventService.bookTicket(id, { tickets });
            setMessage({ type: 'success', text: 'Booking successful! Check your My Bookings page.' });
            fetchEventDetails();
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Booking failed.' });
        } finally {
            setBookingLoading(false);
        }
    };


    if (!user || loading) return <Loader />;
    if (!event) return <div className="text-center py-20">Event not found</div>;

    const formattedDate = new Date(event.dateTime).toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-[#f84464] to-[#b0243c] flex items-center justify-center">
                    <span className="text-white text-6xl font-bold opacity-30 uppercase tracking-widest">
                        {event.category}
                    </span>
                </div>

                <div className="p-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.name}</h1>
                            <p className="text-gray-600 mb-1">{formattedDate}</p>
                            <p className="text-gray-600">{event.venue}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-3xl font-bold text-[#f84464]">₹{event.ticketPrice}</span>
                            <p className="text-sm text-gray-500">per ticket</p>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-gray-200 pt-6">

                        {user?.role === 'ADMIN' ? (
                            <div className="bg-blue-50 text-blue-700 p-4 rounded-md text-sm border border-blue-100">
                                You are logged in as an Admin. Ticket booking is disabled for Admin accounts.
                            </div>
                        ) : (
                            <>
                                <h3 className="text-lg font-semibold mb-4">Book Tickets</h3>
                                <div className="flex items-end space-x-4">
                                    <div>
                                        <label className="block text-sm text-gray-600 mb-1">Number of Tickets</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max={event.availableSeats}
                                            value={tickets}
                                            onChange={(e) => setTickets(parseInt(e.target.value))}
                                            className="border border-gray-300 rounded-md px-3 py-2 w-24 focus:outline-none focus:border-[#f84464]"
                                        />
                                    </div>
                                    <button
                                        onClick={handleBooking}
                                        disabled={bookingLoading || event.availableSeats === 0}
                                        className="bg-[#f84464] text-white px-8 py-2 rounded-md font-medium hover:bg-[#e03a57] transition-colors disabled:opacity-50"
                                    >
                                        {bookingLoading ? 'Processing...' : 'Book Now'}
                                    </button>
                                </div>
                                <p className="text-sm text-gray-500 mt-2">
                                    {event.availableSeats} seats available
                                </p>
                            </>
                        )}
                    </div>

                    {message.text && (
                        <div className={`mt-6 p-4 rounded-md text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventDetails;