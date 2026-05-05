import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Clock, MapPin, DollarSign, Calendar, User, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

const ProjectDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bidAmount, setBidAmount] = useState('');
  const [proposal, setProposal] = useState('');
  const [submittingBid, setSubmittingBid] = useState(false);

  useEffect(() => {
    // Mock fetching project details
    setTimeout(() => {
      setProject({
        id,
        title: 'Build a React Native App for E-commerce',
        description: 'We are looking for an experienced React Native developer to build a mobile application for our existing e-commerce platform. The app needs to support iOS and Android. Features include user authentication, product catalog, cart, checkout with Stripe, and order history. Must have experience with Redux and Firebase.',
        budget: '5,000 - 10,000',
        category: 'Mobile Development',
        skills: ['React Native', 'Firebase', 'Redux', 'Stripe'],
        postedAt: '2 days ago',
        deadline: '1 month',
        client: {
          name: 'TechCorp Inc.',
          rating: 4.8,
          projectsPosted: 15,
          memberSince: '2021'
        },
        bids: [
          { id: 1, freelancer: 'Alex D.', amount: 7500, deliveryTime: '3 weeks', proposal: 'I have built similar apps before...' }
        ]
      });
      setLoading(false);
    }, 500);
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to place a bid');
      return;
    }
    setSubmittingBid(true);
    try {
      // await api.post('/bids', { projectId: id, amount: bidAmount, proposal });
      toast.success('Bid placed successfully!');
      setBidAmount('');
      setProposal('');
    } catch (error) {
      toast.error('Failed to place bid');
    } finally {
      setSubmittingBid(false);
    }
  };

  if (loading) return <Loader />;
  if (!project) return <div className="text-center py-12">Project not found</div>;

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="flex justify-between items-start">
            <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {project.category}
            </span>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500 border-b border-gray-100 pb-6">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5 text-gray-400" /> Posted {project.postedAt}</span>
            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5 text-gray-400" /> Remote</span>
            <span className="flex items-center font-medium text-gray-900"><DollarSign className="w-4 h-4 text-green-500" /> {project.budget}</span>
            <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5 text-gray-400" /> Deadline: {project.deadline}</span>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Project Description</h3>
            <p className="text-gray-600 whitespace-pre-line leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {project.skills.map((skill, index) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Place a Bid</h3>
          {isAuthenticated ? (
            <form onSubmit={handleBidSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700" htmlFor="amount">
                  Bid Amount ($)
                </label>
                <input
                  type="number"
                  id="amount"
                  required
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="e.g. 5000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700" htmlFor="proposal">
                  Proposal
                </label>
                <textarea
                  id="proposal"
                  rows={4}
                  required
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md py-2 px-3 border"
                  value={proposal}
                  onChange={(e) => setProposal(e.target.value)}
                  placeholder="Describe why you are a good fit for this project..."
                />
              </div>
              <button
                type="submit"
                disabled={submittingBid}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                {submittingBid ? 'Submitting...' : 'Submit Bid'}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 bg-gray-50 rounded-lg">
              <p className="text-gray-600 mb-4">You need to be logged in to place a bid.</p>
              <Link to="/login" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                Log In
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">About the Client</h3>
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 rounded-full p-3 mr-4">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{project.client.name}</p>
              <div className="flex items-center text-sm text-yellow-500">
                ★ {project.client.rating}
              </div>
            </div>
          </div>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="flex justify-between"><span>Member since</span> <span className="font-medium text-gray-900">{project.client.memberSince}</span></p>
            <p className="flex justify-between"><span>Projects posted</span> <span className="font-medium text-gray-900">{project.client.projectsPosted}</span></p>
            <p className="flex items-center text-green-600"><ShieldCheck className="w-4 h-4 mr-1" /> Payment verified</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
