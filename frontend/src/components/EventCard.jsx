import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    const formattedDate = new Date(event.dateTime).toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
            {/* Image Placeholder (Gradient) */}
            <div className="h-48 bg-gradient-to-br from-[#f84464] to-[#b0243c] flex items-center justify-center">
                <span className="text-white text-4xl font-bold opacity-30">
                    {event.category}
                </span>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-[#f84464] uppercase tracking-wider">
                        {event.category}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {event.eventCode}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
                    {event.name}
                </h3>

                <p className="text-sm text-gray-500 mb-1">
                    {formattedDate}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                    {event.venue}
                </p>

                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
                    <div>
                        <span className="text-lg font-bold text-gray-900">
                            ₹{event.ticketPrice}
                        </span>
                        <span className="text-xs text-gray-500 ml-1">/ ticket</span>
                    </div>
                    <Link
                        to={`/event/${event.id}`}
                        className="bg-[#f84464] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#e03a57] transition-colors"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventCard;