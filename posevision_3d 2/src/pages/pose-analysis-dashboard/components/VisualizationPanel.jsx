import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VisualizationPanel = ({ currentTime, selectedFilters, poseData }) => {
  const canvasRef = useRef(null);
  const [viewMode, setViewMode] = useState('3d');
  const [cameraAngle, setCameraAngle] = useState({ x: 0, y: 0, z: 5 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showTrajectory, setShowTrajectory] = useState(false);
  const [lightingMode, setLightingMode] = useState('dynamic');

  const viewModes = [
    { id: '3d', name: '3D Pose', icon: 'Box' },
    { id: 'skeleton', name: 'Skeleton', icon: 'GitBranch' },
    { id: 'heatmap', name: 'Heat Map', icon: 'Thermometer' },
    { id: 'wireframe', name: 'Wireframe', icon: 'Grid3x3' }
  ];

  const keypointConnections = [
    [0, 1], [0, 2], [1, 3], [2, 4], // Head connections
    [5, 6], [5, 7], [7, 9], [6, 8], [8, 10], // Arm connections
    [5, 11], [6, 12], [11, 12], // Torso connections
    [11, 13], [13, 15], [12, 14], [14, 16] // Leg connections
  ];

  const mockKeypoints = [
    { id: 0, name: 'nose', x: 320, y: 180, z: 0, confidence: 0.98 },
    { id: 1, name: 'left_eye', x: 310, y: 170, z: -2, confidence: 0.96 },
    { id: 2, name: 'right_eye', x: 330, y: 170, z: -2, confidence: 0.97 },
    { id: 3, name: 'left_ear', x: 300, y: 175, z: -5, confidence: 0.89 },
    { id: 4, name: 'right_ear', x: 340, y: 175, z: -5, confidence: 0.91 },
    { id: 5, name: 'left_shoulder', x: 280, y: 220, z: -10, confidence: 0.94 },
    { id: 6, name: 'right_shoulder', x: 360, y: 220, z: -10, confidence: 0.95 },
    { id: 7, name: 'left_elbow', x: 250, y: 280, z: -15, confidence: 0.89 },
    { id: 8, name: 'right_elbow', x: 390, y: 280, z: -15, confidence: 0.91 },
    { id: 9, name: 'left_wrist', x: 220, y: 340, z: -20, confidence: 0.85 },
    { id: 10, name: 'right_wrist', x: 420, y: 340, z: -20, confidence: 0.87 },
    { id: 11, name: 'left_hip', x: 290, y: 360, z: -8, confidence: 0.92 },
    { id: 12, name: 'right_hip', x: 350, y: 360, z: -8, confidence: 0.93 },
    { id: 13, name: 'left_knee', x: 285, y: 450, z: -12, confidence: 0.88 },
    { id: 14, name: 'right_knee', x: 355, y: 450, z: -12, confidence: 0.90 },
    { id: 15, name: 'left_ankle', x: 280, y: 540, z: -15, confidence: 0.86 },
    { id: 16, name: 'right_ankle', x: 360, y: 540, z: -15, confidence: 0.88 }
  ];

  const trajectoryData = [
    { time: 0, points: mockKeypoints },
    { time: 25, points: mockKeypoints?.map(p => ({ ...p, x: p?.x + Math.sin(0.5) * 10, y: p?.y + Math.cos(0.5) * 5 })) },
    { time: 50, points: mockKeypoints?.map(p => ({ ...p, x: p?.x + Math.sin(1) * 15, y: p?.y + Math.cos(1) * 8 })) },
    { time: 75, points: mockKeypoints?.map(p => ({ ...p, x: p?.x + Math.sin(1.5) * 12, y: p?.y + Math.cos(1.5) * 6 })) },
    { time: 100, points: mockKeypoints }
  ];

  useEffect(() => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const ctx = canvas?.getContext('2d');
    const rect = canvas?.getBoundingClientRect();
    canvas.width = rect?.width * window.devicePixelRatio;
    canvas.height = rect?.height * window.devicePixelRatio;
    ctx?.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.fillStyle = 'var(--color-background)';
    ctx?.fillRect(0, 0, rect?.width, rect?.height);

    // Draw grid if enabled
    if (showGrid) {
      drawGrid(ctx, rect?.width, rect?.height);
    }

    // Draw pose based on view mode
    switch (viewMode) {
      case '3d':
        draw3DPose(ctx, rect?.width, rect?.height);
        break;
      case 'skeleton':
        drawSkeleton(ctx, rect?.width, rect?.height);
        break;
      case 'heatmap':
        drawHeatmap(ctx, rect?.width, rect?.height);
        break;
      case 'wireframe':
        drawWireframe(ctx, rect?.width, rect?.height);
        break;
    }

    // Draw trajectory if enabled
    if (showTrajectory) {
      drawTrajectory(ctx, rect?.width, rect?.height);
    }
  }, [viewMode, currentTime, showGrid, showTrajectory, cameraAngle]);

  const drawGrid = (ctx, width, height) => {
    ctx.strokeStyle = 'var(--color-border)';
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.3;

    const gridSize = 40;
    for (let x = 0; x <= width; x += gridSize) {
      ctx?.beginPath();
      ctx?.moveTo(x, 0);
      ctx?.lineTo(x, height);
      ctx?.stroke();
    }
    for (let y = 0; y <= height; y += gridSize) {
      ctx?.beginPath();
      ctx?.moveTo(0, y);
      ctx?.lineTo(width, y);
      ctx?.stroke();
    }
    ctx.globalAlpha = 1;
  };

  const draw3DPose = (ctx, width, height) => {
    const scale = Math.min(width, height) / 640;
    const offsetX = width / 2 - 320 * scale;
    const offsetY = height / 2 - 360 * scale;

    // Draw connections first
    ctx.strokeStyle = 'var(--color-primary)';
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.8;

    keypointConnections?.forEach(([startIdx, endIdx]) => {
      const start = mockKeypoints?.[startIdx];
      const end = mockKeypoints?.[endIdx];
      
      if (start?.confidence > 0.5 && end?.confidence > 0.5) {
        ctx?.beginPath();
        ctx?.moveTo(start?.x * scale + offsetX, start?.y * scale + offsetY);
        ctx?.lineTo(end?.x * scale + offsetX, end?.y * scale + offsetY);
        ctx?.stroke();
      }
    });

    // Draw keypoints
    mockKeypoints?.forEach((point, index) => {
      if (point?.confidence > 0.5) {
        let x = point?.x * scale + offsetX;
        let y = point?.y * scale + offsetY;
        const radius = 6 + (point?.confidence * 4);

        // Create gradient for 3D effect
        const gradient = ctx?.createRadialGradient(x, y, 0, x, y, radius);
        gradient?.addColorStop(0, 'var(--color-accent)');
        gradient?.addColorStop(1, 'var(--color-primary)');

        ctx.fillStyle = gradient;
        ctx.globalAlpha = point?.confidence;
        ctx?.beginPath();
        ctx?.arc(x, y, radius, 0, 2 * Math.PI);
        ctx?.fill();

        // Add confidence indicator
        ctx.fillStyle = 'var(--color-foreground)';
        ctx.font = '10px monospace';
        ctx.globalAlpha = 0.7;
        ctx?.fillText(Math.round(point?.confidence * 100) + '%', x + 10, y - 10);
      }
    });

    ctx.globalAlpha = 1;
  };

  const drawSkeleton = (ctx, width, height) => {
    const scale = Math.min(width, height) / 640;
    const offsetX = width / 2 - 320 * scale;
    const offsetY = height / 2 - 360 * scale;

    ctx.strokeStyle = 'var(--color-success)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    keypointConnections?.forEach(([startIdx, endIdx]) => {
      const start = mockKeypoints?.[startIdx];
      const end = mockKeypoints?.[endIdx];
      
      if (start?.confidence > 0.5 && end?.confidence > 0.5) {
        ctx.globalAlpha = Math.min(start?.confidence, end?.confidence);
        ctx?.beginPath();
        ctx?.moveTo(start?.x * scale + offsetX, start?.y * scale + offsetY);
        ctx?.lineTo(end?.x * scale + offsetX, end?.y * scale + offsetY);
        ctx?.stroke();
      }
    });

    // Draw joints
    ctx.fillStyle = 'var(--color-success)';
    mockKeypoints?.forEach((point) => {
      if (point?.confidence > 0.5) {
        ctx.globalAlpha = point?.confidence;
        ctx?.beginPath();
        ctx?.arc(point?.x * scale + offsetX, point?.y * scale + offsetY, 4, 0, 2 * Math.PI);
        ctx?.fill();
      }
    });

    ctx.globalAlpha = 1;
  };

  const drawHeatmap = (ctx, width, height) => {
    const scale = Math.min(width, height) / 640;
    const offsetX = width / 2 - 320 * scale;
    const offsetY = height / 2 - 360 * scale;

    mockKeypoints?.forEach((point) => {
      if (point?.confidence > 0.3) {
        let x = point?.x * scale + offsetX;
        let y = point?.y * scale + offsetY;
        const radius = 30 * point?.confidence;

        const gradient = ctx?.createRadialGradient(x, y, 0, x, y, radius);
        
        // Color based on confidence
        if (point?.confidence > 0.8) {
          gradient?.addColorStop(0, 'rgba(16, 185, 129, 0.8)'); // Green
          gradient?.addColorStop(1, 'rgba(16, 185, 129, 0)');
        } else if (point?.confidence > 0.6) {
          gradient?.addColorStop(0, 'rgba(245, 158, 11, 0.8)'); // Yellow
          gradient?.addColorStop(1, 'rgba(245, 158, 11, 0)');
        } else {
          gradient?.addColorStop(0, 'rgba(239, 68, 68, 0.8)'); // Red
          gradient?.addColorStop(1, 'rgba(239, 68, 68, 0)');
        }

        ctx.fillStyle = gradient;
        ctx?.beginPath();
        ctx?.arc(x, y, radius, 0, 2 * Math.PI);
        ctx?.fill();
      }
    });
  };

  const drawWireframe = (ctx, width, height) => {
    const scale = Math.min(width, height) / 640;
    const offsetX = width / 2 - 320 * scale;
    const offsetY = height / 2 - 360 * scale;

    ctx.strokeStyle = 'var(--color-secondary)';
    ctx.lineWidth = 1;
    ctx?.setLineDash([5, 5]);

    keypointConnections?.forEach(([startIdx, endIdx]) => {
      const start = mockKeypoints?.[startIdx];
      const end = mockKeypoints?.[endIdx];
      
      if (start?.confidence > 0.5 && end?.confidence > 0.5) {
        ctx.globalAlpha = 0.6;
        ctx?.beginPath();
        ctx?.moveTo(start?.x * scale + offsetX, start?.y * scale + offsetY);
        ctx?.lineTo(end?.x * scale + offsetX, end?.y * scale + offsetY);
        ctx?.stroke();
      }
    });

    ctx?.setLineDash([]);
    ctx.strokeStyle = 'var(--color-secondary)';
    ctx.fillStyle = 'var(--color-background)';
    ctx.lineWidth = 2;

    mockKeypoints?.forEach((point) => {
      if (point?.confidence > 0.5) {
        let x = point?.x * scale + offsetX;
        let y = point?.y * scale + offsetY;
        
        ctx.globalAlpha = point?.confidence;
        ctx?.beginPath();
        ctx?.arc(x, y, 5, 0, 2 * Math.PI);
        ctx?.fill();
        ctx?.stroke();
      }
    });

    ctx.globalAlpha = 1;
  };

  const drawTrajectory = (ctx, width, height) => {
    const scale = Math.min(width, height) / 640;
    const offsetX = width / 2 - 320 * scale;
    const offsetY = height / 2 - 360 * scale;

    // Draw trajectory paths for key joints
    const keyJoints = [9, 10, 15, 16]; // Wrists and ankles
    const colors = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-secondary)'];

    keyJoints?.forEach((jointIdx, colorIdx) => {
      ctx.strokeStyle = colors?.[colorIdx];
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.7;
      ctx?.setLineDash([3, 3]);

      ctx?.beginPath();
      trajectoryData?.forEach((frame, frameIdx) => {
        const point = frame?.points?.[jointIdx];
        let x = point?.x * scale + offsetX;
        let y = point?.y * scale + offsetY;
        
        if (frameIdx === 0) {
          ctx?.moveTo(x, y);
        } else {
          ctx?.lineTo(x, y);
        }
      });
      ctx?.stroke();

      ctx?.setLineDash([]);
    });

    ctx.globalAlpha = 1;
  };

  const resetCamera = () => {
    setCameraAngle({ x: 0, y: 0, z: 5 });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`bg-card border border-border rounded-lg ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-foreground">3D Pose Visualization</h3>
          <div className="flex items-center space-x-2">
            {viewModes?.map((mode) => (
              <Button
                key={mode?.id}
                variant={viewMode === mode?.id ? 'default' : 'ghost'}
                size="sm"
                iconName={mode?.icon}
                onClick={() => setViewMode(mode?.id)}
                className="text-xs"
              >
                {mode?.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={showGrid ? 'default' : 'ghost'}
            size="sm"
            iconName="Grid3x3"
            onClick={() => setShowGrid(!showGrid)}
          />
          <Button
            variant={showTrajectory ? 'default' : 'ghost'}
            size="sm"
            iconName="Route"
            onClick={() => setShowTrajectory(!showTrajectory)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            onClick={resetCamera}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName={isFullscreen ? "Minimize2" : "Maximize2"}
            onClick={toggleFullscreen}
          />
        </div>
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full h-96 bg-background"
          style={{ height: isFullscreen ? 'calc(100vh - 200px)' : '384px' }}
        />

        {/* 3D Controls Overlay */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-2 space-y-1">
            <Button variant="ghost" size="sm" iconName="RotateCw" className="w-full">
              Rotate
            </Button>
            <Button variant="ghost" size="sm" iconName="ZoomIn" className="w-full">
              Zoom In
            </Button>
            <Button variant="ghost" size="sm" iconName="ZoomOut" className="w-full">
              Zoom Out
            </Button>
            <Button variant="ghost" size="sm" iconName="Move" className="w-full">
              Pan
            </Button>
          </div>
        </div>

        {/* Pose Information Overlay */}
        <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm rounded-lg p-3">
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span className="text-foreground">Keypoints: {mockKeypoints?.filter(p => p?.confidence > 0.5)?.length}/17</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Activity" size={16} className="text-success" />
              <span className="text-foreground">Avg Confidence: {Math.round(mockKeypoints?.reduce((sum, p) => sum + p?.confidence, 0) / mockKeypoints?.length * 100)}%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-accent" />
              <span className="text-foreground">Frame: {Math.round(currentTime)}/100</span>
            </div>
          </div>
        </div>

        {/* View Mode Info */}
        <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="flex items-center space-x-2">
            <Icon name={viewModes?.find(m => m?.id === viewMode)?.icon || 'Box'} size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {viewModes?.find(m => m?.id === viewMode)?.name} View
            </span>
          </div>
        </div>
      </div>
      {/* Visualization Settings */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Lighting</label>
            <select 
              value={lightingMode}
              onChange={(e) => setLightingMode(e?.target?.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground text-sm"
            >
              <option value="dynamic">Dynamic</option>
              <option value="ambient">Ambient</option>
              <option value="directional">Directional</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Camera Distance</label>
            <input
              type="range"
              min="2"
              max="10"
              step="0.5"
              value={cameraAngle?.z}
              onChange={(e) => setCameraAngle(prev => ({ ...prev, z: parseFloat(e?.target?.value) }))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Confidence Filter</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selectedFilters?.confidenceThreshold || 50}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualizationPanel;