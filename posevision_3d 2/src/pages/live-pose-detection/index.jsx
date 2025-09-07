import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import VideoFeedPanel from './components/VideoFeedPanel';
import Visualization3DPanel from './components/Visualization3DPanel';
import ControlToolbar from './components/ControlToolbar';
import SessionStatsPanel from './components/SessionStatsPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LivePoseDetection = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isMultiPose, setIsMultiPose] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Mock pose detection data
  const [poseData, setPoseData] = useState({
    keypoints: [],
    confidence: 0,
    accuracy: 0
  });

  // Session statistics
  const [sessionStats, setSessionStats] = useState({
    duration: 0,
    avgConfidence: 0,
    accuracy: 0,
    fps: 60,
    dataPoints: 0,
    dataRate: 60,
    hasData: false
  });

  // Mock real-time pose data simulation
  useEffect(() => {
    let interval = setInterval(() => {
      if (isRecording) {
        const mockConfidence = 75 + Math.random() * 20;
        const mockAccuracy = 80 + Math.random() * 15;
        
        setPoseData({
          keypoints: generateMockKeypoints(),
          confidence: mockConfidence,
          accuracy: mockAccuracy
        });

        setSessionStats(prev => ({
          ...prev,
          avgConfidence: (prev?.avgConfidence + mockConfidence) / 2,
          accuracy: (prev?.accuracy + mockAccuracy) / 2,
          dataPoints: prev?.dataPoints + 1,
          hasData: true
        }));
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [isRecording]);

  // Session duration timer
  useEffect(() => {
    let interval;
    if (isRecording && sessionStartTime) {
      interval = setInterval(() => {
        const duration = Math.floor((Date.now() - sessionStartTime) / 1000);
        setSessionDuration(duration);
        setSessionStats(prev => ({ ...prev, duration }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, sessionStartTime]);

  const generateMockKeypoints = () => {
    const keypoints = [];
    for (let i = 0; i < 17; i++) {
      keypoints?.push({
        x: 320 + Math.random() * 200 - 100,
        y: 240 + Math.random() * 200 - 100,
        confidence: 0.7 + Math.random() * 0.3
      });
    }
    return keypoints;
  };

  const handleToggleRecording = useCallback(() => {
    if (!isRecording) {
      setSessionStartTime(Date.now());
      setSessionDuration(0);
      setSessionStats(prev => ({
        ...prev,
        duration: 0,
        dataPoints: 0,
        hasData: false
      }));
    }
    setIsRecording(!isRecording);
  }, [isRecording]);

  const handleToggleMultiPose = useCallback((enabled) => {
    setIsMultiPose(enabled);
  }, []);

  const handleExportSession = useCallback(async () => {
    // Mock export functionality
    const exportData = {
      sessionId: Date.now(),
      duration: sessionStats?.duration,
      dataPoints: sessionStats?.dataPoints,
      avgConfidence: sessionStats?.avgConfidence,
      accuracy: sessionStats?.accuracy,
      timestamp: new Date()?.toISOString()
    };
    
    console.log('Exporting session data:', exportData);
    
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real app, this would trigger a download or save to cloud
    alert('Session data exported successfully!');
  }, [sessionStats]);

  const handleCameraChange = useCallback((deviceId) => {
    console.log('Camera changed to:', deviceId);
  }, []);

  const handleResolutionChange = useCallback((resolution) => {
    console.log('Resolution changed to:', resolution);
  }, []);

  const handleSceneReset = useCallback(() => {
    console.log('3D scene reset');
  }, []);

  const handleSettingsOpen = useCallback(() => {
    navigate('/settings-configuration');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Live Pose Detection
                </h1>
                <p className="text-muted-foreground">
                  Real-time 3D human motion tracking and visualization
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="BarChart3"
                  onClick={() => navigate('/pose-analysis-dashboard')}
                >
                  View Analysis
                </Button>
                <Button
                  variant="outline"
                  iconName="Play"
                  onClick={() => navigate('/session-recordings')}
                >
                  Recordings
                </Button>
              </div>
            </div>
          </div>

          {/* Control Toolbar */}
          <ControlToolbar
            isRecording={isRecording}
            onToggleRecording={handleToggleRecording}
            onToggleMultiPose={handleToggleMultiPose}
            isMultiPose={isMultiPose}
            onExportSession={handleExportSession}
            onSettingsOpen={handleSettingsOpen}
            sessionStats={sessionStats}
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Video Feed Panel */}
            <div className="xl:col-span-1 h-[600px]">
              <VideoFeedPanel
                isRecording={isRecording}
                onToggleRecording={handleToggleRecording}
                poseKeypoints={poseData?.keypoints}
                confidenceScore={poseData?.confidence}
                detectionAccuracy={poseData?.accuracy}
                onCameraChange={handleCameraChange}
                onResolutionChange={handleResolutionChange}
              />
            </div>

            {/* 3D Visualization Panel */}
            <div className="xl:col-span-1 h-[600px]">
              <Visualization3DPanel
                poseData={poseData}
                isRecording={isRecording}
                onExportData={handleExportSession}
                onSceneReset={handleSceneReset}
              />
            </div>

            {/* Session Stats Panel */}
            <div className="xl:col-span-1">
              <SessionStatsPanel
                sessionStats={sessionStats}
                isRecording={isRecording}
                poseCount={isMultiPose ? Math.floor(Math.random() * 3) + 2 : 1}
              />
              
              {/* Quick Actions */}
              <div className="mt-6 bg-card border border-border rounded-xl p-4">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="Settings"
                    onClick={() => navigate('/settings-configuration')}
                  >
                    Camera Settings
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="HelpCircle"
                    onClick={() => navigate('/help-and-tutorials')}
                  >
                    View Tutorials
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    iconName="Download"
                    onClick={handleExportSession}
                    disabled={!sessionStats?.hasData}
                  >
                    Export Session Data
                  </Button>
                </div>
              </div>

              {/* Performance Tips */}
              <div className="mt-6 bg-primary/5 border border-primary/20 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Lightbulb" size={16} className="text-primary" />
                  <h4 className="font-semibold text-primary">Performance Tips</h4>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Ensure good lighting for better detection</li>
                  <li>• Stand 3-6 feet from the camera</li>
                  <li>• Wear contrasting colors to background</li>
                  <li>• Keep movements smooth for best tracking</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile Layout Adjustments */}
          <div className="xl:hidden mt-6">
            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="text-lg font-semibold text-foreground mb-4">Mobile Controls</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  iconName="Maximize"
                  onClick={() => {
                    // Toggle fullscreen for mobile
                    if (document.documentElement?.requestFullscreen) {
                      document.documentElement?.requestFullscreen();
                    }
                  }}
                >
                  Fullscreen
                </Button>
                <Button
                  variant="outline"
                  iconName="RotateCcw"
                  onClick={handleSceneReset}
                >
                  Reset View
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LivePoseDetection;