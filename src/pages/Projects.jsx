import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../redux/projectSlice';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
import { Search, Filter } from 'lucide-react';

const Projects = () => {
  const dispatch = useDispatch();
  const { projects, loading, error } = useSelector((state) => state.projects);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // Using mock data since we might not have a backend running yet
  const mockProjects = [
    { id: 1, title: 'Build a React Native App', budget: '5,000 - 10,000', category: 'Mobile Dev', skills: ['React Native', 'Firebase', 'Redux'], bidsCount: 24, postedAt: '5 mins ago' },
    { id: 2, title: 'E-commerce Website with Stripe', budget: '2,000 - 4,000', category: 'Web Dev', skills: ['React', 'Node.js', 'Stripe API'], bidsCount: 8, postedAt: '1 hour ago' },
    { id: 3, title: 'UI/UX Design for Fintech Startup', budget: '1,500 - 3,000', category: 'Design', skills: ['Figma', 'Prototyping', 'UI/UX'], bidsCount: 15, postedAt: '3 hours ago' },
    { id: 4, title: 'Python Web Scraper', budget: '500 - 1,000', category: 'Data Science', skills: ['Python', 'BeautifulSoup', 'Selenium'], bidsCount: 5, postedAt: '1 day ago' },
  ];

  const displayProjects = projects && projects.length > 0 ? projects : mockProjects;
  
  const filteredProjects = displayProjects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Explore Projects</h1>
          <p className="mt-1 text-sm text-gray-500">Find the perfect project that matches your skills.</p>
        </div>
        
        <div className="flex space-x-2">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <Filter className="h-4 w-4 mr-2 text-gray-400" />
            Filters
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : error && projects.length === 0 ? (
        <div className="bg-red-50 p-4 rounded-md">
          <p className="text-sm text-red-700">{error} - Displaying mock data</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            No projects found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
