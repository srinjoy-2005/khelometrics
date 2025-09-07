import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CameraSettings = ({ settings, onSettingsChange }) => {
  const [availableDevices, setAvailableDevices] = useState([]);
  const [previewActive, setPreviewActive] = useState(false);
  const [cameraPermission, setCameraPermission] = useState('prompt');

  const resolutionOptions = [
    { value: '640x480', label: '640×480 (VGA)', description: 'Low quality, best performance' },
    { value: '1280x720', label: '1280×720 (HD)', description: 'Good balance of quality and performance' },
    { value: '1920x1080', label: '1920×1080 (Full HD)', description: 'High quality, more processing required' },
    { value: '2560x1440', label: '2560×1440 (2K)', description: 'Very high quality, high-end devices only' },
    { value: '3840x2160', label: '3840×2160 (4K)', description: 'Ultra quality, requires powerful hardware' }
  ];

  const frameRateOptions = [
    { value: 15, label: '15 FPS', description: 'Low frame rate, minimal processing' },
    { value: 24, label: '24 FPS', description: 'Cinematic frame rate' },
    { value: 30, label: '30 FPS', description: 'Standard frame rate, good balance' },
    { value: 60, label: '60 FPS', description: 'Smooth motion, requires more resources' },
    { value: 120, label: '120 FPS', description: 'Ultra smooth, high-end devices only' }
  ];

  const facingModeOptions = [
    { value: 'user', label: 'Front Camera', description: 'Face the user (selfie mode)' },
    { value: 'environment', label: 'Back Camera', description: 'Face away from user' }
  ];

  useEffect(() => {
    // Mock camera devices
    const mockDevices = [
      { value: 'default', label: 'Default Camera', description: 'System default camera' },
      { value: 'camera1', label: 'Integrated Camera', description: 'Built-in webcam' },
      { value: 'camera2', label: 'External USB Camera', description: 'USB connected camera' },
      { value: 'camera3', label: 'Virtual Camera', description: 'Software camera device' }
    ];
    setAvailableDevices(mockDevices);

    // Check camera permission status
    if (navigator.permissions) {
      navigator.permissions?.query({ name: 'camera' })?.then((result) => {
        setCameraPermission(result?.state);
      })?.catch(() => {
        setCameraPermission('unknown');
      });
    }
  }, []);

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: parseFloat(value)
    });
  };

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({ video: true });
      stream?.getTracks()?.forEach(track => track?.stop());
      setCameraPermission('granted');
    } catch (error) {
      setCameraPermission('denied');
    }
  };

  const testCamera = () => {
    setPreviewActive(!previewActive);
  };

  const resetToDefaults = () => {
    const defaultSettings = {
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
    };
    onSettingsChange(defaultSettings);
  };

  return (
    <div className="space-y-8">
      {/* Camera Permission Status */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Camera Access</h3>
            <p className="text-sm text-muted-foreground">Manage camera permissions and access</p>
          </div>
          <Icon name="Camera" size={24} className="text-primary" />
        </div>

        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${
              cameraPermission === 'granted' ? 'bg-success' : 
              cameraPermission === 'denied' ? 'bg-error' : 'bg-warning'
            }`} />
            <div>
              <p className="text-sm font-medium text-foreground">
                {cameraPermission === 'granted' ? 'Camera Access Granted' :
                 cameraPermission === 'denied'? 'Camera Access Denied' : 'Camera Permission Required'}
              </p>
              <p className="text-xs text-muted-foreground">
                {cameraPermission === 'granted' ? 'Ready to capture video' :
                 cameraPermission === 'denied'? 'Please enable camera in browser settings' : 'Click to request camera access'}
              </p>
            </div>
          </div>
          {cameraPermission !== 'granted' && (
            <Button
              variant="default"
              size="sm"
              iconName="Camera"
              onClick={requestCameraPermission}
            >
              Request Access
            </Button>
          )}
        </div>
      </div>
      {/* Device Selection */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Camera Device</h3>
            <p className="text-sm text-muted-foreground">Select camera input device</p>
          </div>
          <Icon name="Video" size={24} className="text-primary" />
        </div>

        <div className="space-y-4">
          <Select
            label="Camera Device"
            description="Choose from available camera devices"
            options={availableDevices}
            value={settings?.deviceId}
            onChange={(value) => onSettingsChange({ ...settings, deviceId: value })}
          />

          <Select
            label="Camera Facing"
            description="Front or back camera selection"
            options={facingModeOptions}
            value={settings?.facingMode}
            onChange={(value) => onSettingsChange({ ...settings, facingMode: value })}
          />
        </div>
      </div>
      {/* Video Quality */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Video Quality</h3>
            <p className="text-sm text-muted-foreground">Resolution and frame rate settings</p>
          </div>
          <Icon name="Settings" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Resolution"
            description="Video capture resolution"
            options={resolutionOptions}
            value={settings?.resolution}
            onChange={(value) => onSettingsChange({ ...settings, resolution: value })}
          />

          <Select
            label="Frame Rate"
            description="Frames per second"
            options={frameRateOptions}
            value={settings?.frameRate}
            onChange={(value) => onSettingsChange({ ...settings, frameRate: parseInt(value) })}
          />
        </div>

        {(settings?.resolution === '3840x2160' || settings?.frameRate >= 60) && (
          <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm text-warning">
                High quality settings may impact performance on some devices
              </span>
            </div>
          </div>
        )}
      </div>
      {/* Camera Controls */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Camera Controls</h3>
            <p className="text-sm text-muted-foreground">Adjust camera behavior and image quality</p>
          </div>
          <Icon name="Sliders" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Checkbox
              label="Mirror Mode"
              description="Flip video horizontally (selfie mode)"
              checked={settings?.mirrorMode}
              onChange={(e) => onSettingsChange({ ...settings, mirrorMode: e?.target?.checked })}
            />

            <Checkbox
              label="Auto Focus"
              description="Automatically adjust focus"
              checked={settings?.autoFocus}
              onChange={(e) => onSettingsChange({ ...settings, autoFocus: e?.target?.checked })}
            />

            <Checkbox
              label="Noise Reduction"
              description="Reduce image noise in low light"
              checked={settings?.noiseReduction}
              onChange={(e) => onSettingsChange({ ...settings, noiseReduction: e?.target?.checked })}
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Exposure: {settings?.exposureCompensation > 0 ? '+' : ''}{settings?.exposureCompensation}
              </label>
              <input
                type="range"
                min="-2"
                max="2"
                step="0.1"
                value={settings?.exposureCompensation}
                onChange={(e) => handleSliderChange('exposureCompensation', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Darker</span>
                <span>Brighter</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Brightness: {settings?.brightness > 0 ? '+' : ''}{settings?.brightness}
              </label>
              <input
                type="range"
                min="-100"
                max="100"
                step="5"
                value={settings?.brightness}
                onChange={(e) => handleSliderChange('brightness', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Contrast: {settings?.contrast > 0 ? '+' : ''}{settings?.contrast}
              </label>
              <input
                type="range"
                min="-100"
                max="100"
                step="5"
                value={settings?.contrast}
                onChange={(e) => handleSliderChange('contrast', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Saturation: {settings?.saturation > 0 ? '+' : ''}{settings?.saturation}
              </label>
              <input
                type="range"
                min="-100"
                max="100"
                step="5"
                value={settings?.saturation}
                onChange={(e) => handleSliderChange('saturation', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Camera Preview */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Camera Preview</h3>
            <p className="text-sm text-muted-foreground">Test camera settings with live preview</p>
          </div>
          <Icon name="Monitor" size={24} className="text-primary" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${previewActive ? 'bg-success animate-pulse' : 'bg-muted'}`} />
              <span className="text-sm text-muted-foreground">
                {previewActive ? 'Preview Active' : 'Preview Inactive'}
              </span>
            </div>
            <Button
              variant={previewActive ? "destructive" : "default"}
              size="sm"
              iconName={previewActive ? "VideoOff" : "Video"}
              onClick={testCamera}
              disabled={cameraPermission !== 'granted'}
            >
              {previewActive ? 'Stop Preview' : 'Start Preview'}
            </Button>
          </div>

          {previewActive && (
            <div className="aspect-video bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center">
              <div className="text-center">
                <Icon name="Camera" size={48} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Camera Preview</p>
                <p className="text-xs text-muted-foreground">
                  {settings?.resolution} @ {settings?.frameRate}fps
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Reset Options */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">
            Reset all camera settings to recommended defaults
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

export default CameraSettings;