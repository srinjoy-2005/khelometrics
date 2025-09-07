import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AnnotationTools = ({ currentTime, onAnnotationAdd, annotations = [] }) => {
  const [isAnnotating, setIsAnnotating] = useState(false);
  const [annotationType, setAnnotationType] = useState('note');
  const [annotationText, setAnnotationText] = useState('');
  const [selectedColor, setSelectedColor] = useState('primary');
  const [showAnnotationPanel, setShowAnnotationPanel] = useState(false);

  const annotationTypes = [
    { value: 'note', label: 'General Note', icon: 'MessageSquare' },
    { value: 'improvement', label: 'Improvement', icon: 'TrendingUp' },
    { value: 'issue', label: 'Issue/Problem', icon: 'AlertTriangle' },
    { value: 'milestone', label: 'Milestone', icon: 'Flag' },
    { value: 'technique', label: 'Technique Tip', icon: 'Lightbulb' },
    { value: 'form', label: 'Form Check', icon: 'CheckCircle' }
  ];

  const colorOptions = [
    { value: 'primary', label: 'Blue', color: '#00F5FF' },
    { value: 'success', label: 'Green', color: '#10B981' },
    { value: 'warning', label: 'Yellow', color: '#F59E0B' },
    { value: 'error', label: 'Red', color: '#EF4444' },
    { value: 'secondary', label: 'Purple', color: '#7C3AED' },
    { value: 'accent', label: 'Orange', color: '#FF6B35' }
  ];

  const mockAnnotations = [
    {
      id: 1,
      time: 15,
      type: 'improvement',
      text: 'Excellent shoulder alignment achieved here',
      color: 'success',
      timestamp: '2025-01-06T10:15:30Z',
      author: 'System Analysis'
    },
    {
      id: 2,
      time: 42,
      type: 'issue',
      text: 'Lost tracking on left wrist - check camera angle',
      color: 'warning',
      timestamp: '2025-01-06T10:16:45Z',
      author: 'Auto Detection'
    },
    {
      id: 3,
      time: 78,
      type: 'technique',
      text: 'Good form correction - maintain this posture',
      color: 'primary',
      timestamp: '2025-01-06T10:18:20Z',
      author: 'Manual Review'
    },
    {
      id: 4,
      time: 95,
      type: 'milestone',
      text: 'Session completion - overall performance excellent',
      color: 'success',
      timestamp: '2025-01-06T10:19:35Z',
      author: 'System Analysis'
    }
  ];

  const handleAddAnnotation = () => {
    if (!annotationText?.trim()) return;

    const newAnnotation = {
      id: Date.now(),
      time: currentTime,
      type: annotationType,
      text: annotationText,
      color: selectedColor,
      timestamp: new Date()?.toISOString(),
      author: 'User'
    };

    onAnnotationAdd(newAnnotation);
    setAnnotationText('');
    setIsAnnotating(false);
  };

  const getTypeIcon = (type) => {
    const typeObj = annotationTypes?.find(t => t?.value === type);
    return typeObj ? typeObj?.icon : 'MessageSquare';
  };

  const getColorClass = (color) => {
    const colorMap = {
      primary: 'text-primary border-primary bg-primary/10',
      success: 'text-success border-success bg-success/10',
      warning: 'text-warning border-warning bg-warning/10',
      error: 'text-error border-error bg-error/10',
      secondary: 'text-secondary border-secondary bg-secondary/10',
      accent: 'text-accent border-accent bg-accent/10'
    };
    return colorMap?.[color] || colorMap?.primary;
  };

  const formatTime = (timePercentage) => {
    const totalSeconds = 204 * (timePercentage / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Annotation Controls */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Annotation Tools</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant={showAnnotationPanel ? 'default' : 'ghost'}
              size="sm"
              iconName="PanelRightOpen"
              onClick={() => setShowAnnotationPanel(!showAnnotationPanel)}
            >
              Panel
            </Button>
            <Button
              variant={isAnnotating ? 'default' : 'outline'}
              size="sm"
              iconName="Plus"
              onClick={() => setIsAnnotating(!isAnnotating)}
            >
              Add Note
            </Button>
          </div>
        </div>

        {/* Add Annotation Form */}
        {isAnnotating && (
          <div className="space-y-4 p-4 bg-muted rounded-lg border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Annotation Type"
                options={annotationTypes}
                value={annotationType}
                onChange={setAnnotationType}
              />
              <Select
                label="Color"
                options={colorOptions}
                value={selectedColor}
                onChange={setSelectedColor}
              />
            </div>
            
            <Input
              label="Annotation Text"
              type="text"
              placeholder="Enter your note or observation..."
              value={annotationText}
              onChange={(e) => setAnnotationText(e?.target?.value)}
              description={`Will be added at time: ${formatTime(currentTime)}`}
            />

            <div className="flex items-center justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsAnnotating(false);
                  setAnnotationText('');
                }}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="Check"
                onClick={handleAddAnnotation}
                disabled={!annotationText?.trim()}
              >
                Add Annotation
              </Button>
            </div>
          </div>
        )}

        {/* Current Time Indicator */}
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Current Time:</span>
            <span className="text-sm font-bold text-primary">{formatTime(currentTime)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-muted-foreground">Frame:</span>
            <span className="text-xs font-mono text-foreground">{Math.round(currentTime)}/100</span>
          </div>
        </div>
      </div>
      {/* Annotations List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline Annotations */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-foreground">Timeline Annotations</h4>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">{mockAnnotations?.length} notes</span>
              <Button variant="ghost" size="sm" iconName="Download">
                Export
              </Button>
            </div>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {mockAnnotations?.map((annotation) => (
              <div
                key={annotation?.id}
                className={`p-4 rounded-lg border-l-4 ${getColorClass(annotation?.color)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={getTypeIcon(annotation?.type)} size={16} />
                    <span className="text-sm font-medium capitalize">
                      {annotation?.type?.replace('_', ' ')}
                    </span>
                    <span className="text-xs px-2 py-1 bg-background rounded-full">
                      {formatTime(annotation?.time)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="xs" iconName="Edit2" />
                    <Button variant="ghost" size="xs" iconName="Trash2" />
                  </div>
                </div>
                
                <p className="text-sm text-foreground mb-2">{annotation?.text}</p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>By {annotation?.author}</span>
                  <span>{formatTimestamp(annotation?.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Annotation Statistics */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Annotation Summary</h4>
              <Icon name="BarChart3" size={20} className="text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {annotationTypes?.map((type) => {
                const count = mockAnnotations?.filter(a => a?.type === type?.value)?.length;
                const percentage = mockAnnotations?.length > 0 ? (count / mockAnnotations?.length) * 100 : 0;
                
                return (
                  <div key={type?.value} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Icon name={type?.icon} size={16} className="text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{type?.label}</span>
                      </div>
                      <span className="text-sm font-bold text-foreground">{count}</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Quick Actions</h4>
              <Icon name="Zap" size={20} className="text-muted-foreground" />
            </div>

            <div className="space-y-3">
              <Button variant="outline" size="sm" iconName="FileText" className="w-full justify-start">
                Generate Report
              </Button>
              <Button variant="outline" size="sm" iconName="Share2" className="w-full justify-start">
                Share Annotations
              </Button>
              <Button variant="outline" size="sm" iconName="Copy" className="w-full justify-start">
                Copy to Clipboard
              </Button>
              <Button variant="outline" size="sm" iconName="Archive" className="w-full justify-start">
                Archive Session
              </Button>
            </div>
          </div>

          {/* Annotation Templates */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">Quick Templates</h4>
              <Icon name="Template" size={20} className="text-muted-foreground" />
            </div>

            <div className="space-y-2">
              {[
                'Excellent form maintained',
                'Needs improvement in posture',
                'Lost tracking - check setup',
                'Perfect technique demonstration',
                'Form breakdown detected'
              ]?.map((template, index) => (
                <button
                  key={index}
                  onClick={() => setAnnotationText(template)}
                  className="w-full text-left p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
                >
                  "{template}"
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnotationTools;