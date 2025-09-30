import React, { useState } from 'react';
import { Search, Send, Zap, Filter } from 'lucide-react';

interface QueryInterfaceProps {
  onSubmitQuery: (query: string, type: 'structured' | 'narrative' | 'combined') => void;
  isProcessing: boolean;
}

const QueryInterface: React.FC<QueryInterfaceProps> = ({ onSubmitQuery, isProcessing }) => {
  const [query, setQuery] = useState('');
  const [queryType, setQueryType] = useState<'structured' | 'narrative' | 'combined'>('combined');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmitQuery(query.trim(), queryType);
    }
  };

  const exampleQueries = {
    structured: [
      "Show device failures by manufacturer for Q4 2024",
      "Count cardiac device malfunctions by severity level",
      "Trending analysis of insulin pump recalls"
    ],
    narrative: [
      "Find patterns in pacemaker battery failure reports",
      "Analyze surgeon feedback on surgical instrument defects", 
      "Extract failure modes from hip implant narratives"
    ],
    combined: [
      "Comprehensive analysis of ventilator issues with failure modes",
      "Full safety signal assessment for drug-eluting stents",
      "Complete review of orthopedic implant adverse events"
    ]
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center space-x-2 mb-6">
        <Search className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Query MAUDE Data</h2>
      </div>

      {/* Query Type Selection */}
      <div className="flex space-x-4 mb-6">
        {(['structured', 'narrative', 'combined'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setQueryType(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              queryType === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center space-x-2">
              {type === 'structured' && <Filter className="w-4 h-4" />}
              {type === 'narrative' && <Search className="w-4 h-4" />}
              {type === 'combined' && <Zap className="w-4 h-4" />}
              <span className="capitalize">{type}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Query Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Enter your ${queryType} query here...`}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
            rows={3}
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={!query.trim() || isProcessing}
            className="absolute bottom-3 right-3 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </form>

      {/* Example Queries */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Example {queryType} queries:</h3>
        <div className="space-y-2">
          {exampleQueries[queryType].map((example, index) => (
            <button
              key={index}
              onClick={() => setQuery(example)}
              className="block w-full text-left text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors"
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QueryInterface;