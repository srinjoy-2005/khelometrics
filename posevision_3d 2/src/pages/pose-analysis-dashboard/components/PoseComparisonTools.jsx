import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PoseComparisonTools = ({ sessions, onSessionSelect, selectedSessions }) => {
  const [comparisonMode, setComparisonMode] = useState('overlay');
  const [viewMode, setViewMode] = useState('3d');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  const sessionOptions = sessions?.map(session => ({
    value: session?.id,
    label: `${session?.name} - ${session?.date}`,
    description: `Duration: ${session?.duration} | Quality: ${session?.quality}`
  }));

  const comparisonModes = [
    { value: 'overlay', label: 'Overlay View' },
    { value: 'sidebyside', label: 'Side by Side' },
    { value: 'difference', label: 'Difference Analysis' }
  ];

  const viewModes = [
    { value: '3d', label: '3D Visualization' },
    { value: 'skeleton', label: 'Skeleton View' },
    { value: 'heatmap', label: 'Heat Map' },
    { value: 'trajectory', label: 'Trajectory Paths' }
  ];

  const speedOptions = [
    { value: 0.25, label: '0.25x' },
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 1.5, label: '1.5x' },
    { value: 2, label: '2x' }
  ];

  const keypointData = [
    { name: 'Nose', accuracy: 98, visibility: 'High', x: 320, y: 180, z: 0 },
    { name: 'Left Eye', accuracy: 96, visibility: 'High', x: 310, y: 170, z: -5 },
    { name: 'Right Eye', accuracy: 97, visibility: 'High', x: 330, y: 170, z: -5 },
    { name: 'Left Shoulder', accuracy: 94, visibility: 'High', x: 280, y: 220, z: -10 },
    { name: 'Right Shoulder', accuracy: 95, visibility: 'High', x: 360, y: 220, z: -10 },
    { name: 'Left Elbow', accuracy: 89, visibility: 'Medium', x: 250, y: 280, z: -15 },
    { name: 'Right Elbow', accuracy: 91, visibility: 'Medium', x: 390, y: 280, z: -15 },
    { name: 'Left Wrist', accuracy: 85, visibility: 'Medium', x: 220, y: 340, z: -20 },
    { name: 'Right Wrist', accuracy: 87, visibility: 'Medium', x: 420, y: 340, z: -20 }
  ];

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleFrameChange = (frame) => {
    setCurrentFrame(frame);
  };

  return (
    <div className="space-y-6">
      {/* Comparison Controls */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Pose Comparison Tools</h3>
          <div className="flex items-center space-x-2">
            <Icon name="GitCompare" size={20} className="text-primary" />
            <span className="text-sm text-muted-foreground">Compare Sessions</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Select
            label="Session A"
            options={sessionOptions}
            value={selectedSessions?.[0] || ''}
            onChange={(value) => onSessionSelect(0, value)}
            placeholder="Select first session"
          />
          <Select
            label="Session B"
            options={sessionOptions}
            value={selectedSessions?.[1] || ''}
            onChange={(value) => onSessionSelect(1, value)}
            placeholder="Select second session"
          />
          <Select
            label="Comparison Mode"
            options={comparisonModes}
            value={comparisonMode}
            onChange={setComparisonMode}
          />
          <Select
            label="View Mode"
            options={viewModes}
            value={viewMode}
            onChange={setViewMode}
          />
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              iconName="SkipBack"
              onClick={() => handleFrameChange(0)}
            />
            <Button
              variant="ghost"
              size="sm"
              iconName={isPlaying ? "Pause" : "Play"}
              onClick={togglePlayback}
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="SkipForward"
              onClick={() => handleFrameChange(100)}
            />
          </div>

          <div className="flex items-center space-x-4 flex-1 mx-6">
            <span className="text-sm text-muted-foreground">00:00</span>
            <div className="flex-1 relative">
              <input
                type="range"
                min="0"
                max="100"
                value={currentFrame}
                onChange={(e) => handleFrameChange(parseInt(e?.target?.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            <span className="text-sm text-muted-foreground">03:24</span>
          </div>

          <Select
            options={speedOptions}
            value={playbackSpeed}
            onChange={setPlaybackSpeed}
            className="w-20"
          />
        </div>
      </div>
      {/* Visualization Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Comparison View */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-foreground">
              {comparisonMode === 'overlay' ? 'Overlay Comparison' : 
               comparisonMode === 'sidebyside' ? 'Side by Side View' : 'Difference Analysis'}
            </h4>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" iconName="RotateCcw">Reset View</Button>
              <Button variant="ghost" size="sm" iconName="Maximize2">Fullscreen</Button>
            </div>
          </div>

          {/* 3D Visualization Canvas */}
          <div className="relative w-full h-96 bg-background border border-border rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {viewMode === '3d' && (
                <div className="relative w-full h-full">
                  {/* Mock 3D Scene */}
                  <div className="absolute inset-0 bg-gradient-to-br from-background via-muted to-background">
                    {/* Grid Lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-20">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-border)" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                    
                    {/* Mock Pose Keypoints */}
                    {keypointData?.map((point, index) => (
                      <div
                        key={index}
                        className="absolute w-3 h-3 rounded-full bg-primary border-2 border-primary-foreground transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `${(point?.x / 640) * 100}%`,
                          top: `${(point?.y / 480) * 100}%`,
                          zIndex: Math.round(point?.z + 10)
                        }}
                        title={`${point?.name}: ${point?.accuracy}%`}
                      />
                    ))}
                    
                    {/* Skeleton Connections */}
                    <svg className="absolute inset-0 w-full h-full">
                      <line x1="50%" y1="37.5%" x2="43.75%" y2="45.8%" stroke="var(--color-primary)" strokeWidth="2" opacity="0.8" />
                      <line x1="50%" y1="37.5%" x2="56.25%" y2="45.8%" stroke="var(--color-primary)" strokeWidth="2" opacity="0.8" />
                      <line x1="43.75%" y1="45.8%" x2="39%" y2="58.3%" stroke="var(--color-primary)" strokeWidth="2" opacity="0.8" />
                      <line x1="56.25%" y1="45.8%" x2="60.9%" y2="58.3%" stroke="var(--color-primary)" strokeWidth="2" opacity="0.8" />
                    </svg>
                  </div>
                  
                  {/* 3D Controls Overlay */}
                  <div className="absolute top-4 right-4 flex flex-col space-y-2">
                    <Button variant="ghost" size="sm" iconName="RotateCw" className="bg-background/80" />
                    <Button variant="ghost" size="sm" iconName="ZoomIn" className="bg-background/80" />
                    <Button variant="ghost" size="sm" iconName="ZoomOut" className="bg-background/80" />
                  </div>
                </div>
              )}

              {viewMode === 'trajectory' && (
                <div className="relative w-full h-full bg-background">
                  <svg className="w-full h-full">
                    {/* Trajectory Paths */}
                    <path
                      d="M 100 200 Q 200 100 300 200 T 500 200"
                      stroke="var(--color-accent)"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="5,5"
                      opacity="0.8"
                    />
                    <path
                      d="M 120 220 Q 220 120 320 220 T 520 220"
                      stroke="var(--color-secondary)"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="5,5"
                      opacity="0.8"
                    />
                  </svg>
                  <div className="absolute bottom-4 left-4 flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-accent rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Session A</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-secondary rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Session B</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Keypoint Analysis Panel */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-foreground">Keypoint Analysis</h4>
            <Icon name="Target" size={20} className="text-muted-foreground" />
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {keypointData?.map((point, index) => (
              <div key={index} className="p-3 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{point?.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    point?.visibility === 'High' ? 'bg-success text-success-foreground' :
                    point?.visibility === 'Medium' ? 'bg-warning text-warning-foreground' :
                    'bg-error text-error-foreground'
                  }`}>
                    {point?.visibility}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Accuracy: {point?.accuracy}%</span>
                  <span>({point?.x}, {point?.y}, {point?.z})</span>
                </div>
                <div className="w-full bg-border rounded-full h-2 mt-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${point?.accuracy}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoseComparisonTools;