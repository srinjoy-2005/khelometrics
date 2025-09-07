import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportSettings = ({ settings, onSettingsChange }) => {
  const [exportHistory, setExportHistory] = useState([
    {
      id: 1,
      filename: 'pose_session_2025_01_06_143022.mp4',
      format: 'MP4',
      size: '45.2 MB',
      duration: '2:34',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 2,
      filename: 'pose_data_analysis.json',
      format: 'JSON',
      size: '1.8 MB',
      duration: 'N/A',
      timestamp: new Date(Date.now() - 7200000)
    },
    {
      id: 3,
      filename: 'keypoints_export_batch.csv',
      format: 'CSV',
      size: '892 KB',
      duration: 'N/A',
      timestamp: new Date(Date.now() - 10800000)
    }
  ]);

  const videoFormatOptions = [
    { value: 'mp4', label: 'MP4 (H.264)', description: 'Universal compatibility, good compression' },
    { value: 'webm', label: 'WebM (VP9)', description: 'Web-optimized, excellent compression' },
    { value: 'avi', label: 'AVI (Uncompressed)', description: 'High quality, large file size' },
    { value: 'mov', label: 'MOV (QuickTime)', description: 'Apple ecosystem, high quality' }
  ];

  const dataFormatOptions = [
    { value: 'json', label: 'JSON', description: 'Human-readable, web-friendly' },
    { value: 'csv', label: 'CSV', description: 'Spreadsheet compatible' },
    { value: 'xml', label: 'XML', description: 'Structured markup format' },
    { value: 'binary', label: 'Binary', description: 'Compact, fast processing' }
  ];

  const qualityOptions = [
    { value: 'low', label: 'Low (480p)', description: 'Smaller files, basic quality' },
    { value: 'medium', label: 'Medium (720p)', description: 'Balanced size and quality' },
    { value: 'high', label: 'High (1080p)', description: 'High quality, larger files' },
    { value: 'ultra', label: 'Ultra (4K)', description: 'Maximum quality, very large files' }
  ];

  const compressionOptions = [
    { value: 'none', label: 'No Compression', description: 'Original quality, largest files' },
    { value: 'lossless', label: 'Lossless', description: 'Perfect quality, moderate compression' },
    { value: 'balanced', label: 'Balanced', description: 'Good quality, reasonable file size' },
    { value: 'aggressive', label: 'Aggressive', description: 'Smaller files, some quality loss' }
  ];

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: parseFloat(value)
    });
  };

  const generateFilename = () => {
    const now = new Date();
    const timestamp = now?.toISOString()?.replace(/[:.]/g, '')?.slice(0, 15);
    const template = settings?.filenameTemplate?.replace('{timestamp}', timestamp)?.replace('{date}', now?.toISOString()?.slice(0, 10))?.replace('{time}', now?.toTimeString()?.slice(0, 8)?.replace(/:/g, ''))?.replace('{session}', 'session_001');
    
    return template;
  };

  const exportData = (format) => {
    const filename = generateFilename() + '.' + format;
    // Simulate export
    console.log(`Exporting as ${format}: ${filename}`);
    
    // Add to export history
    const newExport = {
      id: exportHistory?.length + 1,
      filename: filename,
      format: format?.toUpperCase(),
      size: Math.random() > 0.5 ? `${(Math.random() * 50 + 10)?.toFixed(1)} MB` : `${(Math.random() * 999 + 100)?.toFixed(0)} KB`,
      duration: format === 'mp4' || format === 'webm' ? `${Math.floor(Math.random() * 5 + 1)}:${Math.floor(Math.random() * 60)?.toString()?.padStart(2, '0')}` : 'N/A',
      timestamp: new Date()
    };
    
    setExportHistory([newExport, ...exportHistory]);
  };

  const resetToDefaults = () => {
    const defaultSettings = {
      videoFormat: 'mp4',
      dataFormat: 'json',
      videoQuality: 'medium',
      compressionLevel: 'balanced',
      includeMetadata: true,
      includeTimestamps: true,
      includeConfidenceScores: true,
      include3DCoordinates: true,
      filenameTemplate: 'pose_{timestamp}',
      autoExport: false,
      exportInterval: 300,
      maxFileSize: 100,
      splitLargeFiles: true
    };
    onSettingsChange(defaultSettings);
  };

  return (
    <div className="space-y-8">
      {/* Video Export Settings */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Video Export</h3>
            <p className="text-sm text-muted-foreground">Configure video recording export options</p>
          </div>
          <Icon name="Video" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Video Format"
            description="Choose video file format"
            options={videoFormatOptions}
            value={settings?.videoFormat}
            onChange={(value) => onSettingsChange({ ...settings, videoFormat: value })}
          />

          <Select
            label="Video Quality"
            description="Resolution and quality level"
            options={qualityOptions}
            value={settings?.videoQuality}
            onChange={(value) => onSettingsChange({ ...settings, videoQuality: value })}
          />
        </div>

        <div className="mt-6">
          <Select
            label="Compression"
            description="Balance between file size and quality"
            options={compressionOptions}
            value={settings?.compressionLevel}
            onChange={(value) => onSettingsChange({ ...settings, compressionLevel: value })}
          />
        </div>

        <div className="mt-6 flex space-x-2">
          <Button
            variant="default"
            iconName="Download"
            onClick={() => exportData(settings?.videoFormat)}
          >
            Export Video
          </Button>
          <Button
            variant="outline"
            iconName="Play"
            size="sm"
          >
            Preview
          </Button>
        </div>
      </div>
      {/* Data Export Settings */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Data Export</h3>
            <p className="text-sm text-muted-foreground">Configure pose data export options</p>
          </div>
          <Icon name="Database" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <Select
            label="Data Format"
            description="Choose data export format"
            options={dataFormatOptions}
            value={settings?.dataFormat}
            onChange={(value) => onSettingsChange({ ...settings, dataFormat: value })}
          />

          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Include in Export</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Checkbox
                label="Metadata"
                description="Session info, settings, device details"
                checked={settings?.includeMetadata}
                onChange={(e) => onSettingsChange({ ...settings, includeMetadata: e?.target?.checked })}
              />

              <Checkbox
                label="Timestamps"
                description="Frame timing information"
                checked={settings?.includeTimestamps}
                onChange={(e) => onSettingsChange({ ...settings, includeTimestamps: e?.target?.checked })}
              />

              <Checkbox
                label="Confidence Scores"
                description="Detection confidence for each keypoint"
                checked={settings?.includeConfidenceScores}
                onChange={(e) => onSettingsChange({ ...settings, includeConfidenceScores: e?.target?.checked })}
              />

              <Checkbox
                label="3D Coordinates"
                description="Spatial position data"
                checked={settings?.include3DCoordinates}
                onChange={(e) => onSettingsChange({ ...settings, include3DCoordinates: e?.target?.checked })}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex space-x-2">
          <Button
            variant="default"
            iconName="Download"
            onClick={() => exportData(settings?.dataFormat)}
          >
            Export Data
          </Button>
          <Button
            variant="outline"
            iconName="Eye"
            size="sm"
          >
            Preview Data
          </Button>
        </div>
      </div>
      {/* File Naming */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">File Naming</h3>
            <p className="text-sm text-muted-foreground">Customize export filename patterns</p>
          </div>
          <Icon name="FileText" size={24} className="text-primary" />
        </div>

        <div className="space-y-4">
          <Input
            label="Filename Template"
            description="Use {timestamp}, {date}, {time}, {session} as placeholders"
            value={settings?.filenameTemplate}
            onChange={(e) => onSettingsChange({ ...settings, filenameTemplate: e?.target?.value })}
            placeholder="pose_{timestamp}"
          />

          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Preview:</p>
            <p className="text-sm font-mono text-foreground">{generateFilename()}.{settings?.videoFormat}</p>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p><strong>Available placeholders:</strong></p>
            <p>• {'{timestamp}'} - Full timestamp (20250106143022)</p>
            <p>• {'{date}'} - Date only (2025-01-06)</p>
            <p>• {'{time}'} - Time only (143022)</p>
            <p>• {'{session}'} - Session identifier</p>
          </div>
        </div>
      </div>
      {/* Auto Export */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Auto Export</h3>
            <p className="text-sm text-muted-foreground">Automatically export recordings</p>
          </div>
          <Icon name="Clock" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <Checkbox
            label="Enable Auto Export"
            description="Automatically export recordings after sessions"
            checked={settings?.autoExport}
            onChange={(e) => onSettingsChange({ ...settings, autoExport: e?.target?.checked })}
          />

          {settings?.autoExport && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Export Interval: {Math.floor(settings?.exportInterval / 60)}m {settings?.exportInterval % 60}s
                </label>
                <input
                  type="range"
                  min="60"
                  max="1800"
                  step="30"
                  value={settings?.exportInterval}
                  onChange={(e) => handleSliderChange('exportInterval', e?.target?.value)}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1 minute</span>
                  <span>30 minutes</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Max File Size: {settings?.maxFileSize} MB
                </label>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={settings?.maxFileSize}
                  onChange={(e) => handleSliderChange('maxFileSize', e?.target?.value)}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              <Checkbox
                label="Split Large Files"
                description="Automatically split files exceeding size limit"
                checked={settings?.splitLargeFiles}
                onChange={(e) => onSettingsChange({ ...settings, splitLargeFiles: e?.target?.checked })}
              />
            </div>
          )}
        </div>
      </div>
      {/* Export History */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Export History</h3>
            <p className="text-sm text-muted-foreground">Recent export activities</p>
          </div>
          <Icon name="History" size={24} className="text-primary" />
        </div>

        <div className="space-y-3">
          {exportHistory?.map((item) => (
            <div key={item?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon 
                    name={item?.format === 'MP4' || item?.format === 'WEBM' ? 'Video' : 'FileText'} 
                    size={16} 
                    className="text-primary" 
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{item?.filename}</p>
                  <p className="text-xs text-muted-foreground">
                    {item?.format} • {item?.size} • {item?.duration !== 'N/A' ? item?.duration + ' • ' : ''}
                    {item?.timestamp?.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex space-x-1">
                <Button variant="ghost" size="xs" iconName="Download" />
                <Button variant="ghost" size="xs" iconName="Share" />
                <Button variant="ghost" size="xs" iconName="Trash2" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-between">
          <Button variant="outline" size="sm" iconName="Trash2">
            Clear History
          </Button>
          <Button variant="outline" size="sm" iconName="FolderOpen">
            Open Export Folder
          </Button>
        </div>
      </div>
      {/* Reset Options */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">
            Reset all export settings to recommended defaults
          </p>
        </div>
        <Button
          variant="outline"
          iconName="RotateCcw"
          onClick={resetToDefaults}
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default ExportSettings;