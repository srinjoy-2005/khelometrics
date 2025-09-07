import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const DetailedBreakdownSection = ({ selectedBodyPart, onBodyPartSelect }) => {
  const [analysisView, setAnalysisView] = useState('accuracy');

  const bodyParts = [
    { id: 'head', name: 'Head & Neck', accuracy: 96, joints: 5, color: '#00F5FF' },
    { id: 'shoulders', name: 'Shoulders', accuracy: 92, joints: 2, color: '#7C3AED' },
    { id: 'arms', name: 'Arms', accuracy: 88, joints: 6, color: '#FF6B35' },
    { id: 'torso', name: 'Torso', accuracy: 94, joints: 3, color: '#10B981' },
    { id: 'hips', name: 'Hips', accuracy: 90, joints: 2, color: '#F59E0B' },
    { id: 'legs', name: 'Legs', accuracy: 87, joints: 6, color: '#EF4444' }
  ];

  const jointAngles = [
    { joint: 'Left Shoulder', current: 145, optimal: 150, range: '120-180', status: 'good' },
    { joint: 'Right Shoulder', current: 148, optimal: 150, range: '120-180', status: 'excellent' },
    { joint: 'Left Elbow', current: 95, optimal: 90, range: '0-160', status: 'good' },
    { joint: 'Right Elbow', current: 87, optimal: 90, range: '0-160', status: 'excellent' },
    { joint: 'Left Hip', current: 175, optimal: 180, range: '160-200', status: 'good' },
    { joint: 'Right Hip', current: 182, optimal: 180, range: '160-200', status: 'excellent' }
  ];

  const movementRange = [
    { bodyPart: 'Head', flexion: 85, extension: 78, rotation: 92 },
    { bodyPart: 'Shoulders', flexion: 88, extension: 82, rotation: 90 },
    { bodyPart: 'Arms', flexion: 91, extension: 87, rotation: 85 },
    { bodyPart: 'Torso', flexion: 89, extension: 85, rotation: 88 },
    { bodyPart: 'Hips', flexion: 86, extension: 83, rotation: 87 },
    { bodyPart: 'Legs', flexion: 90, extension: 88, rotation: 82 }
  ];

  const performanceMetrics = [
    { metric: 'Stability', value: 92, target: 95 },
    { metric: 'Symmetry', value: 88, target: 90 },
    { metric: 'Fluidity', value: 94, target: 92 },
    { metric: 'Precision', value: 89, target: 90 },
    { metric: 'Consistency', value: 91, target: 88 }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'needs-work': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'excellent': return 'bg-success';
      case 'good': return 'bg-primary';
      case 'needs-work': return 'bg-warning';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Body Part Selection */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Body Part Analysis</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={analysisView === 'accuracy' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setAnalysisView('accuracy')}
            >
              Accuracy
            </Button>
            <Button
              variant={analysisView === 'angles' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setAnalysisView('angles')}
            >
              Joint Angles
            </Button>
            <Button
              variant={analysisView === 'range' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setAnalysisView('range')}
            >
              Movement Range
            </Button>
          </div>
        </div>

        {/* Body Part Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {bodyParts?.map((part) => (
            <div
              key={part?.id}
              onClick={() => onBodyPartSelect(part?.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                selectedBodyPart === part?.id
                  ? 'border-primary bg-primary/10' :'border-border bg-card hover:border-muted-foreground'
              }`}
            >
              <div className="text-center space-y-2">
                <div
                  className="w-8 h-8 rounded-full mx-auto flex items-center justify-center"
                  style={{ backgroundColor: part?.color }}
                >
                  <Icon name="User" size={16} color="white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{part?.name}</p>
                  <p className="text-xs text-muted-foreground">{part?.joints} joints</p>
                  <p className="text-sm font-bold" style={{ color: part?.color }}>
                    {part?.accuracy}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Analysis Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Charts */}
        <div className="space-y-6">
          {analysisView === 'accuracy' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-semibold text-foreground">Accuracy Breakdown</h4>
                <Icon name="Target" size={20} className="text-muted-foreground" />
              </div>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bodyParts}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} angle={-45} textAnchor="end" height={80} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-popover)', 
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="accuracy" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {analysisView === 'range' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-semibold text-foreground">Movement Range Analysis</h4>
                <Icon name="RotateCcw" size={20} className="text-muted-foreground" />
              </div>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={movementRange}>
                    <PolarGrid stroke="var(--color-border)" />
                    <PolarAngleAxis dataKey="bodyPart" tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: 'var(--color-muted-foreground)' }} />
                    <Radar name="Flexion" dataKey="flexion" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.3} />
                    <Radar name="Extension" dataKey="extension" stroke="var(--color-accent)" fill="var(--color-accent)" fillOpacity={0.3} />
                    <Radar name="Rotation" dataKey="rotation" stroke="var(--color-secondary)" fill="var(--color-secondary)" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Flexion</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Extension</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Rotation</span>
                </div>
              </div>
            </div>
          )}

          {/* Performance Metrics */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Performance Metrics</h4>
              <Icon name="Award" size={20} className="text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {performanceMetrics?.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{metric?.metric}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">Target: {metric?.target}%</span>
                      <span className={`text-sm font-bold ${metric?.value >= metric?.target ? 'text-success' : 'text-warning'}`}>
                        {metric?.value}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metric?.value >= metric?.target ? 'bg-success' : 'bg-warning'
                      }`}
                      style={{ width: `${metric?.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Detailed Information */}
        <div className="space-y-6">
          {analysisView === 'angles' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-md font-semibold text-foreground">Joint Angle Measurements</h4>
                <Icon name="Compass" size={20} className="text-muted-foreground" />
              </div>
              <div className="space-y-4">
                {jointAngles?.map((joint, index) => (
                  <div key={index} className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{joint?.joint}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusBg(joint?.status)} ${getStatusColor(joint?.status)}`}>
                        {joint?.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div>
                        <p className="text-muted-foreground">Current</p>
                        <p className="font-bold text-foreground">{joint?.current}°</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Optimal</p>
                        <p className="font-bold text-primary">{joint?.optimal}°</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Range</p>
                        <p className="font-bold text-muted-foreground">{joint?.range}°</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-border rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min((joint?.current / 180) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Movement Quality Indicators */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Movement Quality</h4>
              <Icon name="Activity" size={20} className="text-muted-foreground" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Zap" size={16} className="text-success" />
                  <span className="text-sm font-medium text-foreground">Smoothness</span>
                </div>
                <span className="text-sm font-bold text-success">Excellent</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Target" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">Precision</span>
                </div>
                <span className="text-sm font-bold text-primary">Good</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="RotateCw" size={16} className="text-accent" />
                  <span className="text-sm font-medium text-foreground">Coordination</span>
                </div>
                <span className="text-sm font-bold text-accent">Very Good</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Clock" size={16} className="text-secondary" />
                  <span className="text-sm font-medium text-foreground">Timing</span>
                </div>
                <span className="text-sm font-bold text-secondary">Good</span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Recommendations</h4>
              <Icon name="Lightbulb" size={20} className="text-muted-foreground" />
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-success">Excellent shoulder stability</p>
                    <p className="text-xs text-success/80">Continue current form and technique</p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-warning">Improve elbow extension</p>
                    <p className="text-xs text-warning/80">Focus on full range of motion exercises</p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Icon name="Info" size={16} className="text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-primary">Enhance hip mobility</p>
                    <p className="text-xs text-primary/80">Add dynamic stretching to routine</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedBreakdownSection;