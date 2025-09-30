import React, { useState, useEffect } from 'react';
import { Shield, Activity, AlertTriangle, TrendingUp } from 'lucide-react';
import SafetySignalCard from './components/SafetySignalCard';
import SurveillanceMetrics from './components/SurveillanceMetrics';
import ChatPopup from './components/ChatPopup';
import FilterPanel, { SurveillanceFilters } from './components/FilterPanel';
import { SafetySignal, SurveillanceMetricsType, ChatMessage } from './types';

function App() {
  const [safetySignals, setSafetySignals] = useState<SafetySignal[]>([
    {
      id: '1',
      deviceType: 'Implantable Cardioverter Defibrillator',
      manufacturer: 'Medtronic Inc.',
      signalType: 'trending_increase',
      severity: 'critical',
      description: '47% increase in premature battery depletion reports over the last 30 days. Pattern suggests manufacturing defect in Q3 2024 production batch.',
      firstDetected: '2024-12-15',
      reportCount: 89,
      riskScore: 92,
      status: 'active'
    },
    {
      id: '2',
      deviceType: 'Insulin Pump',
      manufacturer: 'Tandem Diabetes Care',
      signalType: 'new_failure_mode',
      severity: 'high',
      description: 'New failure mode identified: Occlusion detection algorithm false negatives leading to missed insulin delivery.',
      firstDetected: '2024-12-18',
      reportCount: 34,
      riskScore: 78,
      status: 'investigating'
    },
    {
      id: '3',
      deviceType: 'Hip Implant System',
      manufacturer: 'Zimmer Biomet',
      signalType: 'geographic_cluster',
      severity: 'medium',
      description: 'Geographic clustering of revision surgeries in Northeast region. Potential correlation with specific surgical technique training.',
      firstDetected: '2024-12-10',
      reportCount: 23,
      riskScore: 65,
      status: 'investigating'
    },
    {
      id: '4',
      deviceType: 'Ventilator',
      manufacturer: 'Philips Healthcare',
      signalType: 'severity_escalation',
      severity: 'high',
      description: 'Escalation in severity of reported events. Recent reports include 3 patient deaths potentially related to software malfunction.',
      firstDetected: '2024-12-12',
      reportCount: 67,
      riskScore: 85,
      status: 'active'
    }
  ]);

  const [surveillanceMetrics] = useState<SurveillanceMetricsType>({
    totalReports: 47832,
    activeSignals: 12,
    criticalEvents: 156,
    complianceScore: 94,
    reportingTrend: [
      { month: 'Jul', count: 7234 },
      { month: 'Aug', count: 7891 },
      { month: 'Sep', count: 8456 },
      { month: 'Oct', count: 8123 },
      { month: 'Nov', count: 8734 },
      { month: 'Dec', count: 7394 }
    ],
    topManufacturers: [
      { name: 'Medtronic Inc.', reports: 3247, compliance: 96 },
      { name: 'Johnson & Johnson', reports: 2891, compliance: 94 },
      { name: 'Abbott Laboratories', reports: 2156, compliance: 98 },
      { name: 'Boston Scientific', reports: 1843, compliance: 92 },
      { name: 'Baxter International', reports: 1592, compliance: 89 }
    ],
    deviceCategories: [
      { category: 'Cardiovascular', events: 12456, trend: 'up' },
      { category: 'Orthopedic', events: 9823, trend: 'stable' },
      { category: 'Neurological', events: 7234, trend: 'down' },
      { category: 'Respiratory', events: 6789, trend: 'up' },
      { category: 'Surgical Instruments', events: 5432, trend: 'stable' }
    ]
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatProcessing, setIsChatProcessing] = useState(false);
  const [filters, setFilters] = useState<SurveillanceFilters>({
    manufacturer: '',
    productCode: '',
    brandName: '',
    dateRange: { start: '', end: '' },
    searchTerm: '',
    severity: '',
    deviceType: ''
  });

  const handleInvestigateSignal = (signalId: string) => {
    const signal = safetySignals.find(s => s.id === signalId);
    if (signal) {
      const investigationMessage = `Investigate safety signal: ${signal.deviceType} - ${signal.description}`;
      handleSendChatMessage(investigationMessage);
    }
  };

  const handleSendChatMessage = async (message: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setIsChatProcessing(true);

    // Simulate multi-agent processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Determine which agent should respond based on message content
    let agentUsed: 'genie' | 'knowledge_assistant' | 'supervisor' = 'supervisor';
    let responseContent = '';
    let attachments: any[] = [];

    if (message.toLowerCase().includes('count') || message.toLowerCase().includes('trend') || message.toLowerCase().includes('manufacturer')) {
      agentUsed = 'genie';
      responseContent = `Based on structured MAUDE data analysis:\n\n• Found 89 reports matching your criteria\n• 47% increase over last 30 days\n• Top affected manufacturers: Medtronic (34%), Abbott (23%), Boston Scientific (18%)\n• Peak reporting in November 2024\n\nThis data suggests a significant safety signal requiring immediate investigation.`;
      attachments = [{
        type: 'chart',
        data: { description: 'Trending analysis showing 47% increase in reports over 30 days' }
      }];
    } else if (message.toLowerCase().includes('pattern') || message.toLowerCase().includes('narrative') || message.toLowerCase().includes('failure mode')) {
      agentUsed = 'knowledge_assistant';
      responseContent = `Narrative analysis reveals key patterns:\n\n🔍 **Primary Failure Modes:**\n• Battery depletion (67% of cases)\n• Software algorithm errors (23%)\n• Mechanical component failure (10%)\n\n📋 **Common Themes:**\n• "Unexpected shutdown during critical therapy"\n• "Battery indicator showed full charge before failure"\n• "Device replacement required emergency surgery"\n\n⚠️ **Risk Indicators:**\n• 89% of failures occurred within 2 years of implant\n• Strong correlation with specific lot numbers\n• Geographic clustering in Northeast region\n\nCitations: MDR-2024-089234, MDR-2024-089567, MDR-2024-089891`;
      attachments = [{
        type: 'report',
        data: { summary: 'Comprehensive failure mode analysis with 23 supporting citations' }
      }];
    } else {
      responseContent = `I've coordinated with both Genie and Knowledge Assistant to provide comprehensive analysis:\n\n**Structured Data (Genie):**\n• 89 total reports identified\n• 47% increase trend over 30 days\n• Critical severity classification\n\n**Narrative Analysis (Knowledge Assistant):**\n• Primary failure mode: Premature battery depletion\n• Strong pattern in manufacturing batch Q3-2024\n• 23 supporting citations with detailed failure descriptions\n\n**Recommendation:**\nThis constitutes a Class I safety signal requiring:\n1. Immediate manufacturer notification\n2. FDA safety communication\n3. Enhanced post-market surveillance\n4. Potential recall consideration\n\nCompliance status: All reporting requirements met. Audit trail generated.`;
      attachments = [
        {
          type: 'chart',
          data: { description: 'Multi-dimensional safety signal analysis' }
        },
        {
          type: 'report',
          data: { summary: 'Comprehensive safety assessment with regulatory recommendations' }
        }
      ];
    }

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: responseContent,
      timestamp: new Date().toLocaleTimeString(),
      agentUsed,
      attachments
    };

    setChatMessages(prev => [...prev, assistantMessage]);
    setIsChatProcessing(false);
  };

  const handleFiltersChange = (newFilters: SurveillanceFilters) => {
    setFilters(newFilters);
    // Here you would typically filter the safety signals based on the filters
    // For now, we'll just update the state
  };

  // Filter safety signals based on current filters
  const filteredSafetySignals = safetySignals.filter(signal => {
    if (filters.manufacturer && !signal.manufacturer.toLowerCase().includes(filters.manufacturer.toLowerCase())) {
      return false;
    }
    if (filters.deviceType && !signal.deviceType.toLowerCase().includes(filters.deviceType.toLowerCase())) {
      return false;
    }
    if (filters.severity && signal.severity !== filters.severity) {
      return false;
    }
    if (filters.searchTerm && !signal.description.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-600 rounded-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Post Market Surveillance App</h1>
                  <p className="text-gray-600">FDA Medical Device Safety Signal Detection & Monitoring</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 text-red-600">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">{surveillanceMetrics.activeSignals} Active Signals</span>
              </div>
              <div className="flex items-center space-x-2 text-orange-600">
                <Activity className="w-4 h-4" />
                <span className="font-medium">{surveillanceMetrics.criticalEvents} Critical Events</span>
              </div>
              <div className="flex items-center space-x-2 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">{surveillanceMetrics.complianceScore}% Compliance</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Filters */}
          <FilterPanel onFiltersChange={handleFiltersChange} />
          
          {/* Surveillance Metrics */}
          <SurveillanceMetrics metrics={surveillanceMetrics} />
          
          {/* Active Safety Signals */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Active Safety Signals</h2>
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                {filteredSafetySignals.filter(s => s.status === 'active').length} Require Action
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredSafetySignals.map(signal => (
                <SafetySignalCard 
                  key={signal.id} 
                  signal={signal} 
                  onInvestigate={handleInvestigateSignal}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Chat Popup */}
      <ChatPopup 
        onSendMessage={handleSendChatMessage}
        messages={chatMessages}
        isProcessing={isChatProcessing}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <div>
              <span>Powered by Databricks Unity Catalog • Multi-Agent AI for Post-Market Surveillance</span>
            </div>
            <div>
              <span>FDA Compliant • 21 CFR Part 803 • Audit Ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;