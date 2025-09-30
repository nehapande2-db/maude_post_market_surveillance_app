export interface SafetySignal {
  id: string;
  deviceType: string;
  manufacturer: string;
  signalType: 'trending_increase' | 'new_failure_mode' | 'severity_escalation' | 'geographic_cluster';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  firstDetected: string;
  reportCount: number;
  riskScore: number;
  status: 'active' | 'investigating' | 'resolved' | 'false_positive';
}

export interface AdverseEvent {
  id: string;
  reportNumber: string;
  deviceName: string;
  manufacturer: string;
  eventDate: string;
  reportDate: string;
  eventType: string;
  patientOutcome: 'death' | 'life_threatening' | 'hospitalization' | 'disability' | 'intervention' | 'other';
  description: string;
  deviceProblem: string;
  reportSource: 'manufacturer' | 'user_facility' | 'voluntary' | 'distributor';
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  agentUsed?: 'genie' | 'knowledge_assistant' | 'supervisor';
  attachments?: {
    type: 'chart' | 'table' | 'report';
    data: any;
  }[];
}

export interface SurveillanceMetrics {
  totalReports: number;
  activeSignals: number;
  criticalEvents: number;
  complianceScore: number;
  reportingTrend: { month: string; count: number; }[];
  topManufacturers: { name: string; reports: number; compliance: number; }[];
  deviceCategories: { category: string; events: number; trend: 'up' | 'down' | 'stable'; }[];
}