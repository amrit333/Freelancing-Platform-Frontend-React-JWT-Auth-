import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, DollarSign } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <Link to={`/projects/${project.id || 1}`}>
            <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">
              {project.title || "Full Stack Developer Needed for Startup"}
            </h3>
          </Link>
          <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {project.postedAt || '2 hours ago'}</span>
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {project.location || 'Remote'}</span>
            <span className="flex items-center font-medium text-green-600"><DollarSign className="w-4 h-4" /> {project.budget || '1,000 - 3,000'}</span>
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {project.category || 'Web Development'}
        </span>
      </div>
      <p className="mt-4 text-sm text-gray-600 line-clamp-2">
        {project.description || "We are looking for an experienced Full Stack Developer to help build our MVP. You should have strong experience with React, Node.js, and MongoDB..."}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {(project.skills || ['React', 'Node.js', 'MongoDB', 'AWS']).map((skill, index) => (
          <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-6 border-t border-gray-50 pt-4 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          <span className="font-medium text-gray-900">{project.bidsCount || 12}</span> bids
        </div>
        <Link
          to={`/projects/${project.id || 1}`}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          View Project
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
