import React from 'react';
import Breadcrumb from './Breadcrumb';

const AboutPage = () => {
    const concepts = [
        'Destructuring Assignment (Arrays & Objects)',
        'Array.filter() Method',
        'Array.find() Method',
        'useState Hook',
        'State Management',
        'React Router (BrowserRouter, Routes, Route)',
        'URL Parameters (useParams)',
        'Navigation Links',
        'Single Page Application Structure'
    ];

    const breadcrumbItems = [
        { text: 'Home', link: '/' },
        { text: 'About', link: null }
    ];

    return (
        <div>
            <Breadcrumb items={breadcrumbItems} />
            <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">About This Demo</h1>
                <div className="bg-white rounded-lg shadow-md p-8">
                    <p className="text-lg text-gray-700 mb-6">
                        This application demonstrates all the key concepts from Week 2 of the Nucamp React.js course.
                    </p>

                    <h2 className="text-2xl font-semibold mb-4">Concepts Demonstrated:</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {concepts.map((concept, index) => (
                            <div key={index} className="bg-green-50 p-3 rounded border-l-4 border-green-400">
                                ✓ {concept}
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-4 bg-blue-50 rounded">
                        <h3 className="font-semibold text-blue-800 mb-2">Learning Objectives Met:</h3>
                        <p className="text-blue-700">
                            Students can explore the code to see practical implementations of destructuring,
                            array methods, state management with hooks, and React Router navigation in a
                            real-world application context.
                        </p>
                    </div>

                    <div className="mt-6 p-4 bg-purple-50 rounded">
                        <h3 className="font-semibold text-purple-800 mb-2">Code Examples to Study:</h3>
                        <ul className="list-disc list-inside text-purple-700 space-y-1">
                            <li>Array destructuring: <code>[totalStudents, reactStudents, nodeStudents]</code></li>
                            <li>Object destructuring: <code>const &#123;name, course, grade&#125; = student</code></li>
                            <li>Array.filter(): <code>studentsData.filter(student =&gt; student.course === 'React.js')</code></li>
                            <li>Array.find(): <code>studentsData.find(s =&gt; s.id === studentId)</code></li>
                            <li>useState: <code>const [filterCourse, setFilterCourse] = useState('All')</code></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;