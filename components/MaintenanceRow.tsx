
import React from 'react';
import { InspectionPoint, MaintenanceRecord } from '../types';
import { CheckCircle, AlertTriangle, Droplet } from 'lucide-react';

interface Props {
  point: InspectionPoint;
  value: MaintenanceRecord | undefined;
  onChange: (updates: Partial<MaintenanceRecord>) => void;
}

export const MaintenanceRow: React.FC<Props> = ({ point, value, onChange }) => {
  const status = value?.status || '';
  const oiled = value?.oiled || false;
  const measures = value?.measures || '';

  const handleStatusClick = (newStatus: 'Normal' | 'Abnormal') => {
    onChange({ status: newStatus });
  };

  const handleOilChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ oiled: e.target.checked });
  };

  const handleMeasuresChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ measures: e.target.value });
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-slate-100 last:border-0 gap-2">
      <div className="w-full sm:w-1/4 text-sm font-medium text-slate-700">
        {point.label}
      </div>

      <div className="w-full sm:w-3/4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {/* Status Toggle */}
        <div className="flex rounded-md shadow-sm shrink-0" role="group">
          <button
            type="button"
            onClick={() => handleStatusClick('Normal')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium border rounded-l-lg flex items-center gap-1 transition-colors ${
              status === 'Normal'
                ? 'bg-success text-white border-success'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <CheckCircle size={14} />
            正常
          </button>
          <button
            type="button"
            onClick={() => handleStatusClick('Abnormal')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium border-t border-b border-r rounded-r-lg flex items-center gap-1 transition-colors ${
              status === 'Abnormal'
                ? 'bg-danger text-white border-danger'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <AlertTriangle size={14} />
            异常
          </button>
        </div>

        {/* Oiled Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-1.5 rounded border border-slate-200 hover:bg-slate-100 shrink-0">
            <input 
                type="checkbox" 
                checked={oiled} 
                onChange={handleOilChange}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
            />
            <span className="text-xs sm:text-sm text-slate-700 flex items-center gap-1">
                <Droplet size={14} className={oiled ? "text-primary fill-primary" : "text-slate-400"} />
                打油
            </span>
        </label>

        {/* Measures Input */}
        <input
          type="text"
          value={measures}
          onChange={handleMeasuresChange}
          placeholder={status === 'Abnormal' ? "必填: 请填写处理措施..." : "措施 (可选)"}
          className={`block w-full flex-1 px-3 py-1.5 text-sm border rounded-lg focus:ring-primary focus:border-primary transition-all ${
            status === 'Abnormal' 
              ? 'bg-red-50 border-red-200 text-red-900 placeholder-red-400' 
              : 'bg-white border-slate-200 text-slate-700 placeholder-slate-400'
          }`}
        />
      </div>
    </div>
  );
};
