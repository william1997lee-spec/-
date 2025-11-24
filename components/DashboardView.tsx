
import React from 'react';
import { InspectionData, MaintenanceData, Zone } from '../types';
import { AlertTriangle, Wrench, CheckCircle2, BarChart3, MapPin, ClipboardList, Upload, Clock, CheckSquare, Square } from 'lucide-react';

interface Props {
  inspectionData: InspectionData;
  maintenanceData: MaintenanceData;
  inspectZones: Zone[];
  maintZones: Zone[];
  onResolve: (type: 'inspection' | 'maintenance', zoneId: string, machineId: string, pointId: string, resolved: boolean) => void;
  onImportHistory: () => void;
}

interface IssueItem {
    zoneId: string;
    machineId: string;
    pointId: string;
    zone: string;
    machine: string;
    point: string;
    details: string;
    timestamp?: string;
    resolved?: boolean;
    type: 'inspection' | 'maintenance';
}

export const DashboardView: React.FC<Props> = ({ 
  inspectionData, 
  maintenanceData,
  inspectZones,
  maintZones,
  onResolve,
  onImportHistory
}) => {

  // --- 1. Aggregation Logic ---

  // Helper to flatten inspection issues
  const getInspectionIssues = (): IssueItem[] => {
    const issues: IssueItem[] = [];
    
    inspectZones.forEach(zone => {
      const zoneData = inspectionData[zone.id];
      if (!zoneData) return;
      
      zone.machines.forEach(machine => {
        const machineData = zoneData[machine.id];
        if (!machineData) return;
        
        machine.points.forEach(point => {
          const entry = machineData[point.id];
          if (entry && entry.status === 'Abnormal') {
            issues.push({
              zoneId: zone.id,
              machineId: machine.id,
              pointId: point.id,
              zone: zone.name,
              machine: machine.name,
              point: point.label,
              details: entry.remarks,
              timestamp: entry.timestamp,
              resolved: entry.resolved,
              type: 'inspection'
            });
          }
        });
      });
    });
    return issues;
  };

  // Helper to flatten maintenance issues
  const getMaintenanceIssues = (): IssueItem[] => {
    const issues: IssueItem[] = [];
    
    maintZones.forEach(zone => {
      const zoneData = maintenanceData[zone.id];
      if (!zoneData) return;
      
      zone.machines.forEach(machine => {
        const machineData = zoneData[machine.id];
        if (!machineData) return;
        
        machine.points.forEach(point => {
          const entry = machineData[point.id];
          if (entry && entry.status === 'Abnormal') {
            issues.push({
              zoneId: zone.id,
              machineId: machine.id,
              pointId: point.id,
              zone: zone.name,
              machine: machine.name,
              point: point.label,
              details: entry.measures || '未填写措施',
              timestamp: entry.timestamp,
              resolved: entry.resolved,
              type: 'maintenance'
            });
          }
        });
      });
    });
    return issues;
  };

  const inspectIssues = getInspectionIssues();
  const maintIssues = getMaintenanceIssues();
  const totalIssues = inspectIssues.length + maintIssues.length;
  const unresolvedCount = [...inspectIssues, ...maintIssues].filter(i => !i.resolved).length;

  // Group by Zone for the Chart
  const issuesByZone: Record<string, number> = {};
  [...inspectIssues, ...maintIssues].forEach(issue => {
    issuesByZone[issue.zone] = (issuesByZone[issue.zone] || 0) + 1;
  });

  const maxZoneCount = Math.max(...Object.values(issuesByZone), 1);

  const renderIssueCard = (issue: IssueItem) => {
      return (
        <div key={`${issue.type}-${issue.zoneId}-${issue.machineId}-${issue.pointId}`} className={`p-4 transition-all border-b border-slate-100 last:border-0 ${issue.resolved ? 'bg-slate-50 opacity-75' : 'bg-white hover:bg-red-50'}`}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className={`font-semibold text-sm mr-2 ${issue.resolved ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                        {issue.machine}
                    </span>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                        {issue.zone}
                    </span>
                </div>
                <button 
                    onClick={() => onResolve(issue.type, issue.zoneId, issue.machineId, issue.pointId, !issue.resolved)}
                    className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded transition-colors ${issue.resolved ? 'text-green-600 bg-green-50 hover:bg-green-100' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
                >
                    {issue.resolved ? <CheckSquare size={16} /> : <Square size={16} />}
                    {issue.resolved ? '已解决' : '标记解决'}
                </button>
            </div>
            
            <div className="flex flex-col gap-1">
                <div className={`text-sm font-medium flex items-center gap-1 ${issue.resolved ? 'text-slate-400' : 'text-danger'}`}>
                    <AlertTriangle size={14} />
                    {issue.point}: 异常
                </div>
                
                {issue.details && (
                    <div className={`text-xs p-2 rounded border mt-1 ${issue.resolved ? 'bg-slate-100 text-slate-400 border-slate-200' : (issue.type === 'inspection' ? 'bg-slate-50 text-slate-600 border-slate-200' : 'bg-yellow-50 text-slate-700 border-yellow-100')}`}>
                        <span className="font-bold">{issue.type === 'inspection' ? '备注:' : '措施:'}</span> {issue.details}
                    </div>
                )}

                {issue.timestamp && (
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                        <Clock size={12} />
                        {new Date(issue.timestamp).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                    </div>
                )}
            </div>
        </div>
      );
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-2">
            <BarChart3 className="text-primary" />
            异常看板 (Dashboard)
            </h2>
            <p className="text-slate-500 text-sm">实时监控与历史回溯</p>
        </div>
        <button 
            onClick={onImportHistory}
            className="flex items-center gap-2 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 text-sm font-medium shadow-sm transition-colors"
        >
            <Upload size={16} />
            导入历史记录 (JSON)
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between relative overflow-hidden">
          <div className="z-10">
            <p className="text-sm font-medium text-slate-500 uppercase">待解决异常</p>
            <h3 className={`text-3xl font-bold ${unresolvedCount > 0 ? 'text-danger' : 'text-success'}`}>{unresolvedCount}</h3>
            <p className="text-xs text-slate-400 mt-1">总计: {totalIssues}</p>
          </div>
          <div className={`p-3 rounded-full z-10 ${unresolvedCount > 0 ? 'bg-red-50 text-danger' : 'bg-green-50 text-success'}`}>
            {unresolvedCount > 0 ? <AlertTriangle size={24} /> : <CheckCircle2 size={24} />}
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase">巡检异常</p>
            <h3 className="text-3xl font-bold text-slate-800">{inspectIssues.length}</h3>
          </div>
          <div className="p-3 rounded-full bg-blue-50 text-primary">
            <ClipboardList size={24} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase">维检异常</p>
            <h3 className="text-3xl font-bold text-slate-800">{maintIssues.length}</h3>
          </div>
          <div className="p-3 rounded-full bg-amber-50 text-warning">
            <Wrench size={24} />
          </div>
        </div>
      </div>

      {/* Zone Chart (Simple CSS Bar Chart) */}
      {totalIssues > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <MapPin size={18} />
            区域分布
          </h3>
          <div className="space-y-3">
            {Object.entries(issuesByZone).map(([zoneName, count]) => (
              <div key={zoneName} className="flex items-center gap-4">
                <div className="w-24 text-sm text-slate-600 truncate text-right">{zoneName}</div>
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-danger rounded-full transition-all duration-500"
                    style={{ width: `${(count / maxZoneCount) * 100}%` }}
                  ></div>
                </div>
                <div className="w-8 text-sm font-bold text-slate-700">{count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Issues List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Inspection Issues */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <ClipboardList size={18} className="text-primary" />
              巡检异常详情
            </h3>
            <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full">{inspectIssues.length}</span>
          </div>
          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto flex-1">
            {inspectIssues.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">无异常记录</div>
            ) : (
              inspectIssues.map(renderIssueCard)
            )}
          </div>
        </div>

        {/* Maintenance Issues */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Wrench size={18} className="text-warning" />
              维检异常详情
            </h3>
            <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full">{maintIssues.length}</span>
          </div>
          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto flex-1">
            {maintIssues.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">无异常记录</div>
            ) : (
              maintIssues.map(renderIssueCard)
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
