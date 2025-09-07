import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const Visualization3DPanel = ({ 
  poseData, 
  isRecording, 
  onExportData,
  onSceneReset 
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [sceneControls, setSceneControls] = useState({
    zoom: 1,
    rotationX: 0,
    rotationY: 0,
    panX: 0,
    panY: 0
  });
  const [visualSettings, setVisualSettings] = useState({
    lighting: 'dynamic',
    particleTrails: true,
    motionBlur: false,
    colorScheme: 'rainbow'
  });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  const lightingOptions = [
    { value: 'dynamic', label: 'Dynamic Lighting' },
    { value: 'ambient', label: 'Ambient Only' },
    { value: 'directional', label: 'Directional' }
  ];

  const colorSchemeOptions = [
    { value: 'rainbow', label: 'Rainbow' },
    { value: 'neon', label: 'Neon Blue' },
    { value: 'fire', label: 'Fire' },
    { value: 'ocean', label: 'Ocean' }
  ];

  // Mock 3D pose keypoints data
  const mockPoseKeypoints = [
    { name: 'nose', x: 0, y: 0, z: 0, confidence: 0.95 },
    { name: 'leftEye', x: -0.1, y: 0.05, z: 0.02, confidence: 0.92 },
    { name: 'rightEye', x: 0.1, y: 0.05, z: 0.02, confidence: 0.91 },
    { name: 'leftShoulder', x: -0.2, y: -0.3, z: 0, confidence: 0.88 },
    { name: 'rightShoulder', x: 0.2, y: -0.3, z: 0, confidence: 0.89 },
    { name: 'leftElbow', x: -0.3, y: -0.5, z: -0.1, confidence: 0.85 },
    { name: 'rightElbow', x: 0.3, y: -0.5, z: -0.1, confidence: 0.87 },
    { name: 'leftWrist', x: -0.4, y: -0.7, z: -0.2, confidence: 0.82 },
    { name: 'rightWrist', x: 0.4, y: -0.7, z: -0.2, confidence: 0.84 },
    { name: 'leftHip', x: -0.15, y: -0.8, z: 0, confidence: 0.90 },
    { name: 'rightHip', x: 0.15, y: -0.8, z: 0, confidence: 0.91 },
    { name: 'leftKnee', x: -0.2, y: -1.2, z: 0.1, confidence: 0.86 },
    { name: 'rightKnee', x: 0.2, y: -1.2, z: 0.1, confidence: 0.88 },
    { name: 'leftAnkle', x: -0.25, y: -1.6, z: 0, confidence: 0.83 },
    { name: 'rightAnkle', x: 0.25, y: -1.6, z: 0, confidence: 0.85 }
  ];

  useEffect(() => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const ctx = canvas?.getContext('2d');
    const animate = () => {
      render3DScene(ctx);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef?.current) {
        cancelAnimationFrame(animationRef?.current);
      }
    };
  }, [sceneControls, visualSettings, poseData]);

  const render3DScene = (ctx) => {
    const canvas = ctx?.canvas;
    canvas.width = canvas?.offsetWidth;
    canvas.height = canvas?.offsetHeight;

    // Clear canvas with dark background
    ctx.fillStyle = '#0A0A0B';
    ctx?.fillRect(0, 0, canvas?.width, canvas?.height);

    // Draw 3D grid
    drawGrid(ctx);

    // Draw 3D pose skeleton
    draw3DPose(ctx);

    // Draw particle trails if enabled
    if (visualSettings?.particleTrails) {
      drawParticleTrails(ctx);
    }

    // Draw coordinate axes
    drawAxes(ctx);
  };

  const drawGrid = (ctx) => {
    const { width, height } = ctx?.canvas;
    const centerX = width / 2;
    const centerY = height / 2;
    const gridSize = 50 * sceneControls?.zoom;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    // Horizontal lines
    for (let i = -10; i <= 10; i++) {
      const y = centerY + i * gridSize + sceneControls?.panY;
      ctx?.beginPath();
      ctx?.moveTo(0, y);
      ctx?.lineTo(width, y);
      ctx?.stroke();
    }

    // Vertical lines
    for (let i = -10; i <= 10; i++) {
      const x = centerX + i * gridSize + sceneControls?.panX;
      ctx?.beginPath();
      ctx?.moveTo(x, 0);
      ctx?.lineTo(x, height);
      ctx?.stroke();
    }
  };

  const draw3DPose = (ctx) => {
    const { width, height } = ctx?.canvas;
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 200 * sceneControls?.zoom;

    // Project 3D points to 2D
    const projectedPoints = mockPoseKeypoints?.map(point => {
      const rotatedX = point?.x * Math.cos(sceneControls?.rotationY) - point?.z * Math.sin(sceneControls?.rotationY);
      const rotatedZ = point?.x * Math.sin(sceneControls?.rotationY) + point?.z * Math.cos(sceneControls?.rotationY);
      const rotatedY = point?.y * Math.cos(sceneControls?.rotationX) - rotatedZ * Math.sin(sceneControls?.rotationX);

      return {
        ...point,
        screenX: centerX + rotatedX * scale + sceneControls?.panX,
        screenY: centerY + rotatedY * scale + sceneControls?.panY,
        depth: rotatedZ
      };
    });

    // Draw skeleton connections
    const connections = [
      ['leftShoulder', 'rightShoulder'],
      ['leftShoulder', 'leftElbow'],
      ['leftElbow', 'leftWrist'],
      ['rightShoulder', 'rightElbow'],
      ['rightElbow', 'rightWrist'],
      ['leftShoulder', 'leftHip'],
      ['rightShoulder', 'rightHip'],
      ['leftHip', 'rightHip'],
      ['leftHip', 'leftKnee'],
      ['leftKnee', 'leftAnkle'],
      ['rightHip', 'rightKnee'],
      ['rightKnee', 'rightAnkle']
    ];

    ctx.lineWidth = 3;
    connections?.forEach(([start, end]) => {
      const startPoint = projectedPoints?.find(p => p?.name === start);
      const endPoint = projectedPoints?.find(p => p?.name === end);

      if (startPoint && endPoint && startPoint?.confidence > 0.5 && endPoint?.confidence > 0.5) {
        const gradient = ctx?.createLinearGradient(
          startPoint?.screenX, startPoint?.screenY,
          endPoint?.screenX, endPoint?.screenY
        );
        
        if (visualSettings?.colorScheme === 'rainbow') {
          gradient?.addColorStop(0, '#00F5FF');
          gradient?.addColorStop(1, '#7C3AED');
        } else if (visualSettings?.colorScheme === 'neon') {
          gradient?.addColorStop(0, '#00F5FF');
          gradient?.addColorStop(1, '#0080FF');
        } else if (visualSettings?.colorScheme === 'fire') {
          gradient?.addColorStop(0, '#FF6B35');
          gradient?.addColorStop(1, '#FF0000');
        } else {
          gradient?.addColorStop(0, '#10B981');
          gradient?.addColorStop(1, '#0080FF');
        }

        ctx.strokeStyle = gradient;
        ctx?.beginPath();
        ctx?.moveTo(startPoint?.screenX, startPoint?.screenY);
        ctx?.lineTo(endPoint?.screenX, endPoint?.screenY);
        ctx?.stroke();
      }
    });

    // Draw keypoints
    projectedPoints?.forEach(point => {
      if (point?.confidence > 0.5) {
        const radius = 8 * sceneControls?.zoom;
        const alpha = point?.confidence;

        // Color based on confidence and scheme
        let color;
        if (visualSettings?.colorScheme === 'rainbow') {
          const hue = point?.confidence * 120;
          color = `hsla(${hue}, 100%, 50%, ${alpha})`;
        } else if (visualSettings?.colorScheme === 'neon') {
          color = `rgba(0, 245, 255, ${alpha})`;
        } else if (visualSettings?.colorScheme === 'fire') {
          color = `rgba(255, 107, 53, ${alpha})`;
        } else {
          color = `rgba(16, 185, 129, ${alpha})`;
        }

        ctx.fillStyle = color;
        ctx?.beginPath();
        ctx?.arc(point?.screenX, point?.screenY, radius, 0, 2 * Math.PI);
        ctx?.fill();

        // Draw confidence text
        ctx.fillStyle = 'white';
        ctx.font = '10px Inter';
        ctx.textAlign = 'center';
        ctx?.fillText(
          `${Math.round(point?.confidence * 100)}%`,
          point?.screenX,
          point?.screenY - radius - 5
        );
      }
    });
  };

  const drawParticleTrails = (ctx) => {
    // Simulate particle trails for motion
    const time = Date.now() * 0.001;
    for (let i = 0; i < 20; i++) {
      const x = ctx?.canvas?.width / 2 + Math.sin(time + i * 0.5) * 100;
      const y = ctx?.canvas?.height / 2 + Math.cos(time + i * 0.3) * 80;
      const alpha = (20 - i) / 20 * 0.3;

      ctx.fillStyle = `rgba(0, 245, 255, ${alpha})`;
      ctx?.beginPath();
      ctx?.arc(x, y, 2, 0, 2 * Math.PI);
      ctx?.fill();
    }
  };

  const drawAxes = (ctx) => {
    const { width, height } = ctx?.canvas;
    const centerX = width / 2 + sceneControls?.panX;
    const centerY = height / 2 + sceneControls?.panY;
    const axisLength = 100 * sceneControls?.zoom;

    ctx.lineWidth = 2;

    // X-axis (red)
    ctx.strokeStyle = '#EF4444';
    ctx?.beginPath();
    ctx?.moveTo(centerX, centerY);
    ctx?.lineTo(centerX + axisLength, centerY);
    ctx?.stroke();

    // Y-axis (green)
    ctx.strokeStyle = '#10B981';
    ctx?.beginPath();
    ctx?.moveTo(centerX, centerY);
    ctx?.lineTo(centerX, centerY - axisLength);
    ctx?.stroke();

    // Z-axis (blue) - simulated depth
    ctx.strokeStyle = '#3B82F6';
    ctx?.beginPath();
    ctx?.moveTo(centerX, centerY);
    ctx?.lineTo(centerX - axisLength * 0.5, centerY + axisLength * 0.5);
    ctx?.stroke();
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setLastMousePos({ x: e?.clientX, y: e?.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const deltaX = e?.clientX - lastMousePos?.x;
    const deltaY = e?.clientY - lastMousePos?.y;

    if (e?.shiftKey) {
      // Pan mode
      setSceneControls(prev => ({
        ...prev,
        panX: prev?.panX + deltaX,
        panY: prev?.panY + deltaY
      }));
    } else {
      // Rotate mode
      setSceneControls(prev => ({
        ...prev,
        rotationY: prev?.rotationY + deltaX * 0.01,
        rotationX: prev?.rotationX + deltaY * 0.01
      }));
    }

    setLastMousePos({ x: e?.clientX, y: e?.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e?.preventDefault();
    const zoomFactor = e?.deltaY > 0 ? 0.9 : 1.1;
    setSceneControls(prev => ({
      ...prev,
      zoom: Math.max(0.1, Math.min(3, prev?.zoom * zoomFactor))
    }));
  };

  const resetScene = () => {
    setSceneControls({
      zoom: 1,
      rotationX: 0,
      rotationY: 0,
      panX: 0,
      panY: 0
    });
    onSceneReset?.();
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden h-full flex flex-col">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Box" size={20} className="text-primary" />
            <h2 className="text-lg font-semibold text-foreground">3D Pose Visualization</h2>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="RotateCcw"
              onClick={resetScene}
            >
              Reset View
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              onClick={onExportData}
            >
              Export
            </Button>
          </div>
        </div>

        {/* Visual Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Lighting"
            options={lightingOptions}
            value={visualSettings?.lighting}
            onChange={(value) => setVisualSettings(prev => ({ ...prev, lighting: value }))}
            className="text-sm"
          />
          <Select
            label="Color Scheme"
            options={colorSchemeOptions}
            value={visualSettings?.colorScheme}
            onChange={(value) => setVisualSettings(prev => ({ ...prev, colorScheme: value }))}
            className="text-sm"
          />
        </div>

        {/* Visual Effects Toggles */}
        <div className="flex items-center space-x-4 mt-4">
          <Button
            variant={visualSettings?.particleTrails ? "default" : "outline"}
            size="sm"
            iconName="Sparkles"
            onClick={() => setVisualSettings(prev => ({ ...prev, particleTrails: !prev?.particleTrails }))}
          >
            Particles
          </Button>
          <Button
            variant={visualSettings?.motionBlur ? "default" : "outline"}
            size="sm"
            iconName="Zap"
            onClick={() => setVisualSettings(prev => ({ ...prev, motionBlur: !prev?.motionBlur }))}
          >
            Motion Blur
          </Button>
        </div>
      </div>
      {/* 3D Canvas */}
      <div className="flex-1 relative bg-background overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        />

        {/* Scene Controls Info */}
        <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <div className="text-xs text-muted-foreground">
            <div>Zoom: {(sceneControls?.zoom * 100)?.toFixed(0)}%</div>
            <div>Rotation: {Math.round(sceneControls?.rotationY * 57.3)}°</div>
            <div className="mt-2 text-xs">
              <div>Drag: Rotate</div>
              <div>Shift+Drag: Pan</div>
              <div>Scroll: Zoom</div>
            </div>
          </div>
        </div>

        {/* Recording Indicator */}
        {isRecording && (
          <div className="absolute bottom-4 left-4 bg-error/20 border border-error rounded-lg p-2 flex items-center space-x-2">
            <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
            <span className="text-sm font-mono text-error">Recording 3D Data</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Visualization3DPanel;