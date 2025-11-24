
export enum CheckType {
  BINARY = 'BINARY', // Normal / Abnormal
  TEXT = 'TEXT',     // For readings like Voltage/Amps
}

export interface InspectionPoint {
  id: string;
  label: string;
  type: CheckType;
  placeholder?: string;
}

export interface Machine {
  id: string;
  name: string;
  points: InspectionPoint[];
}

export interface Zone {
  id: string;
  name: string;
  machines: Machine[];
}

export interface ZoneMetadata {
  inspectorName: string;
  inspectionTime: string;
}

export interface ZoneMetadataState {
  [zoneId: string]: ZoneMetadata;
}

// Inspection Data Structure
export interface InspectionRecord {
  status: 'Normal' | 'Abnormal' | string;
  remarks: string;
  timestamp?: string; // Date of entry
  resolved?: boolean; // Is the issue resolved?
}

export interface InspectionData {
  [zoneId: string]: {
    [machineId: string]: {
      [pointId: string]: InspectionRecord;
    };
  };
}

// Maintenance Data Structure
export interface MaintenanceRecord {
  status: 'Normal' | 'Abnormal' | '';
  oiled: boolean; // 是否打油
  measures: string; // 措施
  timestamp?: string; // Date of entry
  resolved?: boolean; // Is the issue resolved?
}

export interface MaintenanceData {
  [zoneId: string]: {
    [machineId: string]: {
      [pointId: string]: MaintenanceRecord;
    };
  };
}

export interface AppState {
    inspectorName: string;
    inspectionDate: string;
    inspectionData: InspectionData;
    maintenanceData: MaintenanceData;
}
