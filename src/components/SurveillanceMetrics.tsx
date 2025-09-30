import React from 'react';
import { Activity, Shield, AlertCircle, CheckCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { SurveillanceMetrics as SurveillanceMetricsType } from '../types';

interface SurveillanceMetricsProps {
  metrics: SurveillanceMetricsType;
}

const SurveillanceMetrics: React.FC<SurveillanceMetricsProps> = ({ metrics }) => {
  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-green-500" />;
      case 'stable':
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Post-Market Surveillance Overview</h2>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Total Reports</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">{metrics.totalReports.toLocaleString()}</div>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium text-red-800">Active Signals</span>
          </div>
          <div className="text-2xl font-bold text-red-900">{metrics.activeSignals}</div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium text-orange-800">Critical Events</span>
          </div>
          <div className="text-2xl font-bold text-orange-900">{metrics.criticalEvents}</div>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Compliance</span>
          </div>
          <div className="text-2xl font-bold text-green-900">{metrics.complianceScore}%</div>
        </div>
      </div>

      {/* Reporting Trend */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-800">Reporting Trend (Last 6 Months)</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
            <span>Adverse Event Reports</span>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
          {/* Chart Container */}
          <div className="relative h-64 mb-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pr-2">
              <span>{Math.max(...metrics.reportingTrend.map(t => t.count)).toLocaleString()}</span>
              <span>{Math.round(Math.max(...metrics.reportingTrend.map(t => t.count)) * 0.75).toLocaleString()}</span>
              <span>{Math.round(Math.max(...metrics.reportingTrend.map(t => t.count)) * 0.5).toLocaleString()}</span>
              <span>{Math.round(Math.max(...metrics.reportingTrend.map(t => t.count)) * 0.25).toLocaleString()}</span>
              <span>0</span>
            </div>
            
            {/* Chart area */}
            <div className="ml-12 h-full relative">
              {/* Grid lines */}
              <div className="absolute inset-0">
                {[0, 25, 50, 75, 100].map((percent) => (
                  <div
                    key={percent}
                    className="absolute w-full border-t border-gray-200 opacity-50"
                    style={{ bottom: `${percent}%` }}
                  ></div>
                ))}
              </div>
              
              {/* Line chart */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                
                {/* Area under the line */}
                <path
                  d={`M 0 100 ${metrics.reportingTrend.map((item, index) => {
                    const x = (index / (metrics.reportingTrend.length - 1)) * 100;
                    const y = 100 - (item.count / Math.max(...metrics.reportingTrend.map(t => t.count))) * 100;
                    return `L ${x} ${y}`;
                  }).join(' ')} L 100 100 Z`}
                  fill="url(#areaGradient)"
                />
                
                {/* Line */}
                <path
                  d={`M ${metrics.reportingTrend.map((item, index) => {
                    const x = (index / (metrics.reportingTrend.length - 1)) * 100;
                    const y = 100 - (item.count / Math.max(...metrics.reportingTrend.map(t => t.count))) * 100;
                    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                  }).join(' ')}`}
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="0.5"
                  className="drop-shadow-sm"
                />
                
                {/* Data points */}
                {metrics.reportingTrend.map((item, index) => {
                  const x = (index / (metrics.reportingTrend.length - 1)) * 100;
                  const y = 100 - (item.count / Math.max(...metrics.reportingTrend.map(t => t.count))) * 100;
                  return (
                    <circle
                      key={index}
                      cx={x}
                      cy={y}
                      r="1"
                      fill="#1D4ED8"
                      className="drop-shadow-sm hover:r-2 transition-all cursor-pointer"
                    />
                  );
                })}
              </svg>
              
              {/* Data point tooltips */}
              <div className="absolute inset-0 flex justify-between items-end">
                {metrics.reportingTrend.map((item, index) => (
                  <div key={index} className="flex flex-col items-center group cursor-pointer relative">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-10">
                      {item.month}: {item.count.toLocaleString()} reports
                    </div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* X-axis labels */}
            <div className="absolute bottom-0 left-12 right-0 flex justify-between mt-2">
              {metrics.reportingTrend.map((item, index) => (
                <div key={index} className="text-xs text-gray-600 font-medium">
                  {item.month}
                </div>
              ))}
            </div>
          </div>
          
          {/* Trend Summary */}
          <div className="flex items-center justify-between pt-4 border-t border-blue-200">
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Total Reports:</span> {metrics.reportingTrend.reduce((sum, item) => sum + item.count, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">Avg/Month:</span> {Math.round(metrics.reportingTrend.reduce((sum, item) => sum + item.count, 0) / metrics.reportingTrend.length).toLocaleString()}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {metrics.reportingTrend[metrics.reportingTrend.length - 1].count > metrics.reportingTrend[metrics.reportingTrend.length - 2].count ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
              )}
              <span className="text-sm font-medium text-gray-700">
                {metrics.reportingTrend[metrics.reportingTrend.length - 1].count > metrics.reportingTrend[metrics.reportingTrend.length - 2].count ? 'Increasing' : 'Decreasing'} Trend
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Manufacturers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-3">Top Reporting Manufacturers</h3>
          <div className="space-y-3">
            {metrics.topManufacturers.map((manufacturer, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-800">{manufacturer.name}</div>
                  <div className="text-sm text-gray-600">{manufacturer.reports} reports</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium ${
                    manufacturer.compliance >= 95 ? 'text-green-600' :
                    manufacturer.compliance >= 85 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {manufacturer.compliance}% compliant
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-3">Device Categories</h3>
          <div className="space-y-3">
            {metrics.deviceCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-800">{category.category}</div>
                  <div className="text-sm text-gray-600">{category.events} events</div>
                </div>
                <div className="flex items-center space-x-2">
                  {getTrendIcon(category.trend)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveillanceMetrics;