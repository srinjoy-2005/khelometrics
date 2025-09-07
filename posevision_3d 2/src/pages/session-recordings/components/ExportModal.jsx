import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ session, isOpen, onClose, onExport }) => {
  const [exportOptions, setExportOptions] = useState({
    video: true,
    poseData: false,
    keypoints: false,
    visualization3D: false,
    thumbnails: false
  });
  const [format, setFormat] = useState('mp4');
  const [quality, setQuality] = useState('high');
  const [frameRate, setFrameRate] = useState('30');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const handleOptionChange = (option, checked) => {
    setExportOptions(prev => ({ ...prev, [option]: checked }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);

    // Simulate export progress
    const progressInterval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsExporting(false);
          onExport(session, exportOptions, { format, quality, frameRate });
          onClose();
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const formatOptions = [
    { value: 'mp4', label: 'MP4 Video', description: 'Standard video format' },
    { value: 'webm', label: 'WebM Video', description: 'Web-optimized format' },
    { value: 'gif', label: 'Animated GIF', description: 'For sharing and previews' }
  ];

  const qualityOptions = [
    { value: 'low', label: 'Low (480p)', size: '~5MB' },
    { value: 'medium', label: 'Medium (720p)', size: '~15MB' },
    { value: 'high', label: 'High (1080p)', size: '~35MB' },
    { value: 'ultra', label: 'Ultra (4K)', size: '~80MB' }
  ];

  const getEstimatedSize = () => {
    const baseSize = session?.duration * 0.5; // MB per second base
    const qualityMultiplier = { low: 0.3, medium: 0.7, high: 1.5, ultra: 3.5 }?.[quality];
    const optionsCount = Object.values(exportOptions)?.filter(Boolean)?.length;
    return Math.round(baseSize * qualityMultiplier * optionsCount);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Export Session</h2>
            <p className="text-sm text-muted-foreground mt-1">{session?.name}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Export Options */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">What to Export</h3>
            <div className="space-y-3">
              <Checkbox
                label="Original Video"
                description="The recorded camera feed"
                checked={exportOptions?.video}
                onChange={(e) => handleOptionChange('video', e?.target?.checked)}
              />
              <Checkbox
                label="Pose Data (JSON)"
                description="Raw keypoint coordinates and confidence scores"
                checked={exportOptions?.poseData}
                onChange={(e) => handleOptionChange('poseData', e?.target?.checked)}
              />
              <Checkbox
                label="Keypoint Images"
                description="Static images with pose overlays"
                checked={exportOptions?.keypoints}
                onChange={(e) => handleOptionChange('keypoints', e?.target?.checked)}
              />
              <Checkbox
                label="3D Visualization"
                description="Rendered 3D pose animation"
                checked={exportOptions?.visualization3D}
                onChange={(e) => handleOptionChange('visualization3D', e?.target?.checked)}
              />
              <Checkbox
                label="Thumbnails"
                description="Key frame previews"
                checked={exportOptions?.thumbnails}
                onChange={(e) => handleOptionChange('thumbnails', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Video Format */}
          {exportOptions?.video && (
            <div>
              <h3 className="font-semibold text-foreground mb-4">Video Format</h3>
              <div className="grid grid-cols-1 gap-3">
                {formatOptions?.map((option) => (
                  <label
                    key={option?.value}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                      format === option?.value
                        ? 'border-primary bg-primary/10' :'border-border hover:border-border-hover'
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      value={option?.value}
                      checked={format === option?.value}
                      onChange={(e) => setFormat(e?.target?.value)}
                      className="sr-only"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{option?.label}</div>
                      <div className="text-sm text-muted-foreground">{option?.description}</div>
                    </div>
                    {format === option?.value && (
                      <Icon name="Check" size={20} className="text-primary" />
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Quality Settings */}
          {exportOptions?.video && (
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quality Settings</h3>
              <div className="grid grid-cols-1 gap-3">
                {qualityOptions?.map((option) => (
                  <label
                    key={option?.value}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                      quality === option?.value
                        ? 'border-primary bg-primary/10' :'border-border hover:border-border-hover'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="quality"
                        value={option?.value}
                        checked={quality === option?.value}
                        onChange={(e) => setQuality(e?.target?.value)}
                        className="sr-only"
                      />
                      <div>
                        <div className="font-medium text-foreground">{option?.label}</div>
                        <div className="text-sm text-muted-foreground">Est. {option?.size}</div>
                      </div>
                    </div>
                    {quality === option?.value && (
                      <Icon name="Check" size={20} className="text-primary" />
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Frame Rate */}
          {exportOptions?.video && (
            <div>
              <h3 className="font-semibold text-foreground mb-4">Frame Rate</h3>
              <select
                value={frameRate}
                onChange={(e) => setFrameRate(e?.target?.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
              >
                <option value="24">24 fps (Cinematic)</option>
                <option value="30">30 fps (Standard)</option>
                <option value="60">60 fps (Smooth)</option>
              </select>
            </div>
          )}

          {/* Export Summary */}
          <div className="bg-muted/20 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-2">Export Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Session Duration:</span>
                <span className="text-foreground">{Math.floor(session?.duration / 60)}:{(session?.duration % 60)?.toString()?.padStart(2, '0')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Items to Export:</span>
                <span className="text-foreground">{Object.values(exportOptions)?.filter(Boolean)?.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Size:</span>
                <span className="text-foreground">~{getEstimatedSize()}MB</span>
              </div>
            </div>
          </div>

          {/* Export Progress */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Exporting...</span>
                <span className="text-foreground">{exportProgress}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isExporting}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            iconName="Download"
            onClick={handleExport}
            disabled={isExporting || !Object.values(exportOptions)?.some(Boolean)}
            loading={isExporting}
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;