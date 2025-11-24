import React from 'react';
import { CheckType, InspectionPoint } from '../types';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface Props {
  point: InspectionPoint;
  value: { status: string; remarks: string } | undefined;
  onChange: (status: string, remarks: string) => void;
}

export const InspectionRow: React.FC<Props> = ({ point, value, onChange }) => {
  const status = value?.status || '';
  const remarks = value?.remarks || '';

  const handleStatusClick = (newStatus: string) => {
    onChange(newStatus, remarks);
  };

  const handleRemarksChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(status, e.target.value);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value, remarks);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-slate-100 last:border-0 gap-2">
      <div className="w-full sm:w-1/3 text-sm font-medium text-slate-700">
        {point.label}
      </div>

      <div className="w-full sm:w-2/3 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
        {point.type === CheckType.BINARY ? (
          <div className="flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              onClick={() => handleStatusClick('Normal')}
              className={`px-4 py-2 text-sm font-medium border rounded-l-lg flex items-center gap-2 transition-colors ${
                status === 'Normal'
                  ? 'bg-success text-white border-success'
                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <CheckCircle size={16} />
              正常
            </button>
            <button
              type="button"
              onClick={() => handleStatusClick('Abnormal')}
              className={`px-4 py-2 text-sm font-medium border-t border-b border-r rounded-r-lg flex items-center gap-2 transition-colors ${
                status === 'Abnormal'
                  ? 'bg-danger text-white border-danger'
                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <AlertTriangle size={16} />
              异常
            </button>
          </div>
        ) : (
          <input
            type="text"
            value={status}
            onChange={handleTextChange}
            placeholder={point.placeholder || '输入数值...'}
            className="block w-full sm:w-40 px-3 py-2 text-sm text-slate-900 border border-slate-300 rounded-lg bg-slate-50 focus:ring-primary focus:border-primary"
          />
        )}

        {/* Remarks field appears if Abnormal OR always visible for simplicity if needed. Here we show it mostly for Abnormal or just general notes */}
        <input
          type="text"
          value={remarks}
          onChange={handleRemarksChange}
          placeholder={status === 'Abnormal' ? "必填: 请描述异常..." : "备注 (可选)"}
          className={`block w-full flex-1 px-3 py-2 text-sm border rounded-lg focus:ring-primary focus:border-primary transition-all ${
            status === 'Abnormal' 
              ? 'bg-red-50 border-red-200 text-red-900 placeholder-red-400' 
              : 'bg-white border-slate-200 text-slate-700 placeholder-slate-400'
          }`}
        />
      </div>
    </div>
  );
};