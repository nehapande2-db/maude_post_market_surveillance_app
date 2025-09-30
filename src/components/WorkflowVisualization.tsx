import React from 'react';
import { ArrowRight, CheckCircle, Clock, Loader } from 'lucide-react';
import { WorkflowStep } from '../types';

interface WorkflowVisualizationProps {
  steps: WorkflowStep[];
}

const WorkflowVisualization: React.FC<WorkflowVisualizationProps> = ({ steps }) => {
  const getStepIcon = (status: string) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'active':
        return <Loader className="w-5 h-5 text-blue-600 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'active':
        return 'bg-blue-100 border-blue-300 text-blue-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Agent Workflow</h2>
      
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg border-2 flex-1 ${getStepColor(step.status)}`}>
              {getStepIcon(step.status)}
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{step.agent}</span>
                  {step.duration && (
                    <span className="text-xs opacity-75">{step.duration}ms</span>
                  )}
                </div>
                <p className="text-sm opacity-80">{step.action}</p>
                {step.timestamp && (
                  <p className="text-xs opacity-60 mt-1">{step.timestamp}</p>
                )}
              </div>
            </div>
            
            {index < steps.length - 1 && (
              <ArrowRight className="w-5 h-5 text-gray-400 mx-2 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>

      {steps.every(step => step.status === 'complete') && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-800 font-medium">Workflow Complete</span>
          </div>
          <p className="text-green-700 text-sm mt-1">
            All agents have successfully processed your query. Results are ready for review.
          </p>
        </div>
      )}
    </div>
  );
};

export default WorkflowVisualization;