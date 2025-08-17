import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumb = ({ items }) => {
    return (
        <div className="bg-gray-100 p-3 border-b">
            <div className="container mx-auto">
                <nav className="text-sm">
                    {items.map((item, index) => (
                        <span key={index}>
                            {index > 0 && <span className="mx-2 text-gray-500">/</span>}
                            {item.link ? (
                                <Link to={item.link} className="text-blue-600 hover:underline">
                                    {item.text}
                                </Link>
                            ) : (
                                <span className="text-gray-700">{item.text}</span>
                            )}
                        </span>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default Breadcrumb;