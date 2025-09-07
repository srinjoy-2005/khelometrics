import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const InteractiveTimelineControls = ({ sessionData, onTimeChange, onFilterChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedBodyParts, setSelectedBodyParts] = useState(['all']);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);
  const [timeRange, setTimeRange] = useState({ start: 0, end: 100 });
  const [viewMode, setViewMode] = useState('timeline');

  const speedOptions = [
    { value: 0.25, label: '0.25x' },
    { value: 0.5, label: '0.5x' },
    { value: 1, label: '1x' },
    { value: 1.5, label: '1.5x' },
    { value: 2, label: '2x' },
    { value: 4, label: '4x' }
  ];

  const bodyPartOptions = [
    { value: 'all', label: 'All Body Parts' },
    { value: 'head', label: 'Head & Neck' },
    { value: 'shoulders', label: 'Shoulders' },
    { value: 'arms', label: 'Arms' },
    { value: 'torso', label: 'Torso' },
    { value: 'hips', label: 'Hips' },
    { value: 'legs', label: 'Legs' }
  ];

  const viewModeOptions = [
    { value: 'timeline', label: 'Timeline View' },
    { value: 'heatmap', label: 'Heat Map' },
    { value: 'confidence', label: 'Confidence Graph' },
    { value: 'keypoints', label: 'Keypoint Tracking' }
  ];

  const timelineData = [
    { time: 0, confidence: 85, keypoints: 17, quality: 'good' },
    { time: 10, confidence: 92, keypoints: 17, quality: 'excellent' },
    { time: 20, confidence: 88, keypoints: 16, quality: 'good' },
    { time: 30, confidence: 95, keypoints: 17, quality: 'excellent' },
    { time: 40, confidence: 82, keypoints: 15, quality: 'fair' },
    { time: 50, confidence: 90, keypoints: 17, quality: 'good' },
    { time: 60, confidence: 94, keypoints: 17, quality: 'excellent' },
    { time: 70, confidence: 87, keypoints: 16, quality: 'good' },
    { time: 80, confidence: 91, keypoints: 17, quality: 'good' },
    { time: 90, confidence: 96, keypoints: 17, quality: 'excellent' },
    { time: 100, confidence: 89, keypoints: 17, quality: 'good' }
  ];

  const annotations = [
    { time: 15, type: 'peak', label: 'Perfect Form', color: 'success' },
    { time: 42, type: 'dip', label: 'Lost Tracking', color: 'warning' },
    { time: 78, type: 'improvement', label: 'Form Correction', color: 'primary' }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + (playbackSpeed * 0.5);
          if (newTime >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return newTime;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  useEffect(() => {
    onTimeChange(currentTime);
  }, [currentTime, onTimeChange]);

  useEffect(() => {
    onFilterChange({
      bodyParts: selectedBodyParts,
      confidenceThreshold,
      timeRange
    });
  }, [selectedBodyParts, confidenceThreshold, timeRange, onFilterChange]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimelineClick = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect();
    const clickX = event?.clientX - rect?.left;
    const newTime = (clickX / rect?.width) * 100;
    setCurrentTime(Math.max(0, Math.min(100, newTime)));
  };

  const jumpToAnnotation = (time) => {
    setCurrentTime(time);
  };

  const formatTime = (percentage) => {
    const totalSeconds = (sessionData?.duration || 204) * (percentage / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const getQualityColor = (quality) => {
    switch (quality) {
      case 'excellent': return '#10B981';
      case 'good': return '#00F5FF';
      case 'fair': return '#F59E0B';
      case 'poor': return '#EF4444';
      default: return '#6B7280';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Timeline Controls & Filters</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Interactive Analysis</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Body Parts"
            options={bodyPartOptions}
            value={selectedBodyParts?.[0]}
            onChange={(value) => setSelectedBodyParts([value])}
           
          />
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Confidence Threshold</label>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max="100"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseInt(e?.target?.value))}
                className="flex-1 h-2 bg-border rounded-lg appearance-none cursor-pointer slider"
              />
              <span className="text-sm font-medium text-foreground w-12">{confidenceThreshold}%</span>
            </div>
          </div>

          <Select
            label="View Mode"
            options={viewModeOptions}
            value={viewMode}
            onChange={setViewMode}
          />

          <Select
            label="Playback Speed"
            options={speedOptions}
            value={playbackSpeed}
            onChange={setPlaybackSpeed}
          />
        </div>
      </div>
      {/* Main Timeline */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-semibold text-foreground">Session Timeline</h4>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(100)}</span>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center space-x-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            iconName="SkipBack"
            onClick={() => setCurrentTime(0)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="Rewind"
            onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
          />
          <Button
            variant="default"
            size="sm"
            iconName={isPlaying ? "Pause" : "Play"}
            onClick={togglePlayback}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="FastForward"
            onClick={() => setCurrentTime(Math.min(100, currentTime + 10))}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="SkipForward"
            onClick={() => setCurrentTime(100)}
          />
        </div>

        {/* Timeline Visualization */}
        <div className="space-y-4">
          {/* Main Timeline Bar */}
          <div className="relative">
            <div
              className="w-full h-12 bg-muted rounded-lg cursor-pointer overflow-hidden"
              onClick={handleTimelineClick}
            >
              {/* Quality Segments */}
              <div className="flex h-full">
                {timelineData?.map((segment, index) => (
                  <div
                    key={index}
                    className="flex-1 transition-all duration-200 hover:opacity-80"
                    style={{
                      backgroundColor: getQualityColor(segment?.quality),
                      opacity: segment?.confidence / 100
                    }}
                    title={`Time: ${formatTime(segment?.time)} | Confidence: ${segment?.confidence}% | Quality: ${segment?.quality}`}
                  />
                ))}
              </div>

              {/* Current Time Indicator */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-foreground shadow-lg transition-all duration-100"
                style={{ left: `${currentTime}%` }}
              >
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-foreground rounded-full"></div>
              </div>

              {/* Annotations */}
              {annotations?.map((annotation, index) => (
                <div
                  key={index}
                  className="absolute top-0 bottom-0 w-0.5 cursor-pointer"
                  style={{ left: `${annotation?.time}%` }}
                  onClick={(e) => {
                    e?.stopPropagation();
                    jumpToAnnotation(annotation?.time);
                  }}
                >
                  <div className={`w-0.5 h-full bg-${annotation?.color}`}></div>
                  <div className={`absolute -top-6 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-${annotation?.color} text-${annotation?.color}-foreground text-xs rounded whitespace-nowrap`}>
                    {annotation?.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Markers */}
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>0:00</span>
              <span>0:30</span>
              <span>1:00</span>
              <span>1:30</span>
              <span>2:00</span>
              <span>2:30</span>
              <span>3:00</span>
              <span>3:24</span>
            </div>
          </div>

          {/* Confidence Graph */}
          {viewMode === 'confidence' && (
            <div className="relative h-24 bg-muted rounded-lg p-2">
              <svg className="w-full h-full">
                <polyline
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  points={timelineData?.map((point, index) => 
                    `${(index / (timelineData?.length - 1)) * 100}%,${100 - point?.confidence}%`
                  )?.join(' ')}
                />
                {timelineData?.map((point, index) => (
                  <circle
                    key={index}
                    cx={`${(index / (timelineData?.length - 1)) * 100}%`}
                    cy={`${100 - point?.confidence}%`}
                    r="3"
                    fill="var(--color-primary)"
                  />
                ))}
              </svg>
              <div className="absolute bottom-1 left-2 text-xs text-muted-foreground">
                Confidence: {Math.round(timelineData?.[Math.floor(currentTime / 10)]?.confidence || 0)}%
              </div>
            </div>
          )}

          {/* Keypoint Tracking */}
          {viewMode === 'keypoints' && (
            <div className="grid grid-cols-4 gap-2">
              {['Head', 'Shoulders', 'Arms', 'Torso', 'Hips', 'Legs', 'Hands', 'Feet']?.map((part, index) => (
                <div key={index} className="p-2 bg-muted rounded text-center">
                  <div className={`w-3 h-3 rounded-full mx-auto mb-1 ${
                    Math.random() > 0.3 ? 'bg-success' : 'bg-warning'
                  }`}></div>
                  <span className="text-xs text-muted-foreground">{part}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Timeline Legend */}
        <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-xs text-muted-foreground">Excellent (90%+)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-xs text-muted-foreground">Good (80-89%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-xs text-muted-foreground">Fair (70-79%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-xs text-muted-foreground">Poor (&lt;70%)</span>
          </div>
        </div>
      </div>
      {/* Range Selector */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-semibold text-foreground">Time Range Selection</h4>
          <Button variant="ghost" size="sm" iconName="RotateCcw" onClick={() => setTimeRange({ start: 0, end: 100 })}>
            Reset Range
          </Button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground">Start Time</label>
              <input
                type="range"
                min="0"
                max="100"
                value={timeRange?.start}
                onChange={(e) => setTimeRange(prev => ({ ...prev, start: parseInt(e?.target?.value) }))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider mt-2"
              />
              <span className="text-xs text-muted-foreground">{formatTime(timeRange?.start)}</span>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground">End Time</label>
              <input
                type="range"
                min="0"
                max="100"
                value={timeRange?.end}
                onChange={(e) => setTimeRange(prev => ({ ...prev, end: parseInt(e?.target?.value) }))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer slider mt-2"
              />
              <span className="text-xs text-muted-foreground">{formatTime(timeRange?.end)}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Selected Duration: {formatTime(timeRange?.end - timeRange?.start)}
            </span>
            <Button variant="outline" size="sm" iconName="Scissors">
              Extract Segment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveTimelineControls;