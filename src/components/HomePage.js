import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { studentsData } from '../data/studentsData';
import Breadcrumb from './Breadcrumb';

const HomePage = () => {
    // Demonstrating useState Hook - WEEK 2 CONCEPT
    const [welcomeMessage, setWelcomeMessage] = useState('Welcome to Nucamp!');
    const [showStats, setShowStats] = useState(false);

    // Demonstrating destructuring assignment with array - WEEK 2 CONCEPT
    const [totalStudents, reactStudents, nodeStudents] = [
        studentsData.length,
        studentsData.filter(student => student.course === 'React.js').length,
        studentsData.filter(student => student.course === 'Node.js').length
    ];

    // Demonstrating object destructuring - WEEK 2 CONCEPT
    const stats = {
        total: totalStudents,
        react: reactStudents,
        node: nodeStudents,
        avgGrade: Math.round(studentsData.reduce((sum, student) => sum + student.grade, 0) / totalStudents)
    };

    const { total, react, node, avgGrade } = stats;

    const breadcrumbItems = [
        { text: 'Home', link: null }
    ];

    return (
        <div>
            <Breadcrumb items={breadcrumbItems} />
            <div className="container mx-auto p-6">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">{welcomeMessage}</h1>
                    <p className="text-xl text-gray-600 mb-6">
                        Showcasing Week 2 React.js Concepts
                    </p>

                    <div className="space-x-4 mb-6">
                        <button
                            onClick={() => setWelcomeMessage('React.js is Awesome!')}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                        >
                            Change Welcome Message
                        </button>
                        <button
                            onClick={() => setShowStats(!showStats)}
                            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                        >
                            {showStats ? 'Hide' : 'Show'} Statistics
                        </button>
                    </div>

                    {showStats && (
                        <div className="bg-gray-50 p-6 rounded-lg shadow-md max-w-md mx-auto">
                            <h3 className="text-xl font-semibold mb-4">Bootcamp Statistics</h3>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <div className="text-2xl font-bold text-blue-600">{total}</div>
                                    <div className="text-sm text-gray-600">Total Students</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-green-600">{avgGrade}</div>
                                    <div className="text-sm text-gray-600">Average Grade</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-purple-600">{react}</div>
                                    <div className="text-sm text-gray-600">React Students</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-orange-600">{node}</div>
                                    <div className="text-sm text-gray-600">Node Students</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="text-center mb-8">
                    <Link
                        to="/students"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition-colors"
                    >
                        View Student Portfolio
                    </Link>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
                    <h2 className="text-2xl font-bold text-yellow-800 mb-4">🎓 Week 2 Concepts Demonstrated</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h3 className="font-semibold text-yellow-700 mb-2">✅ Destructuring Assignment</h3>
                            <p className="text-sm text-yellow-600">Arrays and objects destructured in stats calculation</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-yellow-700 mb-2">✅ useState Hook</h3>
                            <p className="text-sm text-yellow-600">Managing welcomeMessage and showStats state</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-yellow-700 mb-2">✅ Array Methods</h3>
                            <p className="text-sm text-yellow-600">filter(), reduce(), and find() methods used</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-yellow-700 mb-2">✅ React Router</h3>
                            <p className="text-sm text-yellow-600">Single Page Application navigation</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;