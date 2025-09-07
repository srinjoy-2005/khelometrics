import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

// Import all components
import MetricsOverviewPanel from './components/MetricsOverviewPanel';
import PoseComparisonTools from './components/PoseComparisonTools';
import DetailedBreakdownSection from './components/DetailedBreakdownSection';
import InteractiveTimelineControls from './components/InteractiveTimelineControls';
import VisualizationPanel from './components/VisualizationPanel';
import AnnotationTools from './components/AnnotationTools';
import ExportFunctionality from './components/ExportFunctionality';

const PoseAnalysisDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSession, setSelectedSession] = useState('session_1');
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedBodyPart, setSelectedBodyPart] = useState('all');
  const [selectedSessions, setSelectedSessions] = useState([]);
  const [filters, setFilters] = useState({
    bodyParts: ['all'],
    confidenceThreshold: 80,
    timeRange: { start: 0, end: 100 }
  });
  const [annotations, setAnnotations] = useState([]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'comparison', label: 'Comparison', icon: 'GitCompare' },
    { id: 'breakdown', label: 'Breakdown', icon: 'Target' },
    { id: 'timeline', label: 'Timeline', icon: 'Clock' },
    { id: 'visualization', label: '3D View', icon: 'Box' },
    { id: 'annotations', label: 'Annotations', icon: 'MessageSquare' },
    { id: 'export', label: 'Export', icon: 'Download' }
  ];

  const mockSessions = [
    {
      id: 'session_1',
      name: 'Morning Workout',
      date: '2025-01-06',
      duration: '3m 24s',
      quality: 'Excellent',
      confidence: 94.2,
      keypoints: 17
    },
    {
      id: 'session_2',
      name: 'Evening Practice',
      date: '2025-01-05',
      duration: '2m 45s',
      quality: 'Good',
      confidence: 89.7,
      keypoints: 16
    },
    {
      id: 'session_3',
      name: 'Technique Review',
      date: '2025-01-04',
      duration: '4m 12s',
      quality: 'Very Good',
      confidence: 91.8,
      keypoints: 17
    }
  ];

  const sessionOptions = mockSessions?.map(session => ({
    value: session?.id,
    label: `${session?.name} - ${session?.date}`,
    description: `${session?.duration} | ${session?.quality}`
  }));

  const handleTimeChange = useCallback((time) => {
    setCurrentTime(time);
  }, []);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const handleSessionSelect = useCallback((index, sessionId) => {
    const newSessions = [...selectedSessions];
    newSessions[index] = sessionId;
    setSelectedSessions(newSessions);
  }, [selectedSessions]);

  const handleBodyPartSelect = useCallback((bodyPart) => {
    setSelectedBodyPart(bodyPart);
  }, []);

  const handleAnnotationAdd = useCallback((annotation) => {
    setAnnotations(prev => [...prev, annotation]);
  }, []);

  const getCurrentSession = () => {
    return mockSessions?.find(session => session?.id === selectedSession) || mockSessions?.[0];
  };

  const renderTabContent = () => {
    const currentSession = getCurrentSession();

    switch (activeTab) {
      case 'overview':
        return (
          <MetricsOverviewPanel 
            sessionData={currentSession}
            selectedTimeRange={filters?.timeRange}
          />
        );
      
      case 'comparison':
        return (
          <PoseComparisonTools
            sessions={mockSessions}
            onSessionSelect={handleSessionSelect}
            selectedSessions={selectedSessions}
          />
        );
      
      case 'breakdown':
        return (
          <DetailedBreakdownSection
            selectedBodyPart={selectedBodyPart}
            onBodyPartSelect={handleBodyPartSelect}
          />
        );
      
      case 'timeline':
        return (
          <InteractiveTimelineControls
            sessionData={currentSession}
            onTimeChange={handleTimeChange}
            onFilterChange={handleFilterChange}
          />
        );
      
      case 'visualization':
        return (
          <VisualizationPanel
            currentTime={currentTime}
            selectedFilters={filters}
            poseData={currentSession}
          />
        );
      
      case 'annotations':
        return (
          <AnnotationTools
            currentTime={currentTime}
            onAnnotationAdd={handleAnnotationAdd}
            annotations={annotations}
          />
        );
      
      case 'export':
        return (
          <ExportFunctionality
            sessionData={currentSession}
            analysisData={filters}
            annotations={annotations}
          />
        );
      
      default:
        return (
          <MetricsOverviewPanel 
            sessionData={currentSession}
            selectedTimeRange={filters?.timeRange}
          />
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Pose Analysis Dashboard - PoseVision 3D</title>
        <meta name="description" content="Comprehensive pose analysis dashboard with detailed movement patterns, performance metrics, and 3D visualizations for motion tracking sessions." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="BarChart3" size={24} className="text-primary" />
                  <h1 className="text-xl font-bold text-foreground">Analysis Dashboard</h1>
                </div>
                <div className="hidden md:block w-px h-6 bg-border"></div>
                <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Calendar" size={16} />
                  <span>{new Date()?.toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Select
                  options={sessionOptions}
                  value={selectedSession}
                  onChange={setSelectedSession}
                  className="w-64"
                />
                <Button variant="outline" size="sm" iconName="RefreshCw">
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Session Info Bar */}
          <div className="bg-card border border-border rounded-lg p-4 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Icon name="Play" size={16} className="text-success" />
                  <span className="text-sm font-medium text-foreground">
                    {getCurrentSession()?.name}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Duration: {getCurrentSession()?.duration}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Target" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Confidence: {getCurrentSession()?.confidence}%
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Keypoints: {getCurrentSession()?.keypoints}/17
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  getCurrentSession()?.quality === 'Excellent' ? 'bg-success text-success-foreground' :
                  getCurrentSession()?.quality === 'Very Good' ? 'bg-primary text-primary-foreground' :
                  getCurrentSession()?.quality === 'Good' ? 'bg-accent text-accent-foreground' :
                  'bg-warning text-warning-foreground'
                }`}>
                  {getCurrentSession()?.quality}
                </span>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {renderTabContent()}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={20} className="text-primary" />
                  <span className="font-bold text-foreground">PoseVision 3D</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  Advanced Pose Analysis Dashboard
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} PoseVision 3D. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default PoseAnalysisDashboard;