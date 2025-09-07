import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const VisualizationSettings = ({ settings, onSettingsChange }) => {
  const [previewScene, setPreviewScene] = useState(false);

  const qualityOptions = [
    { value: 'low', label: 'Low Quality', description: 'Better performance, basic visuals' },
    { value: 'medium', label: 'Medium Quality', description: 'Balanced performance and quality' },
    { value: 'high', label: 'High Quality', description: 'Best visuals, requires more resources' },
    { value: 'ultra', label: 'Ultra Quality', description: 'Maximum quality, high-end devices only' }
  ];

  const colorSchemeOptions = [
    { value: 'rainbow', label: 'Rainbow', description: 'Colorful gradient across body parts' },
    { value: 'neon', label: 'Neon', description: 'Bright electric colors' },
    { value: 'thermal', label: 'Thermal', description: 'Heat map style visualization' },
    { value: 'monochrome', label: 'Monochrome', description: 'Single color with intensity variation' },
    { value: 'anatomical', label: 'Anatomical', description: 'Medical-style body part colors' }
  ];

  const lightingOptions = [
    { value: 'ambient', label: 'Ambient', description: 'Soft, even lighting' },
    { value: 'directional', label: 'Directional', description: 'Strong directional shadows' },
    { value: 'point', label: 'Point Light', description: 'Focused light source' },
    { value: 'dramatic', label: 'Dramatic', description: 'High contrast lighting' }
  ];

  const backgroundOptions = [
    { value: 'dark', label: 'Dark Space', description: 'Black background for contrast' },
    { value: 'gradient', label: 'Gradient', description: 'Smooth color transition' },
    { value: 'grid', label: 'Grid', description: '3D reference grid' },
    { value: 'transparent', label: 'Transparent', description: 'See-through background' }
  ];

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: parseFloat(value)
    });
  };

  const resetToDefaults = () => {
    const defaultSettings = {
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
    };
    onSettingsChange(defaultSettings);
  };

  return (
    <div className="space-y-8">
      {/* Rendering Quality */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">3D Rendering Quality</h3>
            <p className="text-sm text-muted-foreground">Balance visual quality with performance</p>
          </div>
          <Icon name="Zap" size={24} className="text-primary" />
        </div>
        
        <Select
          label="Quality Level"
          description="Higher quality requires more GPU resources"
          options={qualityOptions}
          value={settings?.renderQuality}
          onChange={(value) => onSettingsChange({ ...settings, renderQuality: value })}
        />

        {settings?.renderQuality === 'ultra' && (
          <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm text-warning">
                Ultra quality may cause performance issues on older devices
              </span>
            </div>
          </div>
        )}
      </div>
      {/* Color Scheme */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Color Scheme</h3>
            <p className="text-sm text-muted-foreground">Visual style for pose visualization</p>
          </div>
          <Icon name="Palette" size={24} className="text-primary" />
        </div>

        <Select
          label="Color Theme"
          description="Different color schemes for various use cases"
          options={colorSchemeOptions}
          value={settings?.colorScheme}
          onChange={(value) => onSettingsChange({ ...settings, colorScheme: value })}
        />

        {/* Color Preview */}
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground mb-2">Preview:</p>
          <div className="flex space-x-2">
            {['#FF6B35', '#00F5FF', '#7C3AED', '#10B981', '#F59E0B', '#EF4444']?.map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full border-2 border-border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Animation & Effects */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Animation & Effects</h3>
            <p className="text-sm text-muted-foreground">Motion and visual effect settings</p>
          </div>
          <Icon name="Sparkles" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Animation Speed: {settings?.animationSpeed}x
            </label>
            <input
              type="range"
              min="0.1"
              max="3.0"
              step="0.1"
              value={settings?.animationSpeed}
              onChange={(e) => handleSliderChange('animationSpeed', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Slow (0.1x)</span>
              <span>Fast (3.0x)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Checkbox
              label="Particle Effects"
              description="Add sparkle effects to keypoints"
              checked={settings?.particleEffects}
              onChange={(e) => onSettingsChange({ ...settings, particleEffects: e?.target?.checked })}
            />

            <Checkbox
              label="Motion Trails"
              description="Show movement history trails"
              checked={settings?.motionTrails}
              onChange={(e) => onSettingsChange({ ...settings, motionTrails: e?.target?.checked })}
            />

            <Checkbox
              label="Skeleton Lines"
              description="Connect keypoints with lines"
              checked={settings?.skeletonLines}
              onChange={(e) => onSettingsChange({ ...settings, skeletonLines: e?.target?.checked })}
            />

            <Checkbox
              label="Bloom Effect"
              description="Add glowing effect to elements"
              checked={settings?.bloomEffect}
              onChange={(e) => onSettingsChange({ ...settings, bloomEffect: e?.target?.checked })}
            />
          </div>
        </div>
      </div>
      {/* Size & Thickness */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Visual Elements</h3>
            <p className="text-sm text-muted-foreground">Adjust size and thickness of visual elements</p>
          </div>
          <Icon name="Circle" size={24} className="text-primary" />
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Keypoint Size: {settings?.keypointSize}px
            </label>
            <input
              type="range"
              min="4"
              max="20"
              step="1"
              value={settings?.keypointSize}
              onChange={(e) => handleSliderChange('keypointSize', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Line Thickness: {settings?.lineThickness}px
            </label>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={settings?.lineThickness}
              onChange={(e) => handleSliderChange('lineThickness', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Transparency: {(settings?.transparency * 100)?.toFixed(0)}%
            </label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.1"
              value={settings?.transparency}
              onChange={(e) => handleSliderChange('transparency', e?.target?.value)}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>
      </div>
      {/* Lighting & Background */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Scene Environment</h3>
            <p className="text-sm text-muted-foreground">Lighting and background settings</p>
          </div>
          <Icon name="Sun" size={24} className="text-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Lighting Style"
            description="3D scene lighting setup"
            options={lightingOptions}
            value={settings?.lighting}
            onChange={(value) => onSettingsChange({ ...settings, lighting: value })}
          />

          <Select
            label="Background"
            description="Scene background style"
            options={backgroundOptions}
            value={settings?.background}
            onChange={(value) => onSettingsChange({ ...settings, background: value })}
          />
        </div>

        <div className="mt-4">
          <Checkbox
            label="Enable Shadows"
            description="Add realistic shadows to 3D elements"
            checked={settings?.shadowsEnabled}
            onChange={(e) => onSettingsChange({ ...settings, shadowsEnabled: e?.target?.checked })}
          />
        </div>
      </div>
      {/* Scene Preview */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">3D Scene Preview</h3>
            <p className="text-sm text-muted-foreground">Test visualization settings</p>
          </div>
          <Icon name="Eye" size={24} className="text-primary" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${previewScene ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span className="text-sm text-muted-foreground">
              {previewScene ? 'Preview Active' : 'Preview Inactive'}
            </span>
          </div>
          <Button
            variant={previewScene ? "destructive" : "default"}
            size="sm"
            iconName={previewScene ? "EyeOff" : "Eye"}
            onClick={() => setPreviewScene(!previewScene)}
          >
            {previewScene ? 'Hide Preview' : 'Show Preview'}
          </Button>
        </div>

        {previewScene && (
          <div className="mt-4 h-48 bg-muted rounded-lg border-2 border-dashed border-border flex items-center justify-center">
            <div className="text-center">
              <Icon name="Box" size={48} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">3D Scene Preview</p>
              <p className="text-xs text-muted-foreground">Visualization settings applied</p>
            </div>
          </div>
        )}
      </div>
      {/* Reset Options */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">
            Reset all visualization settings to recommended defaults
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

export default VisualizationSettings;