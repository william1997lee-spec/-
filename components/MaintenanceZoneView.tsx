
import React from 'react';
import { Zone, MaintenanceData, ZoneMetadata } from '../types';
import { MaintenanceRow } from './MaintenanceRow';
import { ChevronDown, ChevronRight, Wrench, CheckCircle2, User, Clock } from 'lucide-react';

interface Props {
  zone: Zone;
  data: MaintenanceData;
  metadata: ZoneMetadata;
  onUpdate: (zoneId: string, machineId: string, pointId: string, updates: any) => void;
  onBatchUpdate: (zoneId: string, machineId: string, updates: any) => void;
  onMetadataUpdate: (key: keyof ZoneMetadata, value: string) => void;
}

export const MaintenanceZoneView: React.FC<Props> = ({ zone, data, metadata, onUpdate, onBatchUpdate, onMetadataUpdate }) => {
  const [expandedMachines, setExpandedMachines] = React.useState<string[]>(
    zone.machines.map(m => m.id)
  );

  const toggleMachine = (machineId: string) => {
    setExpandedMachines(prev => 
      prev.includes(machineId) 
        ? prev.filter(id => id !== machineId) 
        : [...prev, machineId]
    );
  };

  const handleAllNormal = (e: React.MouseEvent, machineId: string, points: any[]) => {
      e.stopPropagation();
      const updates: any = {};
      points.forEach(p => {
          updates[p.id] = { status: 'Normal', oiled: false, measures: '' };
      });
      onBatchUpdate(zone.id, machineId, updates);
  };

  return (
    <div className="space-y-4 pb-20">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mb-4">
         <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Wrench className="text-warning" />
            {zone.name} 维检表
         </h2>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1">
                    <User size={14} /> 维检人
                </label>
                <input 
                    type="text" 
                    value={metadata.inspectorName || ''}
                    onChange={(e) => onMetadataUpdate('inspectorName', e.target.value)}
                    placeholder="输入姓名"
                    className="block w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:ring-primary focus:border-primary"
                />
            </div>
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1">
                    <Clock size={14} /> 维检时间
                </label>
                <input 
                    type="datetime-local" 
                    value={metadata.inspectionTime || ''}
                    onChange={(e) => onMetadataUpdate('inspectionTime', e.target.value)}
                    className="block w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:ring-primary focus:border-primary"
                />
            </div>
         </div>
      </div>

      {zone.machines.map(machine => {
        const isExpanded = expandedMachines.includes(machine.id);
        const totalPoints = machine.points.length;
        const completedPoints = machine.points.filter(p => {
            const entry = data[zone.id]?.[machine.id]?.[p.id];
            return entry && entry.status !== '';
        }).length;
        const isComplete = totalPoints > 0 && totalPoints === completedPoints;
        const hasIssue = machine.points.some(p => data[zone.id]?.[machine.id]?.[p.id]?.status === 'Abnormal');

        return (
          <div key={machine.id} className={`bg-white rounded-lg shadow-sm border transition-all ${hasIssue ? 'border-l-4 border-l-danger border-slate-200' : (isComplete ? 'border-l-4 border-l-success border-slate-200' : 'border-slate-200')}`}>
            <div
              className="w-full px-4 py-3 flex items-center justify-between bg-white rounded-t-lg hover:bg-slate-50 transition-colors cursor-pointer"
              onClick={() => toggleMachine(machine.id)}
            >
              <div className="flex items-center gap-3">
                {isExpanded ? <ChevronDown size={20} className="text-slate-400" /> : <ChevronRight size={20} className="text-slate-400" />}
                <div className="text-left">
                    <h3 className="font-semibold text-slate-800">{machine.name}</h3>
                    <span className="text-xs text-slate-500">
                        进度: {completedPoints}/{totalPoints}
                        {hasIssue && <span className="ml-2 text-danger font-bold">⚠️ 异常</span>}
                    </span>
                </div>
              </div>

              <button
                  onClick={(e) => handleAllNormal(e, machine.id, machine.points)}
                  className="ml-2 text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-200 hover:bg-emerald-200 font-medium flex items-center gap-1 transition-colors active:scale-95"
              >
                  <CheckCircle2 size={14} />
                  <span className="hidden sm:inline">全部正常</span>
                  <span className="sm:hidden">全对</span>
              </button>
            </div>

            {isExpanded && (
              <div className="px-4 pb-4 pt-0 border-t border-slate-50">
                <div className="mt-2">
                  {machine.points.map(point => (
                    <MaintenanceRow
                      key={point.id}
                      point={point}
                      value={data[zone.id]?.[machine.id]?.[point.id]}
                      onChange={(updates) => onUpdate(zone.id, machine.id, point.id, updates)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
