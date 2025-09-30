import React from 'react';
import { Database, FileText, GitBranch, Clock, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { Agent } from '../types';

interface AgentCardProps {
  agent: Agent;
  isActive?: boolean;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, isActive = false }) => {
  const getIcon = () => {
    switch (agent.type) {
      case 'sql':
        return <Database className="w-6 h-6" />;
      case 'narrative':
        return <FileText className="w-6 h-6" />;
      case 'supervisor':
        return <GitBranch className="w-6 h-6" />;
      default:
        return <Database className="w-6 h-6" />;
    }
  };

  const getStatusIcon = () => {
    switch (agent.status) {
      case 'processing':
        return <Loader className="w-4 h-4 animate-spin text-blue-600" />;
      case 'complete':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (agent.status) {
      case 'processing':
        return 'border-blue-500 bg-blue-50';
      case 'complete':
        return 'border-green-500 bg-green-50';
      case 'error':
        return 'border-red-500 bg-red-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  return (
    <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${getStatusColor()} ${
      isActive ? 'ring-2 ring-blue-300 shadow-lg transform scale-105' : 'hover:shadow-md'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${agent.type === 'sql' ? 'bg-blue-100 text-blue-600' : 
            agent.type === 'narrative' ? 'bg-teal-100 text-teal-600' : 'bg-purple-100 text-purple-600'}`}>
            {getIcon()}
          </div>
          <h3 className="font-semibold text-gray-800">{agent.name}</h3>
        </div>
        {getStatusIcon()}
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{agent.description}</p>
      {agent.status === 'processing' && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Processing...</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentCard;