import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentsData } from '../data/studentsData';
import Breadcrumb from './Breadcrumb';

const StudentDetail = () => {
  const { id } = useParams(); // URL Parameters - WEEK 2 CONCEPT
  const navigate = useNavigate();
  
  // Using Array.find() method - WEEK 2 CONCEPT
  const student = studentsData.find(s => s.id === parseInt(id));
  
  if (!student) {
    return (
      <div className="container mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold text-red-600">Student Not Found</h2>
        <button 
          onClick={() => navigate('/students')}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Back to Students
        </button>
      </div>
    );
  }

  // Demonstrating array and object destructuring - WEEK 2 CONCEPT
  const { name, course, grade, projects, comments } = student;
  const [firstProject, secondProject, ...otherProjects] = projects;

  const breadcrumbItems = [
    { text: 'Home', link: '/' },
    { text: 'Students', link: '/students' },
    { text: name, link: null }
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="container mx-auto p-6">
        <div className="mb-4 bg-blue-100 p-4 rounded-lg">
          <h2 className="text-lg font-semibold text-blue-800">
            🔍 Using Array.find() - Found student with ID: {id}
          </h2>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{name}</h1>
              <p className="text-xl text-gray-600">{course} Student</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">{grade}%</div>
              <div className="text-sm text-gray-500">Current Grade</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Projects (Array Destructuring Demo)</h3>
              <div className="space-y-2">
                <div className="bg-blue-50 p-3 rounded">
                  <span className="font-medium">Latest:</span> {firstProject}
                </div>
                {secondProject && (
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="font-medium">Previous:</span> {secondProject}
                  </div>
                )}
                {otherProjects.length > 0 && (
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="font-medium">Other Projects ({otherProjects.length}):</span>
                    <ul className="list-disc list-inside mt-2">
                      {otherProjects.map((project, index) => (
                        <li key={index} className="text-sm">{project}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Comments ({comments.length})</h3>
              <div className="space-y-3">
                {comments.map(comment => {
                  // Demonstrating object destructuring in map - WEEK 2 CONCEPT
                  const { id: commentId, text, author } = comment;
                  return (
                    <div key={commentId} className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-400">
                      <p className="text-gray-800 mb-2">"{text}"</p>
                      <p className="text-sm text-gray-600">- {author}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={() => navigate('/students')}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              Back to All Students
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;