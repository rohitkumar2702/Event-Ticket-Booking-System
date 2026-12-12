import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-[#f84464]">Event</span>
                        <span className="text-2xl font-light text-gray-700">Booking</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-6">
                        <Link to="/" className="text-gray-600 hover:text-[#f84464] font-medium transition-colors">
                            Home
                        </Link>


                        {user && user.role === 'USER' && (
                            <Link to="/my-bookings" className="text-gray-600 hover:text-[#f84464] font-medium transition-colors">
                                My Bookings
                            </Link>
                        )}


                        {user && user.role === 'ADMIN' && (
                            <Link to="/admin" className="text-gray-600 hover:text-[#f84464] font-medium transition-colors">
                                Admin Dashboard
                            </Link>
                        )}

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-gray-500">
                                    Hi, {user.name.split(' ')[0]}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="bg-[#f84464] text-white px-5 py-2 rounded-md hover:bg-[#e03a57] transition-colors text-sm font-medium shadow-sm"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;