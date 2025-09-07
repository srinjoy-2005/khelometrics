import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const VideoFeedPanel = ({ 
  isRecording, 
  onToggleRecording, 
  poseKeypoints, 
  confidenceScore,
  detectionAccuracy,
  onCameraChange,
  onResolutionChange 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraDevices, setCameraDevices] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState('');
  const [selectedResolution, setSelectedResolution] = useState('720p');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const resolutionOptions = [
    { value: '480p', label: '480p (640x480)' },
    { value: '720p', label: '720p (1280x720)' },
    { value: '1080p', label: '1080p (1920x1080)' }
  ];

  const getResolutionConstraints = (resolution) => {
    const constraints = {
      '480p': { width: 640, height: 480 },
      '720p': { width: 1280, height: 720 },
      '1080p': { width: 1920, height: 1080 }
    };
    return constraints?.[resolution] || constraints?.['720p'];
  };

  useEffect(() => {
    initializeCamera();
    return () => {
      if (streamRef?.current) {
        streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (selectedCamera) {
      switchCamera(selectedCamera);
    }
  }, [selectedCamera, selectedResolution]);

  const initializeCamera = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get available camera devices
      const devices = await navigator.mediaDevices?.enumerateDevices();
      const videoDevices = devices?.filter(device => device?.kind === 'videoinput');
      
      const cameraOptions = videoDevices?.map(device => ({
        value: device?.deviceId,
        label: device?.label || `Camera ${device?.deviceId?.slice(0, 8)}`
      }));

      setCameraDevices(cameraOptions);

      if (cameraOptions?.length > 0) {
        setSelectedCamera(cameraOptions?.[0]?.value);
        await startCamera(cameraOptions?.[0]?.value);
      } else {
        throw new Error('No camera devices found');
      }
    } catch (err) {
      setError('Failed to access camera. Please check permissions.');
      console.error('Camera initialization error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const startCamera = async (deviceId) => {
    try {
      if (streamRef?.current) {
        streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      }

      const constraints = {
        video: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          ...getResolutionConstraints(selectedResolution),
          frameRate: { ideal: 60, min: 30 }
        }
      };

      const stream = await navigator.mediaDevices?.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        videoRef?.current?.play();
      }
    } catch (err) {
      setError('Failed to start camera stream');
      console.error('Camera start error:', err);
    }
  };

  const switchCamera = async (deviceId) => {
    await startCamera(deviceId);
    onCameraChange?.(deviceId);
  };

  const handleResolutionChange = (resolution) => {
    setSelectedResolution(resolution);
    onResolutionChange?.(resolution);
  };

  const drawPoseKeypoints = () => {
    if (!canvasRef?.current || !videoRef?.current || !poseKeypoints) return;

    const canvas = canvasRef?.current;
    const video = videoRef?.current;
    const ctx = canvas?.getContext('2d');

    canvas.width = video?.videoWidth;
    canvas.height = video?.videoHeight;

    ctx?.clearRect(0, 0, canvas?.width, canvas?.height);

    // Draw pose keypoints
    poseKeypoints?.forEach((keypoint, index) => {
      if (keypoint?.confidence > 0.3) {
        const { x, y } = keypoint;
        const confidence = keypoint?.confidence;
        
        // Color based on confidence
        const hue = confidence * 120; // Green to red
        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        ctx.strokeStyle = `hsl(${hue}, 100%, 40%)`;
        
        // Draw keypoint
        ctx?.beginPath();
        ctx?.arc(x, y, 6, 0, 2 * Math.PI);
        ctx?.fill();
        ctx?.stroke();

        // Draw confidence text
        ctx.fillStyle = 'white';
        ctx.font = '12px Inter';
        ctx?.fillText(`${Math.round(confidence * 100)}%`, x + 10, y - 10);
      }
    });

    // Draw skeleton connections
    const connections = [
      [5, 6], [5, 7], [7, 9], [6, 8], [8, 10], // Arms
      [11, 12], [11, 13], [13, 15], [12, 14], [14, 16], // Legs
      [5, 11], [6, 12] // Torso
    ];

    ctx.strokeStyle = 'rgba(0, 245, 255, 0.8)';
    ctx.lineWidth = 3;

    connections?.forEach(([startIdx, endIdx]) => {
      const startPoint = poseKeypoints?.[startIdx];
      const endPoint = poseKeypoints?.[endIdx];

      if (startPoint?.confidence > 0.3 && endPoint?.confidence > 0.3) {
        ctx?.beginPath();
        ctx?.moveTo(startPoint?.x, startPoint?.y);
        ctx?.lineTo(endPoint?.x, endPoint?.y);
        ctx?.stroke();
      }
    });
  };

  useEffect(() => {
    const interval = setInterval(drawPoseKeypoints, 16); // ~60fps
    return () => clearInterval(interval);
  }, [poseKeypoints]);

  if (error) {
    return (
      <div className="bg-card border border-border rounded-xl p-8 flex flex-col items-center justify-center h-full">
        <Icon name="AlertCircle" size={48} className="text-error mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Camera Error</h3>
        <p className="text-muted-foreground text-center mb-4">{error}</p>
        <Button onClick={initializeCamera} iconName="RefreshCw">
          Retry Camera Access
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden h-full flex flex-col">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Camera" size={20} className="text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Live Video Feed</h2>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-error animate-pulse' : 'bg-muted'}`} />
            <span className="text-sm font-mono text-muted-foreground">
              {isRecording ? 'RECORDING' : 'READY'}
            </span>
          </div>
        </div>

        {/* Camera Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Camera Device"
            options={cameraDevices}
            value={selectedCamera}
            onChange={setSelectedCamera}
            disabled={isLoading}
            className="text-sm"
          />
          <Select
            label="Resolution"
            options={resolutionOptions}
            value={selectedResolution}
            onChange={handleResolutionChange}
            disabled={isLoading}
            className="text-sm"
          />
        </div>
      </div>

      {/* Video Container */}
      <div className="flex-1 relative bg-background">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Icon name="Loader2" size={32} className="text-primary animate-spin mb-2" />
              <p className="text-muted-foreground">Initializing camera...</p>
            </div>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          </>
        )}

        {/* Pose Detection Stats Overlay */}
        <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm rounded-lg p-3 space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-mono text-foreground">
              Confidence: {Math.round(confidenceScore)}%
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Activity" size={16} className="text-success" />
            <span className="text-sm font-mono text-foreground">
              Accuracy: {Math.round(detectionAccuracy)}%
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-sm font-mono text-foreground">
              60 FPS
            </span>
          </div>
        </div>

        {/* Recording Controls Overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <Button
            variant={isRecording ? "destructive" : "default"}
            size="lg"
            iconName={isRecording ? "Square" : "Circle"}
            onClick={onToggleRecording}
            className="shadow-lg"
          >
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoFeedPanel;