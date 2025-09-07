import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sessionState, setSessionState] = useState({
    isRecording: false,
    confidenceScore: 0,
    detectionAccuracy: 0,
    frameRate: 60
  });
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);

  const navigationItems = [
    {
      path: '/live-pose-detection',
      label: 'Live Detection',
      icon: 'Camera',
      tooltip: 'Real-time pose capture and 3D visualization'
    },
    {
      path: '/session-recordings',
      label: 'Recordings',
      icon: 'Play',
      tooltip: 'Review and manage recorded sessions'
    },
    {
      path: '/pose-analysis-dashboard',
      label: 'Analysis',
      icon: 'BarChart3',
      tooltip: 'Detailed movement analysis and metrics'
    },
    {
      path: '/settings-configuration',
      label: 'Settings',
      icon: 'Settings',
      tooltip: 'Camera and detection preferences'
    },
    {
      path: '/help-and-tutorials',
      label: 'Help',
      icon: 'HelpCircle',
      tooltip: 'Tutorials and troubleshooting'
    }
  ];

  const quickSettings = [
    { id: 'camera', label: 'Camera', value: 'Default Camera', options: ['Default Camera', 'External Camera'] },
    { id: 'sensitivity', label: 'Detection Sensitivity', value: 'High', options: ['Low', 'Medium', 'High'] },
    { id: 'frameRate', label: 'Frame Rate', value: '60fps', options: ['30fps', '60fps'] }
  ];

  useEffect(() => {
    // Simulate session state updates
    const interval = setInterval(() => {
      if (location?.pathname === '/live-pose-detection') {
        setSessionState(prev => ({
          ...prev,
          confidenceScore: Math.random() * 100,
          detectionAccuracy: 85 + Math.random() * 15,
          frameRate: 58 + Math.random() * 4
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [location?.pathname]);

  const toggleRecording = () => {
    setSessionState(prev => ({ ...prev, isRecording: !prev?.isRecording }));
  };

  const isActivePath = (path) => location?.pathname === path;

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-navigation bg-background border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 ml-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={20} color="var(--color-primary-foreground)" />
            </div>
            <span className="text-xl font-bold text-foreground">PoseVision 3D</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 group relative ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={18} />
                <span className="font-medium">{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Session Status & Quick Settings */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Session Status Indicator */}
            {location?.pathname === '/live-pose-detection' && (
              <div className="flex items-center space-x-3 px-3 py-2 bg-card rounded-lg border border-border">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${sessionState?.isRecording ? 'bg-error animate-pulse' : 'bg-muted'}`} />
                  <span className="text-sm font-mono text-muted-foreground">
                    {sessionState?.isRecording ? 'REC' : 'IDLE'}
                  </span>
                </div>
                <div className="text-sm font-mono text-muted-foreground">
                  {Math.round(sessionState?.confidenceScore)}%
                </div>
                <div className="text-sm font-mono text-muted-foreground">
                  {Math.round(sessionState?.frameRate)}fps
                </div>
              </div>
            )}

            {/* Quick Settings */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                iconName="Settings2"
                onClick={() => setIsQuickSettingsOpen(!isQuickSettingsOpen)}
                className="text-muted-foreground hover:text-foreground"
              >
                Quick
              </Button>

              {isQuickSettingsOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevation z-dropdown">
                  <div className="p-4 space-y-3">
                    <h3 className="font-semibold text-sm text-foreground">Quick Settings</h3>
                    {quickSettings?.map((setting) => (
                      <div key={setting?.id} className="space-y-1">
                        <label className="text-xs text-muted-foreground">{setting?.label}</label>
                        <select className="w-full px-2 py-1 text-sm bg-input border border-border rounded text-foreground">
                          {setting?.options?.map((option) => (
                            <option key={option} value={option} selected={option === setting?.value}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Recording Toggle */}
            {location?.pathname === '/live-pose-detection' && (
              <Button
                variant={sessionState?.isRecording ? "destructive" : "default"}
                size="sm"
                iconName={sessionState?.isRecording ? "Square" : "Circle"}
                onClick={toggleRecording}
              >
                {sessionState?.isRecording ? 'Stop' : 'Record'}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            iconName="Menu"
            onClick={handleMobileMenuToggle}
            className="md:hidden text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border z-mobile-menu">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors duration-200 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className="text-xs opacity-75">{item?.tooltip}</div>
                  </div>
                </Link>
              ))}
              
              {/* Mobile Session Controls */}
              {location?.pathname === '/live-pose-detection' && (
                <div className="pt-4 border-t border-border mt-4">
                  <div className="flex items-center justify-between px-3 py-2 bg-card rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${sessionState?.isRecording ? 'bg-error animate-pulse' : 'bg-muted'}`} />
                      <span className="text-sm font-mono">
                        {sessionState?.isRecording ? 'Recording' : 'Ready'}
                      </span>
                    </div>
                    <Button
                      variant={sessionState?.isRecording ? "destructive" : "default"}
                      size="xs"
                      iconName={sessionState?.isRecording ? "Square" : "Circle"}
                      onClick={toggleRecording}
                    >
                      {sessionState?.isRecording ? 'Stop' : 'Record'}
                    </Button>
                  </div>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>
      {/* Click outside to close quick settings */}
      {isQuickSettingsOpen && (
        <div
          className="fixed inset-0 z-dropdown"
          onClick={() => setIsQuickSettingsOpen(false)}
        />
      )}
    </>
  );
};

export default Header;