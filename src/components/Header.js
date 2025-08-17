import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="bg-blue-600 text-white p-4 shadow-lg">
            <nav className="container mx-auto">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold hover:text-blue-200">
                        Nucamp Portfolio
                    </Link>
                    <div className="space-x-6">
                        <Link to="/" className="hover:text-blue-200 transition-colors">
                            Home
                        </Link>
                        <Link to="/students" className="hover:text-blue-200 transition-colors">
                            Students
                        </Link>
                        <Link to="/about" className="hover:text-blue-200 transition-colors">
                            About
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;