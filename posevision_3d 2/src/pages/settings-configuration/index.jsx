import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import DetectionSettings from './components/DetectionSettings';
import VisualizationSettings from './components/VisualizationSettings';
import CameraSettings from './components/CameraSettings';
import PerformanceSettings from './components/PerformanceSettings';
import ExportSettings from './components/ExportSettings';

const SettingsConfiguration = () => {
  const [activeTab, setActiveTab] = useState('detection');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Settings state for each category
  const [detectionSettings, setDetectionSettings] = useState({
    model: 'movenet-thunder',
    confidenceThreshold: 0.5,
    maxPoses: 1,
    enableMultiPose: false,
    smoothingFactor: 0.8,
    visibleKeypoints: {
      nose: true, leftEye: true, rightEye: true, leftEar: true, rightEar: true,
      leftShoulder: true, rightShoulder: true, leftElbow: true, rightElbow: true,
      leftWrist: true, rightWrist: true, leftHip: true, rightHip: true,
      leftKnee: true, rightKnee: true, leftAnkle: true, rightAnkle: true
    }
  });

  const [visualizationSettings, setVisualizationSettings] = useState({
    renderQuality: 'medium',
    colorScheme: 'rainbow',
    animationSpeed: 1.0,
    particleEffects: true,
    motionTrails: true,
    skeletonLines: true,
    keypointSize: 8,
    lineThickness: 3,
    lighting: 'ambient',
    background: 'dark',
    transparency: 0.9,
    bloomEffect: false,
    shadowsEnabled: true
  });

  const [cameraSettings, setCameraSettings] = useState({
    deviceId: 'default',
    resolution: '1280x720',
    frameRate: 30,
    facingMode: 'user',
    mirrorMode: true,
    autoFocus: true,
    exposureCompensation: 0,
    brightness: 0,
    contrast: 0,
    saturation: 0,
    whiteBalance: 'auto',
    noiseReduction: true
  });

  const [performanceSettings, setPerformanceSettings] = useState({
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
  });

  const [exportSettings, setExportSettings] = useState({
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
  });

  const tabs = [
    {
      id: 'detection',
      label: 'Detection',
      icon: 'Target',
      description: 'AI model and pose detection settings'
    },
    {
      id: 'visualization',
      label: 'Visualization',
      icon: 'Palette',
      description: '3D rendering and visual effects'
    },
    {
      id: 'camera',
      label: 'Camera',
      icon: 'Camera',
      description: 'Video input and camera controls'
    },
    {
      id: 'performance',
      label: 'Performance',
      icon: 'Zap',
      description: 'Processing and resource management'
    },
    {
      id: 'export',
      label: 'Export',
      icon: 'Download',
      description: 'File formats and export options'
    }
  ];

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('poseVision3D_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setDetectionSettings(prev => ({ ...prev, ...parsed?.detection }));
        setVisualizationSettings(prev => ({ ...prev, ...parsed?.visualization }));
        setCameraSettings(prev => ({ ...prev, ...parsed?.camera }));
        setPerformanceSettings(prev => ({ ...prev, ...parsed?.performance }));
        setExportSettings(prev => ({ ...prev, ...parsed?.export }));
        setLastSaved(new Date(parsed.lastSaved));
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    }
  }, []);

  // Mark changes as unsaved when settings change
  useEffect(() => {
    setHasUnsavedChanges(true);
  }, [detectionSettings, visualizationSettings, cameraSettings, performanceSettings, exportSettings]);

  const saveSettings = async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const allSettings = {
      detection: detectionSettings,
      visualization: visualizationSettings,
      camera: cameraSettings,
      performance: performanceSettings,
      export: exportSettings,
      lastSaved: new Date()?.toISOString()
    };

    localStorage.setItem('poseVision3D_settings', JSON.stringify(allSettings));
    setHasUnsavedChanges(false);
    setLastSaved(new Date());
    setIsLoading(false);
  };

  const resetAllSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
      // Reset all settings to defaults
      setDetectionSettings({
        model: 'movenet-thunder',
        confidenceThreshold: 0.5,
        maxPoses: 1,
        enableMultiPose: false,
        smoothingFactor: 0.8,
        visibleKeypoints: {
          nose: true, leftEye: true, rightEye: true, leftEar: true, rightEar: true,
          leftShoulder: true, rightShoulder: true, leftElbow: true, rightElbow: true,
          leftWrist: true, rightWrist: true, leftHip: true, rightHip: true,
          leftKnee: true, rightKnee: true, leftAnkle: true, rightAnkle: true
        }
      });

      setVisualizationSettings({
        renderQuality: 'medium',
        colorScheme: 'rainbow',
        animationSpeed: 1.0,
        particleEffects: true,
        motionTrails: true,
        skeletonLines: true,
        keypointSize: 8,
        lineThickness: 3,
        lighting: 'ambient',
        background: 'dark',
        transparency: 0.9,
        bloomEffect: false,
        shadowsEnabled: true
      });

      setCameraSettings({
        deviceId: 'default',
        resolution: '1280x720',
        frameRate: 30,
        facingMode: 'user',
        mirrorMode: true,
        autoFocus: true,
        exposureCompensation: 0,
        brightness: 0,
        contrast: 0,
        saturation: 0,
        whiteBalance: 'auto',
        noiseReduction: true
      });

      setPerformanceSettings({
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
      });

      setExportSettings({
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
      });
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'detection':
        return (
          <DetectionSettings
            settings={detectionSettings}
            onSettingsChange={setDetectionSettings}
          />
        );
      case 'visualization':
        return (
          <VisualizationSettings
            settings={visualizationSettings}
            onSettingsChange={setVisualizationSettings}
          />
        );
      case 'camera':
        return (
          <CameraSettings
            settings={cameraSettings}
            onSettingsChange={setCameraSettings}
          />
        );
      case 'performance':
        return (
          <PerformanceSettings
            settings={performanceSettings}
            onSettingsChange={setPerformanceSettings}
          />
        );
      case 'export':
        return (
          <ExportSettings
            settings={exportSettings}
            onSettingsChange={setExportSettings}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Settings Configuration - PoseVision 3D</title>
        <meta name="description" content="Configure pose detection parameters, visual preferences, and application behavior for optimal performance in PoseVision 3D." />
      </Helmet>
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Settings Configuration</h1>
                <p className="text-muted-foreground mt-2">
                  Customize pose detection parameters, visual preferences, and application behavior
                </p>
              </div>
              <div className="flex items-center space-x-3">
                {lastSaved && (
                  <div className="text-sm text-muted-foreground">
                    Last saved: {lastSaved?.toLocaleTimeString()}
                  </div>
                )}
                {hasUnsavedChanges && (
                  <div className="flex items-center space-x-2 text-warning">
                    <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
                    <span className="text-sm">Unsaved changes</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <Button
                variant="default"
                iconName="Save"
                onClick={saveSettings}
                loading={isLoading}
                disabled={!hasUnsavedChanges}
              >
                Save Settings
              </Button>
              <Button
                variant="outline"
                iconName="RotateCcw"
                onClick={resetAllSettings}
              >
                Reset All
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-4 sticky top-24">
                <h2 className="text-lg font-semibold text-foreground mb-4">Settings Categories</h2>
                <nav className="space-y-2">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors duration-200 ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon name={tab?.icon} size={20} />
                        <div>
                          <div className="font-medium">{tab?.label}</div>
                          <div className="text-xs opacity-75">{tab?.description}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>

                {/* Mobile Tab Navigation */}
                <div className="lg:hidden mt-6">
                  <select
                    value={activeTab}
                    onChange={(e) => setActiveTab(e?.target?.value)}
                    className="w-full p-2 bg-input border border-border rounded-lg text-foreground"
                  >
                    {tabs?.map((tab) => (
                      <option key={tab?.id} value={tab?.id}>
                        {tab?.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-lg border border-border">
                {/* Tab Header */}
                <div className="p-6 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon 
                        name={tabs?.find(tab => tab?.id === activeTab)?.icon || 'Settings'} 
                        size={24} 
                        className="text-primary" 
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">
                        {tabs?.find(tab => tab?.id === activeTab)?.label} Settings
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {tabs?.find(tab => tab?.id === activeTab)?.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="mt-8 flex items-center justify-between p-6 bg-card rounded-lg border border-border">
            <div>
              <p className="text-sm text-muted-foreground">
                Settings are automatically applied to your current session. 
                Save to persist changes across browser sessions.
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                iconName="Eye"
                size="sm"
              >
                Preview Changes
              </Button>
              <Button
                variant="default"
                iconName="Save"
                onClick={saveSettings}
                loading={isLoading}
                disabled={!hasUnsavedChanges}
              >
                Save All Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsConfiguration;