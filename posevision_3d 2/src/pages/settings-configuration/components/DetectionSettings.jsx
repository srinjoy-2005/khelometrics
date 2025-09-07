import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const DetectionSettings = ({ settings, onSettingsChange }) => {
  const [previewMode, setPreviewMode] = useState(false);

  const modelOptions = [
    { value: 'movenet-lightning', label: 'MoveNet Lightning', description: 'Fast, lower accuracy' },
    { value: 'movenet-thunder', label: 'MoveNet Thunder', description: 'Slower, higher accuracy' },
    { value: 'posenet', label: 'PoseNet', description: 'Balanced performance' },
    { value: 'blazepose', label: 'BlazePose', description: 'High precision, GPU optimized' }
  ];

  const keypointOptions = [
    { id: 'nose', label: 'Nose', color: '#FF6B35' },
    { id: 'leftEye', label: 'Left Eye', color: '#00F5FF' },
    { id: 'rightEye', label: 'Right Eye', color: '#00F5FF' },
    { id: 'leftEar', label: 'Left Ear', color: '#7C3AED' },
    { id: 'rightEar', label: 'Right Ear', color: '#7C3AED' },
    { id: 'leftShoulder', label: 'Left Shoulder', color: '#10B981' },
    { id: 'rightShoulder', label: 'Right Shoulder', color: '#10B981' },
    { id: 'leftElbow', label: 'Left Elbow', color: '#F59E0B' },
    { id: 'rightElbow', label: 'Right Elbow', color: '#F59E0B' },
    { id: 'leftWrist', label: 'Left Wrist', color: '#EF4444' },
    { id: 'rightWrist', label: 'Right Wrist', color: '#EF4444' },
    { id: 'leftHip', label: 'Left Hip', color: '#8B5CF6' },
    { id: 'rightHip', label: 'Right Hip', color: '#8B5CF6' },
    { id: 'leftKnee', label: 'Left Knee', color: '#06B6D4' },
    { id: 'rightKnee', label: 'Right Knee', color: '#06B6D4' },
    { id: 'leftAnkle', label: 'Left Ankle', color: '#F97316' },
    { id: 'rightAnkle', label: 'Right Ankle', color: '#F97316' }
  ];

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: parseFloat(value)
    });
  };

  const handleKeypointToggle = (keypointId, checked) => {
    const updatedKeypoints = {
      ...settings?.visibleKeypoints,
      [keypointId]: checked
    };
    onSettingsChange({
      ...settings,
      visibleKeypoints: updatedKeypoints
    });
  };

  const resetToDefaults = () => {
    const defaultSettings = {
      model: 'movenet-thunder',
      confidenceThreshold: 0.5,
      maxPoses: 1,
      enableMultiPose: false,
      smoothingFactor: 0.8,
      visibleKeypoints: keypointOptions?.reduce((acc, kp) => ({ ...acc, [kp?.id]: true }), {})
    };
    onSettingsChange(defaultSettings);
  };

  return (
    <div className="space-y-8">
      {/* Model Selection */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Detection Model</h3>
            <p className="text-sm text-muted-foreground">Choose the pose detection algorithm</p>
          </div>
          <Icon name="Brain" size={24} className="text-primary" />
        </div>
        
        <Select
          label="Model Type"
          description="Different models offer varying speed vs accuracy trade-offs"
          options={modelOptions}
          value={settings?.model}
          onChange={(value) => onSettingsChange({ ...settings, model: value })}
        />
      </div>
      {/* Confidence & Accuracy */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Detection Accuracy</h3>
            <p className="text-sm text-muted-foreground">Fine-tune detection sensitivity</p>
          </div>
          <Icon name="Target" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Confidence Threshold: {(settings?.confidenceThreshold * 100)?.toFixed(0)}%
            </label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={settings?.confidenceThreshold}
              onChange={(e) => handleSliderChange('confidenceThreshold', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Less Strict (10%)</span>
              <span>More Strict (100%)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Smoothing Factor: {(settings?.smoothingFactor * 100)?.toFixed(0)}%
            </label>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.1"
              value={settings?.smoothingFactor}
              onChange={(e) => handleSliderChange('smoothingFactor', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>No Smoothing</span>
              <span>Maximum Smoothing</span>
            </div>
          </div>
        </div>
      </div>
      {/* Multi-Pose Detection */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Multi-Pose Detection</h3>
            <p className="text-sm text-muted-foreground">Detect multiple people simultaneously</p>
          </div>
          <Icon name="Users" size={24} className="text-primary" />
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Enable Multi-Pose Detection"
            description="Detect up to 6 people in the same frame"
            checked={settings?.enableMultiPose}
            onChange={(e) => onSettingsChange({ ...settings, enableMultiPose: e?.target?.checked })}
          />

          {settings?.enableMultiPose && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Maximum Poses: {settings?.maxPoses}
              </label>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={settings?.maxPoses}
                onChange={(e) => handleSliderChange('maxPoses', e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>1 Person</span>
                <span>6 People</span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Keypoint Visibility */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Keypoint Visibility</h3>
            <p className="text-sm text-muted-foreground">Choose which body parts to display</p>
          </div>
          <Icon name="Eye" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {keypointOptions?.map((keypoint) => (
            <div key={keypoint?.id} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: keypoint?.color }}
              />
              <Checkbox
                label={keypoint?.label}
                checked={settings?.visibleKeypoints?.[keypoint?.id]}
                onChange={(e) => handleKeypointToggle(keypoint?.id, e?.target?.checked)}
              />
            </div>
          ))}
        </div>

        <div className="flex space-x-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const allVisible = keypointOptions?.reduce((acc, kp) => ({ ...acc, [kp?.id]: true }), {});
              onSettingsChange({ ...settings, visibleKeypoints: allVisible });
            }}
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const allHidden = keypointOptions?.reduce((acc, kp) => ({ ...acc, [kp?.id]: false }), {});
              onSettingsChange({ ...settings, visibleKeypoints: allHidden });
            }}
          >
            Deselect All
          </Button>
        </div>
      </div>
      {/* Preview Mode */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Real-time Preview</h3>
            <p className="text-sm text-muted-foreground">Test settings with live detection</p>
          </div>
          <Icon name="Play" size={24} className="text-primary" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${previewMode ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="text-sm text-muted-foreground">
              {previewMode ? 'Preview Active' : 'Preview Inactive'}
            </span>
          </div>
          <Button
            variant={previewMode ? "destructive" : "default"}
            size="sm"
            iconName={previewMode ? "Square" : "Play"}
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? 'Stop Preview' : 'Start Preview'}
          </Button>
        </div>
      </div>
      {/* Reset Options */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">
            Reset all detection settings to recommended defaults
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

export default DetectionSettings;