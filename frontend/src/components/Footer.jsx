const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <span className="text-xl font-bold text-white">Event</span>
                    <span className="text-xl font-light text-gray-400">Booking</span>
                    <p className="text-sm mt-1">Your gateway to unforgettable experiences.</p>
                </div>
                <div className="text-sm">
                    &copy; {new Date().getFullYear()} EventBooking. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;