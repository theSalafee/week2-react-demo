import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { studentsData } from '../data/studentsData';
import Breadcrumb from './Breadcrumb';

const StudentsPage = () => {
    const [filterCourse, setFilterCourse] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // Using Array.filter() method - WEEK 2 CONCEPT
    const filteredStudents = studentsData.filter(student => {
        const matchesCourse = filterCourse === 'All' || student.course === filterCourse;
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCourse && matchesSearch;
    });

    const breadcrumbItems = [
        { text: 'Home', link: '/' },
        { text: 'Students', link: null }
    ];

    return (
        <div>
            <Breadcrumb items={breadcrumbItems} />
            <div className="container mx-auto p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Student Portfolio</h1>
                    <div className="bg-green-100 px-4 py-2 rounded-lg">
                        <span className="text-green-800 font-semibold">
                            📚 Using Array.filter() - Found {filteredStudents.length} students
                        </span>
                    </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Filter by Course:
                        </label>
                        <select
                            value={filterCourse}
                            onChange={(e) => setFilterCourse(e.target.value)}
                            className="border rounded px-3 py-2"
                        >
                            <option value="All">All Courses</option>
                            <option value="React.js">React.js</option>
                            <option value="Node.js">Node.js</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search by Name:
                        </label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Enter student name..."
                            className="border rounded px-3 py-2"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredStudents.map(student => {
                        // Demonstrating object destructuring - WEEK 2 CONCEPT
                        const { id, name, course, grade, projects } = student;

                        return (
                            <div key={id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                                <h3 className="text-xl font-semibold mb-2">{name}</h3>
                                <p className="text-gray-600 mb-2">Course: {course}</p>
                                <p className="text-gray-600 mb-3">Grade: {grade}%</p>
                                <p className="text-sm text-gray-500 mb-4">
                                    Projects: {projects.length}
                                </p>
                                <Link
                                    to={`/student/${id}`}
                                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors inline-block"
                                >
                                    View Details
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {filteredStudents.length === 0 && (
                    <div className="text-center text-gray-500 mt-8">
                        <p>No students found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentsPage;