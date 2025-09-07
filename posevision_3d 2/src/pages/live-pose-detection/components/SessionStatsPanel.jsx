import React from 'react';
import Icon from '../../../components/AppIcon';

const SessionStatsPanel = ({ 
  sessionStats, 
  isRecording,
  poseCount = 1 
}) => {
  const stats = [
    {
      label: 'Session Duration',
      value: formatDuration(sessionStats?.duration || 0),
      icon: 'Clock',
      color: 'text-primary'
    },
    {
      label: 'Average Confidence',
      value: `${Math.round(sessionStats?.avgConfidence || 0)}%`,
      icon: 'Target',
      color: 'text-success'
    },
    {
      label: 'Detection Accuracy',
      value: `${Math.round(sessionStats?.accuracy || 0)}%`,
      icon: 'Activity',
      color: 'text-warning'
    },
    {
      label: 'Frame Rate',
      value: `${sessionStats?.fps || 60} FPS`,
      icon: 'Zap',
      color: 'text-accent'
    },
    {
      label: 'Data Points',
      value: (sessionStats?.dataPoints || 0)?.toLocaleString(),
      icon: 'Database',
      color: 'text-secondary'
    },
    {
      label: 'People Detected',
      value: poseCount?.toString(),
      icon: 'Users',
      color: 'text-primary'
    }
  ];

  function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
    }
    return `${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  }

  const getStatusColor = () => {
    if (isRecording) return 'border-error bg-error/5';
    if (sessionStats?.hasData) return 'border-success bg-success/5';
    return 'border-border bg-card';
  };

  const getStatusText = () => {
    if (isRecording) return 'Recording Active';
    if (sessionStats?.hasData) return 'Session Complete';
    return 'Ready to Record';
  };

  const getStatusIcon = () => {
    if (isRecording) return 'Circle';
    if (sessionStats?.hasData) return 'CheckCircle';
    return 'Play';
  };

  return (
    <div className={`border rounded-xl p-4 transition-colors duration-200 ${getStatusColor()}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Session Statistics</h3>
        <div className="flex items-center space-x-2">
          <Icon 
            name={getStatusIcon()} 
            size={16} 
            className={isRecording ? 'text-error' : sessionStats?.hasData ? 'text-success' : 'text-muted-foreground'} 
          />
          <span className={`text-sm font-medium ${
            isRecording ? 'text-error' : sessionStats?.hasData ? 'text-success' : 'text-muted-foreground'
          }`}>
            {getStatusText()}
          </span>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats?.map((stat, index) => (
          <div key={index} className="bg-background rounded-lg p-3 border border-border">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name={stat?.icon} size={16} className={stat?.color} />
              <span className="text-xs text-muted-foreground">{stat?.label}</span>
            </div>
            <div className="text-lg font-mono font-semibold text-foreground">
              {stat?.value}
            </div>
          </div>
        ))}
      </div>
      {/* Real-time Indicators */}
      {isRecording && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
              <span className="text-muted-foreground">Live data streaming</span>
            </div>
            <div className="text-muted-foreground">
              {(sessionStats?.dataRate || 60)} points/sec
            </div>
          </div>
        </div>
      )}
      {/* Quality Indicators */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Detection Quality</span>
            <span className={`font-medium ${
              (sessionStats?.accuracy || 0) > 80 ? 'text-success' : 
              (sessionStats?.accuracy || 0) > 60 ? 'text-warning' : 'text-error'
            }`}>
              {(sessionStats?.accuracy || 0) > 80 ? 'Excellent' : 
               (sessionStats?.accuracy || 0) > 60 ? 'Good' : 'Poor'}
            </span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                (sessionStats?.accuracy || 0) > 80 ? 'bg-success' : 
                (sessionStats?.accuracy || 0) > 60 ? 'bg-warning' : 'bg-error'
              }`}
              style={{ width: `${sessionStats?.accuracy || 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionStatsPanel;