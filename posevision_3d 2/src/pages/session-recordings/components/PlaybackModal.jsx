import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PlaybackModal = ({ session, isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [showControls, setShowControls] = useState(true);
  const [view3D, setView3D] = useState(true);
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [isOpen]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= session?.duration) {
            setIsPlaying(false);
            return session?.duration;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, session?.duration]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const rect = progressRef?.current?.getBoundingClientRect();
    const clickX = e?.clientX - rect?.left;
    const newTime = (clickX / rect?.width) * session?.duration;
    setCurrentTime(Math.max(0, Math.min(newTime, session?.duration)));
  };

  const skipTime = (seconds) => {
    setCurrentTime(prev => Math.max(0, Math.min(prev + seconds, session?.duration)));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const speedOptions = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black/80 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg w-full max-w-7xl h-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{session?.name}</h2>
            <p className="text-sm text-muted-foreground">
              Recorded on {new Date(session.recordedAt)?.toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Download"
              className="text-muted-foreground hover:text-foreground"
            >
              Export
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Video Panel */}
          <div className="flex-1 bg-black relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src={session?.thumbnail}
                alt="Video frame"
                className="max-w-full max-h-full object-contain"
              />
              
              {/* Video Overlay */}
              <div className="absolute inset-0 bg-black/20" />
              
              {/* Center Play Button */}
              {!isPlaying && (
                <Button
                  variant="default"
                  size="lg"
                  iconName="Play"
                  onClick={togglePlayback}
                  className="absolute bg-primary/90 hover:bg-primary"
                />
              )}
            </div>

            {/* Video Controls Overlay */}
            {showControls && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                {/* Progress Bar */}
                <div 
                  ref={progressRef}
                  className="w-full h-2 bg-white/20 rounded-full cursor-pointer mb-4"
                  onClick={handleSeek}
                >
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-100"
                    style={{ width: `${(currentTime / session?.duration) * 100}%` }}
                  />
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="SkipBack"
                      onClick={() => skipTime(-10)}
                      className="text-white hover:text-primary"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName={isPlaying ? "Pause" : "Play"}
                      onClick={togglePlayback}
                      className="text-white hover:text-primary"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="SkipForward"
                      onClick={() => skipTime(10)}
                      className="text-white hover:text-primary"
                    />
                    
                    <span className="text-white text-sm ml-4">
                      {formatTime(currentTime)} / {formatTime(session?.duration)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Speed Control */}
                    <select
                      value={playbackSpeed}
                      onChange={(e) => setPlaybackSpeed(parseFloat(e?.target?.value))}
                      className="bg-black/50 text-white text-sm px-2 py-1 rounded border border-white/20"
                    >
                      {speedOptions?.map(speed => (
                        <option key={speed} value={speed}>{speed}x</option>
                      ))}
                    </select>

                    {/* Volume Control */}
                    <div className="flex items-center space-x-2">
                      <Icon name="Volume2" size={16} className="text-white" />
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={volume}
                        onChange={(e) => setVolume(parseFloat(e?.target?.value))}
                        className="w-16"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3D Visualization Panel */}
          {view3D && (
            <div className="w-full lg:w-96 bg-card border-l border-border flex flex-col">
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">3D Pose View</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    onClick={() => setView3D(false)}
                    className="text-muted-foreground hover:text-foreground"
                  />
                </div>
              </div>
              
              <div className="flex-1 bg-muted/20 relative">
                {/* 3D Visualization Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Icon name="Box" size={48} className="text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">3D Pose Visualization</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Frame: {Math.floor(currentTime * 30)}
                    </p>
                  </div>
                </div>

                {/* 3D Controls */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="RotateCcw"
                    className="bg-background/80 text-muted-foreground hover:text-foreground"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ZoomIn"
                    className="bg-background/80 text-muted-foreground hover:text-foreground"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ZoomOut"
                    className="bg-background/80 text-muted-foreground hover:text-foreground"
                  />
                </div>
              </div>

              {/* Pose Data */}
              <div className="p-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Keypoints</div>
                    <div className="font-semibold text-foreground">17/17</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Confidence</div>
                    <div className="font-semibold text-success">94%</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Panel - Session Info */}
        <div className="p-4 border-t border-border bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 text-sm">
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <span className="ml-2 font-medium text-foreground">{formatTime(session?.duration)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Poses Detected:</span>
                <span className="ml-2 font-medium text-foreground">{session?.poseCount}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Avg Confidence:</span>
                <span className="ml-2 font-medium text-success">{session?.avgConfidence}%</span>
              </div>
            </div>
            
            {!view3D && (
              <Button
                variant="outline"
                size="sm"
                iconName="Box"
                onClick={() => setView3D(true)}
              >
                Show 3D View
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaybackModal;