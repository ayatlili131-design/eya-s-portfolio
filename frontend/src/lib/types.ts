export type UserRole = 'LEVEL1' | 'LEVEL2' | 'LEVEL3';

export interface AppUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  villageScope?: string;
  programScope?: string;
}

export interface Incident {
  id: string;
  createdBy?: string;
  anonymous: boolean;
  villageId: string;
  incidentType: 'sante' | 'comportement' | 'violence' | 'negligence' | 'autre';
  urgency: 'low' | 'med' | 'high' | 'critical';
  description: string;
  childNameCipher?: string;
  abuserNameCipher?: string;
  childNameMasked?: string;
  abuserNameMasked?: string;
  status: 'pending' | 'in_progress' | 'false' | 'closed';
  severityScore: number;
  criticalKeywords: string[];
  priority: 'green' | 'orange' | 'red';
  created: string;
  updated: string;
}
