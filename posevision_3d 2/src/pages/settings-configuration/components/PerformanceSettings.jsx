import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PerformanceSettings = ({ settings, onSettingsChange }) => {
  const [systemInfo, setSystemInfo] = useState({
    cpuCores: 8,
    totalMemory: 16,
    availableMemory: 12,
    gpuSupport: true,
    webglSupport: true
  });
  const [performanceMetrics, setPerformanceMetrics] = useState({
    fps: 60,
    memoryUsage: 45,
    cpuUsage: 30,
    gpuUsage: 25
  });

  const processingModeOptions = [
    { value: 'performance', label: 'Performance Mode', description: 'Prioritize speed over accuracy' },
    { value: 'balanced', label: 'Balanced Mode', description: 'Balance between speed and accuracy' },
    { value: 'quality', label: 'Quality Mode', description: 'Prioritize accuracy over speed' },
    { value: 'custom', label: 'Custom Mode', description: 'Manual configuration' }
  ];

  const memoryLimitOptions = [
    { value: 512, label: '512 MB', description: 'Low memory usage' },
    { value: 1024, label: '1 GB', description: 'Standard memory usage' },
    { value: 2048, label: '2 GB', description: 'High memory usage' },
    { value: 4096, label: '4 GB', description: 'Maximum memory usage' }
  ];

  const threadCountOptions = [
    { value: 1, label: '1 Thread', description: 'Single-threaded processing' },
    { value: 2, label: '2 Threads', description: 'Dual-threaded processing' },
    { value: 4, label: '4 Threads', description: 'Quad-threaded processing' },
    { value: 8, label: '8 Threads', description: 'Octa-threaded processing' }
  ];

  useEffect(() => {
    // Simulate performance metrics updates
    const interval = setInterval(() => {
      setPerformanceMetrics(prev => ({
        fps: 55 + Math.random() * 10,
        memoryUsage: 40 + Math.random() * 20,
        cpuUsage: 25 + Math.random() * 15,
        gpuUsage: 20 + Math.random() * 20
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: parseFloat(value)
    });
  };

  const optimizeForDevice = () => {
    // Auto-optimize settings based on system capabilities
    const optimizedSettings = {
      ...settings,
      processingMode: systemInfo?.gpuSupport ? 'balanced' : 'performance',
      gpuAcceleration: systemInfo?.gpuSupport,
      memoryLimit: systemInfo?.totalMemory >= 8 ? 2048 : 1024,
      threadCount: Math.min(systemInfo?.cpuCores, 4),
      backgroundProcessing: systemInfo?.cpuCores >= 4,
      adaptiveQuality: true,
      lowPowerMode: false
    };
    onSettingsChange(optimizedSettings);
  };

  const resetToDefaults = () => {
    const defaultSettings = {
      processingMode: 'balanced',
      gpuAcceleration: true,
      memoryLimit: 1024,
      threadCount: 2,
      backgroundProcessing: true,
      adaptiveQuality: true,
      lowPowerMode: false,
      frameSkipping: false,
      qualityScaling: 1.0,
      processingInterval: 16,
      batchSize: 1,
      preloadModels: true
    };
    onSettingsChange(defaultSettings);
  };

  const getPerformanceStatus = (value, thresholds) => {
    if (value < thresholds?.good) return { status: 'good', color: 'text-success' };
    if (value < thresholds?.warning) return { status: 'warning', color: 'text-warning' };
    return { status: 'critical', color: 'text-error' };
  };

  return (
    <div className="space-y-8">
      {/* System Information */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">System Information</h3>
            <p className="text-sm text-muted-foreground">Current device capabilities</p>
          </div>
          <Icon name="Monitor" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Cpu" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">CPU Cores</span>
            </div>
            <p className="text-lg font-bold text-foreground">{systemInfo?.cpuCores}</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="HardDrive" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Memory</span>
            </div>
            <p className="text-lg font-bold text-foreground">{systemInfo?.totalMemory} GB</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Zap" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">GPU</span>
            </div>
            <p className="text-lg font-bold text-foreground">
              {systemInfo?.gpuSupport ? 'Supported' : 'Not Available'}
            </p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Globe" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">WebGL</span>
            </div>
            <p className="text-lg font-bold text-foreground">
              {systemInfo?.webglSupport ? 'Enabled' : 'Disabled'}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <Button
            variant="outline"
            iconName="Zap"
            onClick={optimizeForDevice}
          >
            Auto-Optimize for This Device
          </Button>
        </div>
      </div>
      {/* Performance Metrics */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Real-time Performance</h3>
            <p className="text-sm text-muted-foreground">Current system resource usage</p>
          </div>
          <Icon name="Activity" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">FPS</span>
              <span className={`text-sm font-bold ${getPerformanceStatus(60 - performanceMetrics?.fps, { good: 5, warning: 15 })?.color}`}>
                {Math.round(performanceMetrics?.fps)}
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(performanceMetrics?.fps / 60) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Memory</span>
              <span className={`text-sm font-bold ${getPerformanceStatus(performanceMetrics?.memoryUsage, { good: 50, warning: 75 })?.color}`}>
                {Math.round(performanceMetrics?.memoryUsage)}%
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${performanceMetrics?.memoryUsage}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">CPU</span>
              <span className={`text-sm font-bold ${getPerformanceStatus(performanceMetrics?.cpuUsage, { good: 50, warning: 75 })?.color}`}>
                {Math.round(performanceMetrics?.cpuUsage)}%
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${performanceMetrics?.cpuUsage}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">GPU</span>
              <span className={`text-sm font-bold ${getPerformanceStatus(performanceMetrics?.gpuUsage, { good: 50, warning: 75 })?.color}`}>
                {Math.round(performanceMetrics?.gpuUsage)}%
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-success h-2 rounded-full transition-all duration-300"
                style={{ width: `${performanceMetrics?.gpuUsage}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Processing Mode */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Processing Mode</h3>
            <p className="text-sm text-muted-foreground">Balance performance and quality</p>
          </div>
          <Icon name="Settings" size={24} className="text-primary" />
        </div>

        <Select
          label="Processing Mode"
          description="Choose how to balance speed vs accuracy"
          options={processingModeOptions}
          value={settings?.processingMode}
          onChange={(value) => onSettingsChange({ ...settings, processingMode: value })}
        />

        {settings?.processingMode === 'custom' && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Quality Scaling: {(settings?.qualityScaling * 100)?.toFixed(0)}%
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings?.qualityScaling}
                onChange={(e) => handleSliderChange('qualityScaling', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Lower Quality</span>
                <span>Higher Quality</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Processing Interval: {settings?.processingInterval}ms
              </label>
              <input
                type="range"
                min="8"
                max="100"
                step="4"
                value={settings?.processingInterval}
                onChange={(e) => handleSliderChange('processingInterval', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Faster (8ms)</span>
                <span>Slower (100ms)</span>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Resource Management */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Resource Management</h3>
            <p className="text-sm text-muted-foreground">Control memory and processing resources</p>
          </div>
          <Icon name="HardDrive" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Memory Limit"
            description="Maximum memory allocation"
            options={memoryLimitOptions}
            value={settings?.memoryLimit}
            onChange={(value) => onSettingsChange({ ...settings, memoryLimit: parseInt(value) })}
          />

          <Select
            label="Thread Count"
            description="Number of processing threads"
            options={threadCountOptions}
            value={settings?.threadCount}
            onChange={(value) => onSettingsChange({ ...settings, threadCount: parseInt(value) })}
          />
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Batch Size: {settings?.batchSize}
            </label>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={settings?.batchSize}
              onChange={(e) => handleSliderChange('batchSize', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Single Frame</span>
              <span>Batch Processing</span>
            </div>
          </div>
        </div>
      </div>
      {/* Advanced Options */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Advanced Options</h3>
            <p className="text-sm text-muted-foreground">Fine-tune performance behavior</p>
          </div>
          <Icon name="Sliders" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Checkbox
            label="GPU Acceleration"
            description="Use GPU for faster processing"
            checked={settings?.gpuAcceleration}
            onChange={(e) => onSettingsChange({ ...settings, gpuAcceleration: e?.target?.checked })}
            disabled={!systemInfo?.gpuSupport}
          />

          <Checkbox
            label="Background Processing"
            description="Continue processing when tab is inactive"
            checked={settings?.backgroundProcessing}
            onChange={(e) => onSettingsChange({ ...settings, backgroundProcessing: e?.target?.checked })}
          />

          <Checkbox
            label="Adaptive Quality"
            description="Automatically adjust quality based on performance"
            checked={settings?.adaptiveQuality}
            onChange={(e) => onSettingsChange({ ...settings, adaptiveQuality: e?.target?.checked })}
          />

          <Checkbox
            label="Low Power Mode"
            description="Reduce processing for battery saving"
            checked={settings?.lowPowerMode}
            onChange={(e) => onSettingsChange({ ...settings, lowPowerMode: e?.target?.checked })}
          />

          <Checkbox
            label="Frame Skipping"
            description="Skip frames when performance is low"
            checked={settings?.frameSkipping}
            onChange={(e) => onSettingsChange({ ...settings, frameSkipping: e?.target?.checked })}
          />

          <Checkbox
            label="Preload Models"
            description="Load AI models in advance"
            checked={settings?.preloadModels}
            onChange={(e) => onSettingsChange({ ...settings, preloadModels: e?.target?.checked })}
          />
        </div>

        {settings?.lowPowerMode && (
          <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Battery" size={16} className="text-warning" />
              <span className="text-sm text-warning">
                Low power mode will reduce detection accuracy and visual effects
              </span>
            </div>
          </div>
        )}
      </div>
      {/* Reset Options */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">
            Reset all performance settings to recommended defaults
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

export default PerformanceSettings;