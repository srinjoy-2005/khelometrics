import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportFunctionality = ({ sessionData, analysisData, annotations }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportType, setExportType] = useState('complete');
  const [selectedSections, setSelectedSections] = useState([
    'overview', 'metrics', 'analysis', 'annotations', 'recommendations'
  ]);
  const [dateRange, setDateRange] = useState('current');
  const [includeVisualizations, setIncludeVisualizations] = useState(true);
  const [includeRawData, setIncludeRawData] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const exportFormats = [
    { value: 'pdf', label: 'PDF Report', icon: 'FileText', description: 'Comprehensive visual report' },
    { value: 'csv', label: 'CSV Data', icon: 'Database', description: 'Raw analytical data' },
    { value: 'json', label: 'JSON Export', icon: 'Code', description: 'Structured data format' },
    { value: 'xlsx', label: 'Excel Spreadsheet', icon: 'Sheet', description: 'Tabular analysis data' },
    { value: 'video', label: 'Video Summary', icon: 'Video', description: 'Annotated session replay' }
  ];

  const exportTypes = [
    { value: 'complete', label: 'Complete Analysis', description: 'All data and visualizations' },
    { value: 'summary', label: 'Executive Summary', description: 'Key insights and metrics only' },
    { value: 'technical', label: 'Technical Report', description: 'Detailed technical analysis' },
    { value: 'custom', label: 'Custom Selection', description: 'Choose specific sections' }
  ];

  const reportSections = [
    { id: 'overview', label: 'Session Overview', icon: 'BarChart3', description: 'Basic session information and statistics' },
    { id: 'metrics', label: 'Performance Metrics', icon: 'Target', description: 'Confidence scores and accuracy data' },
    { id: 'analysis', label: 'Movement Analysis', icon: 'Activity', description: 'Body part breakdown and joint angles' },
    { id: 'comparison', label: 'Session Comparison', icon: 'GitCompare', description: 'Comparison with previous sessions' },
    { id: 'annotations', label: 'Annotations & Notes', icon: 'MessageSquare', description: 'User annotations and observations' },
    { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb', description: 'Improvement suggestions' },
    { id: 'visualizations', label: '3D Visualizations', icon: 'Box', description: 'Pose visualization snapshots' },
    { id: 'rawdata', label: 'Raw Data', icon: 'Database', description: 'Complete keypoint and tracking data' }
  ];

  const dateRangeOptions = [
    { value: 'current', label: 'Current Session Only' },
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'custom', label: 'Custom Date Range' }
  ];

  const handleSectionToggle = (sectionId) => {
    setSelectedSections(prev => 
      prev?.includes(sectionId) 
        ? prev?.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);

    // Simulate export progress
    const progressSteps = [
      { step: 'Preparing data...', progress: 20 },
      { step: 'Generating visualizations...', progress: 40 },
      { step: 'Creating report...', progress: 60 },
      { step: 'Formatting content...', progress: 80 },
      { step: 'Finalizing export...', progress: 100 }
    ];

    for (const { step, progress } of progressSteps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setExportProgress(progress);
    }

    // Simulate file download
    const fileName = `pose-analysis-${exportFormat}-${Date.now()}.${exportFormat}`;
    console.log(`Exporting ${fileName} with sections:`, selectedSections);
    
    setIsExporting(false);
    setExportProgress(0);
  };

  const getEstimatedFileSize = () => {
    let baseSize = 2; // MB
    if (includeVisualizations) baseSize += 5;
    if (includeRawData) baseSize += 10;
    if (exportFormat === 'video') baseSize += 50;
    return `~${baseSize}MB`;
  };

  const getEstimatedTime = () => {
    let baseTime = 30; // seconds
    if (includeVisualizations) baseTime += 45;
    if (includeRawData) baseTime += 60;
    if (exportFormat === 'video') baseTime += 120;
    return `~${Math.round(baseTime / 60)}min`;
  };

  return (
    <div className="space-y-6">
      {/* Export Configuration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Export Analysis</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Download" size={20} className="text-primary" />
            <span className="text-sm text-muted-foreground">Generate Reports</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Format Selection */}
          <div className="space-y-4">
            <h4 className="text-md font-semibold text-foreground">Export Format</h4>
            <div className="space-y-3">
              {exportFormats?.map((format) => (
                <div
                  key={format?.value}
                  onClick={() => setExportFormat(format?.value)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    exportFormat === format?.value
                      ? 'border-primary bg-primary/10' :'border-border bg-card hover:border-muted-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={format?.icon} size={20} className={exportFormat === format?.value ? 'text-primary' : 'text-muted-foreground'} />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{format?.label}</p>
                      <p className="text-sm text-muted-foreground">{format?.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Type Selection */}
          <div className="space-y-4">
            <h4 className="text-md font-semibold text-foreground">Report Type</h4>
            <div className="space-y-3">
              {exportTypes?.map((type) => (
                <div
                  key={type?.value}
                  onClick={() => setExportType(type?.value)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    exportType === type?.value
                      ? 'border-primary bg-primary/10' :'border-border bg-card hover:border-muted-foreground'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">{type?.label}</p>
                    <p className="text-sm text-muted-foreground">{type?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-border">
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange}
          />
          
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Additional Options</label>
            <div className="space-y-2">
              <Checkbox
                label="Include 3D Visualizations"
                checked={includeVisualizations}
                onChange={(e) => setIncludeVisualizations(e?.target?.checked)}
                description="Add pose visualization snapshots"
              />
              <Checkbox
                label="Include Raw Data"
                checked={includeRawData}
                onChange={(e) => setIncludeRawData(e?.target?.checked)}
                description="Export complete keypoint coordinates"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Section Selection (Custom Type) */}
      {exportType === 'custom' && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h4 className="text-md font-semibold text-foreground mb-4">Select Report Sections</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportSections?.map((section) => (
              <div key={section?.id} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                <Checkbox
                  checked={selectedSections?.includes(section?.id)}
                  onChange={() => handleSectionToggle(section?.id)}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={section?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{section?.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{section?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Export Summary & Action */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-semibold text-foreground">Export Summary</h4>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Size: {getEstimatedFileSize()}</span>
            <span>Time: {getEstimatedTime()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-muted rounded-lg text-center">
            <Icon name="FileText" size={24} className="text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">Format</p>
            <p className="text-xs text-muted-foreground uppercase">{exportFormat}</p>
          </div>
          <div className="p-4 bg-muted rounded-lg text-center">
            <Icon name="Layers" size={24} className="text-success mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">Sections</p>
            <p className="text-xs text-muted-foreground">{selectedSections?.length} selected</p>
          </div>
          <div className="p-4 bg-muted rounded-lg text-center">
            <Icon name="Calendar" size={24} className="text-accent mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">Range</p>
            <p className="text-xs text-muted-foreground capitalize">{dateRange?.replace('_', ' ')}</p>
          </div>
        </div>

        {/* Export Progress */}
        {isExporting && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Exporting...</span>
              <span className="text-sm text-muted-foreground">{exportProgress}%</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${exportProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Eye">
              Preview
            </Button>
            <Button variant="ghost" size="sm" iconName="Settings">
              Advanced
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Save">
              Save Template
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="Download"
              onClick={handleExport}
              disabled={isExporting || selectedSections?.length === 0}
              loading={isExporting}
            >
              {isExporting ? 'Exporting...' : 'Export Report'}
            </Button>
          </div>
        </div>
      </div>
      {/* Recent Exports */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-semibold text-foreground">Recent Exports</h4>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>

        <div className="space-y-3">
          {[
            { name: 'Complete Analysis Report.pdf', date: '2025-01-06 10:30', size: '8.2 MB', status: 'completed' },
            { name: 'Session Data Export.csv', date: '2025-01-06 09:15', size: '2.1 MB', status: 'completed' },
            { name: 'Technical Analysis.xlsx', date: '2025-01-05 16:45', size: '5.7 MB', status: 'completed' },
            { name: 'Video Summary.mp4', date: '2025-01-05 14:20', size: '45.3 MB', status: 'completed' }
          ]?.map((export_, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{export_?.name}</p>
                  <p className="text-xs text-muted-foreground">{export_?.date} • {export_?.size}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs px-2 py-1 bg-success text-success-foreground rounded-full">
                  {export_?.status}
                </span>
                <Button variant="ghost" size="xs" iconName="Download" />
                <Button variant="ghost" size="xs" iconName="Share2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExportFunctionality;