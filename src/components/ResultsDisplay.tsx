import React from 'react';
import { BarChart3, FileText, AlertTriangle, ExternalLink, Calendar, TrendingUp } from 'lucide-react';
import { QueryResult } from '../types';

interface ResultsDisplayProps {
  result: QueryResult | null;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 text-center">
        <div className="text-gray-400 mb-4">
          <BarChart3 className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">No Results Yet</h3>
        <p className="text-gray-500">Submit a query to see comprehensive analysis results from your multi-agent system.</p>
      </div>
    );
  }

  const { results, timestamp, executionTime, query, type } = result;

  return (
    <div className="space-y-6">
      {/* Query Summary */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Query Results</h2>
            <p className="text-gray-600 text-sm mt-1">"{query}"</p>
          </div>
          <div className="text-right text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{timestamp}</span>
            </div>
            <div className="mt-1">Execution: {executionTime}ms</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            type === 'combined' ? 'bg-purple-100 text-purple-800' :
            type === 'structured' ? 'bg-blue-100 text-blue-800' : 'bg-teal-100 text-teal-800'
          }`}>
            {type.charAt(0).toUpperCase() + type.slice(1)} Analysis
          </span>
        </div>
      </div>

      {/* Structured Results */}
      {results.counts && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">Structured Data Analysis (Genie)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Count */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="text-sm font-medium text-blue-800 mb-2">Total Reports</h4>
              <div className="text-2xl font-bold text-blue-900">{results.counts.total.toLocaleString()}</div>
            </div>

            {/* Top Manufacturers */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Top Manufacturers</h4>
              <div className="space-y-2">
                {results.counts.byManufacturer.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate">{item.name}</span>
                    <span className="font-medium text-gray-800">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Device Types */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Top Device Types</h4>
              <div className="space-y-2">
                {results.counts.byDeviceType.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate">{item.name}</span>
                    <span className="font-medium text-gray-800">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trend Chart */}
          <div className="mt-6">
            <div className="flex items-center space-x-2 mb-3">
              <TrendingUp className="w-4 h-4 text-gray-600" />
              <h4 className="text-sm font-medium text-gray-700">6-Month Trend</h4>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-end space-x-2 h-32">
                {results.counts.trend.map((item, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="bg-blue-500 w-full rounded-t"
                      style={{ height: `${(item.count / Math.max(...results.counts!.trend.map(t => t.count))) * 100}%` }}
                    ></div>
                    <div className="text-xs text-gray-500 mt-2 text-center">
                      {item.month}
                    </div>
                    <div className="text-xs font-medium text-gray-700">
                      {item.count}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Narrative Results */}
      {results.narratives && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <FileText className="w-5 h-5 text-teal-600" />
            <h3 className="text-lg font-semibold text-gray-800">Narrative Analysis (Knowledge Assistant)</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Themes */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-4">Identified Themes</h4>
              <div className="space-y-3">
                {results.narratives.themes.map((theme, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className={`w-4 h-4 ${
                        theme.severity === 'high' ? 'text-red-500' :
                        theme.severity === 'medium' ? 'text-amber-500' : 'text-green-500'
                      }`} />
                      <span className="text-sm font-medium text-gray-800">{theme.theme}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-600">{theme.frequency} mentions</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        theme.severity === 'high' ? 'bg-red-100 text-red-800' :
                        theme.severity === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {theme.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Failure Modes */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-4">Failure Modes</h4>
              <div className="space-y-3">
                {results.narratives.failureModes.map((mode, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-800">{mode.mode}</span>
                      <span className="text-xs text-gray-600">{mode.occurrences} cases</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{mode.citations.length} citations available</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Insights */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Key Insights</h4>
            <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
              <ul className="space-y-2">
                {results.narratives.keyInsights.map((insight, index) => (
                  <li key={index} className="text-sm text-teal-800 flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Audit Trail */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Audit Trail</h3>
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium">Query Type:</span> {type}
            </div>
            <div>
              <span className="font-medium">Execution Time:</span> {executionTime}ms
            </div>
            <div>
              <span className="font-medium">Timestamp:</span> {timestamp}
            </div>
            <div>
              <span className="font-medium">Agent:</span> {result.agent}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;