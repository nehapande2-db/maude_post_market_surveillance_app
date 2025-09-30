import React from 'react';
import { AlertTriangle, TrendingUp, MapPin, Wrench, Clock, Eye } from 'lucide-react';
import { SafetySignal } from '../types';

interface SafetySignalCardProps {
  signal: SafetySignal;
  onInvestigate: (signalId: string) => void;
}

const SafetySignalCard: React.FC<SafetySignalCardProps> = ({ signal, onInvestigate }) => {
  const getSignalIcon = () => {
    switch (signal.signalType) {
      case 'trending_increase':
        return <TrendingUp className="w-5 h-5" />;
      case 'geographic_cluster':
        return <MapPin className="w-5 h-5" />;
      case 'new_failure_mode':
        return <Wrench className="w-5 h-5" />;
      case 'severity_escalation':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getSeverityColor = () => {
    switch (signal.severity) {
      case 'critical':
        return 'border-red-500 bg-red-50';
      case 'high':
        return 'border-orange-500 bg-orange-50';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  const getStatusColor = () => {
    switch (signal.status) {
      case 'active':
        return 'bg-red-100 text-red-800';
      case 'investigating':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'false_positive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`p-4 rounded-lg border-2 ${getSeverityColor()} hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${
            signal.severity === 'critical' ? 'bg-red-200 text-red-700' :
            signal.severity === 'high' ? 'bg-orange-200 text-orange-700' :
            signal.severity === 'medium' ? 'bg-yellow-200 text-yellow-700' :
            'bg-blue-200 text-blue-700'
          }`}>
            {getSignalIcon()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{signal.deviceType}</h3>
            <p className="text-sm text-gray-600">{signal.manufacturer}</p>
          </div>
        </div>
        <div className="text-right">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {signal.status.replace('_', ' ')}
          </span>
          <div className="text-xs text-gray-500 mt-1">
            Risk: {signal.riskScore}/100
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-3">{signal.description}</p>

      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>Detected: {signal.firstDetected}</span>
        </div>
        <span>{signal.reportCount} reports</span>
      </div>

      <button
        onClick={() => onInvestigate(signal.id)}
        className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
      >
        <Eye className="w-4 h-4" />
        <span>Investigate Signal</span>
      </button>
    </div>
  );
};

export default SafetySignalCard;