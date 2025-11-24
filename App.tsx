
import React, { useState, useEffect, useRef } from 'react';
import { INSPECTION_ZONES, MAINTENANCE_ZONES } from './constants';
import { ZoneView } from './components/ZoneView';
import { MaintenanceZoneView } from './components/MaintenanceZoneView';
import { DashboardView } from './components/DashboardView';
import { InspectionData, MaintenanceData, ZoneMetadataState, ZoneMetadata } from './types';
import { ClipboardCheck, Download, Menu, X, Wrench, FileText, LayoutDashboard, Calendar, ChevronLeft, ChevronRight, History } from 'lucide-react';

type AppMode = 'inspection' | 'maintenance' | 'dashboard';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('inspection');
  
  // Date Management
  const todayStr = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [dateStatusMap, setDateStatusMap] = useState<Record<string, boolean>>({}); // true = has unresolved issues
  
  // Initialize with first zone of each type
  const [activeInspectZoneId, setActiveInspectZoneId] = useState<string>(INSPECTION_ZONES[0].id);
  const [activeMaintZoneId, setActiveMaintZoneId] = useState<string>(MAINTENANCE_ZONES[0].id);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  
  // Data State
  const [inspectionData, setInspectionData] = useState<InspectionData>({});
  const [maintenanceData, setMaintenanceData] = useState<MaintenanceData>({});
  
  // Metadata State (Inspector & Time per zone)
  const [inspectMeta, setInspectMeta] = useState<ZoneMetadataState>({});
  const [maintMeta, setMaintMeta] = useState<ZoneMetadataState>({});

  // --- PERSISTENCE LOGIC (LocalStorage) ---

  // Helper to check for unresolved issues in a dataset
  const checkForUnresolved = (inspectData: any, maintData: any) => {
      let hasUnresolved = false;

      const check = (records: any) => {
          if (!records) return;
          for (const zoneId in records) {
              for (const machineId in records[zoneId]) {
                  for (const pointId in records[zoneId][machineId]) {
                      const entry = records[zoneId][machineId][pointId];
                      // If abnormal and NOT resolved (undefined or false)
                      if (entry.status === 'Abnormal' && !entry.resolved) {
                          hasUnresolved = true;
                      }
                  }
              }
          }
      };

      check(inspectData);
      if (!hasUnresolved) check(maintData);
      return hasUnresolved;
  };

  // 1. Load Available Dates and Statuses on Mount
  useEffect(() => {
    const dates: string[] = [];
    const statusMap: Record<string, boolean> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('fg_report_')) {
        const dateStr = key.replace('fg_report_', '');
        dates.push(dateStr);

        // Peek into data to check status
        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const parsed = JSON.parse(raw);
                let iData = {};
                let mData = {};
                
                if (parsed.data) {
                    iData = parsed.data.inspection?.records || {};
                    mData = parsed.data.maintenance?.records || {};
                } else {
                    iData = parsed.inspectionData || {};
                    mData = parsed.maintenanceData || {};
                }
                
                statusMap[dateStr] = checkForUnresolved(iData, mData);
            }
        } catch (e) {
            console.error("Error scanning date", dateStr);
        }
      }
    }
    setAvailableDates(dates.sort().reverse());
    setDateStatusMap(statusMap);
  }, [inspectionData, maintenanceData]); // Re-scan when data updates to catch new saves and status changes

  // 2. Load Data when Date Changes
  useEffect(() => {
    const storageKey = `fg_report_${selectedDate}`;
    const savedData = localStorage.getItem(storageKey);

    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Support both new structure and potential legacy structure imports
        if (parsed.data) {
            setInspectionData(parsed.data.inspection?.records || {});
            setInspectMeta(parsed.data.inspection?.meta || {});
            setMaintenanceData(parsed.data.maintenance?.records || {});
            setMaintMeta(parsed.data.maintenance?.meta || {});
        } else {
            // Fallback if structure is flat (older versions)
            setInspectionData(parsed.inspectionData || {});
            setMaintenanceData(parsed.maintenanceData || {});
            setInspectMeta(parsed.inspectMeta || {});
            setMaintMeta(parsed.maintMeta || {});
        }
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    } else {
      // No data for this date, reset to empty
      setInspectionData({});
      setMaintenanceData({});
      setInspectMeta({});
      setMaintMeta({});
    }
  }, [selectedDate]);

  // 3. Auto-Save Data when Content Changes
  useEffect(() => {
    // Don't save empty initial states if they are truly empty to avoid cluttering storage
    // But we do need to save if the user cleared a form. 
    // Simple check: only save if we have keys or if currently editing today (to init)
    const hasData = Object.keys(inspectionData).length > 0 || Object.keys(maintenanceData).length > 0;
    
    if (hasData || selectedDate === todayStr) {
        const storageKey = `fg_report_${selectedDate}`;
        const dataToSave = {
            appName: "FactoryGuard",
            version: "1.1",
            savedAt: new Date().toISOString(),
            data: {
                inspection: { meta: inspectMeta, records: inspectionData },
                maintenance: { meta: maintMeta, records: maintenanceData }
            }
        };
        localStorage.setItem(storageKey, JSON.stringify(dataToSave));
    }
  }, [inspectionData, maintenanceData, inspectMeta, maintMeta, selectedDate, todayStr]);


  // --- HANDLERS ---

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedDate(e.target.value);
      setIsSidebarOpen(false);
  };

  const handleInspectUpdate = (zoneId: string, machineId: string, pointId: string, status: string, remarks: string) => {
    setInspectionData(prev => ({
      ...prev,
      [zoneId]: {
        ...(prev[zoneId] || {}),
        [machineId]: {
          ...(prev[zoneId]?.[machineId] || {}),
          [pointId]: { 
            status, 
            remarks,
            timestamp: new Date().toISOString(),
            resolved: status === 'Abnormal' ? false : undefined
          }
        }
      }
    }));
  };

  const handleInspectBatch = (zoneId: string, machineId: string, updates: Record<string, { status: string; remarks: string }>) => {
    const timestamp = new Date().toISOString();
    const timestampedUpdates: any = {};
    Object.keys(updates).forEach(key => {
        timestampedUpdates[key] = { ...updates[key], timestamp, resolved: undefined };
    });

    setInspectionData(prev => ({
      ...prev,
      [zoneId]: {
        ...(prev[zoneId] || {}),
        [machineId]: {
          ...(prev[zoneId]?.[machineId] || {}),
          ...timestampedUpdates
        }
      }
    }));
  };

  const handleInspectMetaUpdate = (zoneId: string, key: keyof ZoneMetadata, value: string) => {
      setInspectMeta(prev => ({
          ...prev,
          [zoneId]: {
              ...(prev[zoneId] || { inspectorName: '', inspectionTime: '' }),
              [key]: value
          }
      }));
  };

  const handleMaintUpdate = (zoneId: string, machineId: string, pointId: string, updates: any) => {
    setMaintenanceData(prev => ({
      ...prev,
      [zoneId]: {
        ...(prev[zoneId] || {}),
        [machineId]: {
          ...(prev[zoneId]?.[machineId] || {}),
          [pointId]: {
            ...(prev[zoneId]?.[machineId]?.[pointId] || { status: '', oiled: false, measures: '' }),
            ...updates,
            timestamp: new Date().toISOString(),
            resolved: (updates.status === 'Abnormal') ? false : (updates.status === 'Normal' ? undefined : prev[zoneId]?.[machineId]?.[pointId]?.resolved)
          }
        }
      }
    }));
  };

  const handleMaintBatch = (zoneId: string, machineId: string, updates: any) => {
      const timestamp = new Date().toISOString();
      const timestampedUpdates: any = {};
      Object.keys(updates).forEach(key => {
          timestampedUpdates[key] = { ...updates[key], timestamp, resolved: undefined };
      });

      setMaintenanceData(prev => ({
        ...prev,
        [zoneId]: {
          ...(prev[zoneId] || {}),
          [machineId]: {
            ...(prev[zoneId]?.[machineId] || {}),
            ...timestampedUpdates
          }
        }
      }));
  };

  const handleMaintMetaUpdate = (zoneId: string, key: keyof ZoneMetadata, value: string) => {
      setMaintMeta(prev => ({
          ...prev,
          [zoneId]: {
              ...(prev[zoneId] || { inspectorName: '', inspectionTime: '' }),
              [key]: value
          }
      }));
  };

  const handleResolve = (type: 'inspection' | 'maintenance', zoneId: string, machineId: string, pointId: string, resolved: boolean) => {
      const updateFunc = type === 'inspection' ? setInspectionData : setMaintenanceData;
      
      updateFunc((prev: any) => ({
          ...prev,
          [zoneId]: {
              ...prev[zoneId],
              [machineId]: {
                  ...prev[zoneId][machineId],
                  [pointId]: {
                      ...prev[zoneId][machineId][pointId],
                      resolved
                  }
              }
          }
      }));
  };

  // --- EXPORT / IMPORT ---
  const handleDownload = () => {
    const exportData = {
      appName: "FactoryGuard",
      version: "1.1",
      exportDate: new Date().toISOString(),
      reportDate: selectedDate,
      data: {
          inspection: { meta: inspectMeta, records: inspectionData },
          maintenance: { meta: maintMeta, records: maintenanceData }
      }
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Factory_Report_${selectedDate}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleHistoryImport = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
          try {
              const json = JSON.parse(e.target?.result as string);
              if (json.appName === "FactoryGuard" && json.data) {
                  // If imported file has a reportDate, assume we want to view that date
                  if (json.reportDate) {
                      setSelectedDate(json.reportDate);
                      // Data loading will be handled by useEffect, but we need to ensure 
                      // localStorage is updated with this imported data so useEffect picks it up
                      localStorage.setItem(`fg_report_${json.reportDate}`, JSON.stringify(json));
                  } else {
                      // Fallback for files without reportDate, just load into current view
                      setInspectMeta(json.data.inspection?.meta || {});
                      setInspectionData(json.data.inspection?.records || {});
                      setMaintMeta(json.data.maintenance?.meta || {});
                      setMaintenanceData(json.data.maintenance?.records || {});
                  }
                  alert("导入成功！");
              } else {
                  alert("文件格式不正确");
              }
          } catch (err) {
              console.error(err);
              alert("导入失败，文件可能已损坏");
          }
      };
      reader.readAsText(file);
      if (event.target) event.target.value = '';
  };

  const currentZones = mode === 'inspection' ? INSPECTION_ZONES : MAINTENANCE_ZONES;
  const activeZoneId = mode === 'inspection' ? activeInspectZoneId : activeMaintZoneId;
  const setActiveZoneId = mode === 'inspection' ? setActiveInspectZoneId : setActiveMaintZoneId;
  
  const currentZone = currentZones.find(z => z.id === activeZoneId) || currentZones[0];

  const NavItem = ({ zone, onClick }: { zone: typeof currentZones[0], onClick: () => void }) => {
      const dataStore = mode === 'inspection' ? inspectionData : maintenanceData;
      const hasData = dataStore[zone.id] !== undefined;
      const hasIssues = hasData && JSON.stringify(dataStore[zone.id]).includes('"status":"Abnormal"');
      
      return (
        <button
            onClick={onClick}
            className={`w-full text-left px-4 py-3 rounded-lg mb-1 transition-all flex items-center justify-between ${
                activeZoneId === zone.id
                ? 'bg-primary text-white shadow-md'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
            <span className="font-medium truncate">{zone.name}</span>
            <div className="flex items-center">
                {hasIssues && <span className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse"></span>}
                {!hasIssues && hasData && <span className="w-2 h-2 rounded-full bg-green-400 mr-2"></span>}
            </div>
        </button>
      );
  };

  const isHistoryView = selectedDate !== todayStr;
  const currentDayHasUnresolved = dateStatusMap[selectedDate] === true;

  return (
    <div className="min-h-screen flex bg-slate-50 flex-col lg:flex-row">
      {/* Hidden File Input for Import */}
      <input 
        type="file" 
        ref={fileInputRef}
        style={{ display: 'none' }} 
        accept=".json" 
        onChange={handleHistoryImport}
      />

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-300 ease-in-out flex flex-col
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 text-primary font-bold text-xl">
                <ClipboardCheck />
                <span>FactoryGuard</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
                <X />
            </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
            {/* Date Picker Section */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Calendar size={14}/> 日期选择
                </label>
                <input 
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    max={todayStr}
                    className={`w-full px-3 py-2 text-sm border rounded-md focus:ring-primary focus:border-primary transition-colors
                        ${currentDayHasUnresolved 
                            ? 'bg-red-50 border-red-300 text-red-900 font-medium' 
                            : (isHistoryView ? 'bg-amber-50 border-amber-300 text-amber-900 font-bold' : 'border-slate-300')
                        }
                    `}
                />
                {isHistoryView && (
                    <button 
                        onClick={() => setSelectedDate(todayStr)}
                        className="mt-2 text-xs text-primary hover:underline w-full text-center"
                    >
                        返回今日 ({todayStr})
                    </button>
                )}
            </div>

            {/* Mode Switcher */}
            <div className="p-4 space-y-2">
                <button 
                    onClick={() => setMode('dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-lg transition-all ${mode === 'dashboard' ? 'bg-indigo-600 text-white shadow-md' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}
                >
                    <LayoutDashboard size={18} />
                    异常看板
                </button>

                <div className="grid grid-cols-2 gap-2 mt-2">
                    <button 
                        onClick={() => setMode('inspection')}
                        className={`flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all border ${mode === 'inspection' ? 'bg-primary border-primary text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                        <FileText size={16} />
                        日常巡检
                    </button>
                    <button 
                        onClick={() => setMode('maintenance')}
                        className={`flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all border ${mode === 'maintenance' ? 'bg-warning border-warning text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Wrench size={16} />
                        设备维检
                    </button>
                </div>
            </div>

            {mode !== 'dashboard' && (
                <div className="p-4 pt-0">
                    <div className="space-y-1">
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                            {mode === 'inspection' ? '巡检区域' : '维检区域'}
                        </label>
                        {currentZones.map(zone => (
                            <NavItem 
                                key={zone.id} 
                                zone={zone} 
                                onClick={() => {
                                    setActiveZoneId(zone.id);
                                    setIsSidebarOpen(false);
                                }} 
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Recent History List */}
            {availableDates.length > 0 && (
                <div className="p-4 border-t border-slate-100">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <History size={14}/> 最近记录
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {availableDates.slice(0, 5).map(date => {
                            const hasUnresolved = dateStatusMap[date];
                            const isSelected = selectedDate === date;
                            
                            let baseClass = 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50';
                            if (hasUnresolved) {
                                baseClass = 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 hover:border-red-300';
                            } else {
                                baseClass = 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300';
                            }

                            if (isSelected) {
                                baseClass = 'bg-slate-800 text-white border-slate-800 shadow-sm';
                            }

                            return (
                                <button
                                    key={date}
                                    onClick={() => {
                                        setSelectedDate(date);
                                        setIsSidebarOpen(false);
                                    }}
                                    className={`text-xs px-2 py-1 rounded border transition-all font-medium ${baseClass}`}
                                    title={hasUnresolved ? "有未解决异常" : "正常/已解决"}
                                >
                                    {date.slice(5)}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto flex flex-col relative">
        {/* Top Bar (Mobile Only) */}
        <header className="lg:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-3">
                <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600">
                    <Menu />
                </button>
                <h1 className="font-bold text-slate-800 truncate">
                    {mode === 'dashboard' ? '异常看板' : currentZone.name}
                </h1>
            </div>
            <div className={`text-xs font-mono px-2 py-1 rounded ${currentDayHasUnresolved ? 'bg-red-100 text-red-800' : 'bg-slate-100'}`}>
                {selectedDate}
            </div>
        </header>

        {/* History Mode Banner */}
        {isHistoryView && (
            <div className="bg-amber-100 text-amber-900 px-4 py-3 text-center text-sm font-bold border-b border-amber-200 shadow-sm z-20 flex justify-between items-center">
                <span className="flex items-center gap-2">
                    <Calendar size={16} />
                    当前正在查看/编辑历史记录: <span className="underline text-lg">{selectedDate}</span>
                </span>
                <button 
                    onClick={() => setSelectedDate(todayStr)}
                    className="bg-white/50 hover:bg-white px-3 py-1 rounded text-amber-900 text-xs border border-amber-300 transition-colors"
                >
                    返回今日
                </button>
            </div>
        )}

        {/* Content Area */}
        <div className="p-4 lg:p-8 max-w-5xl mx-auto w-full">
            {mode === 'dashboard' && (
                <DashboardView 
                    inspectionData={inspectionData}
                    maintenanceData={maintenanceData}
                    inspectZones={INSPECTION_ZONES}
                    maintZones={MAINTENANCE_ZONES}
                    onResolve={handleResolve}
                    onImportHistory={() => fileInputRef.current?.click()}
                />
            )}
            
            {mode === 'inspection' && (
                <ZoneView 
                    zone={currentZone} 
                    data={inspectionData}
                    metadata={inspectMeta[currentZone.id] || { inspectorName: '', inspectionTime: '' }}
                    onUpdate={handleInspectUpdate}
                    onBatchUpdate={handleInspectBatch}
                    onMetadataUpdate={(key, value) => handleInspectMetaUpdate(currentZone.id, key, value)}
                />
            )}
            
            {mode === 'maintenance' && (
                <MaintenanceZoneView
                    zone={currentZone}
                    data={maintenanceData}
                    metadata={maintMeta[currentZone.id] || { inspectorName: '', inspectionTime: '' }}
                    onUpdate={handleMaintUpdate}
                    onBatchUpdate={handleMaintBatch}
                    onMetadataUpdate={(key, value) => handleMaintMetaUpdate(currentZone.id, key, value)}
                />
            )}
        </div>

        {/* Floating Action Button / Footer Action */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 lg:pl-72 flex items-center justify-end z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 bg-primary hover:bg-sky-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg shadow-sky-200 active:scale-95 transition-all w-full sm:w-auto"
            >
                <Download size={20} />
                导出 {selectedDate} 数据
            </button>
        </div>
      </main>
    </div>
  );
};

export default App;
