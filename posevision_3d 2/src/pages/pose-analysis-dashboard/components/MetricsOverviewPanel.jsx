import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const MetricsOverviewPanel = ({ sessionData, selectedTimeRange }) => {
  const sessionStats = [
    { name: 'Total Sessions', value: 47, change: '+12%', icon: 'Activity', color: 'text-primary' },
    { name: 'Avg Confidence', value: '92.4%', change: '+3.2%', icon: 'Target', color: 'text-success' },
    { name: 'Movement Quality', value: '8.7/10', change: '+0.5', icon: 'Award', color: 'text-accent' },
    { name: 'Detection Accuracy', value: '94.8%', change: '+1.1%', icon: 'CheckCircle', color: 'text-secondary' }
  ];

  const confidenceTrends = [
    { time: '00:00', confidence: 85, accuracy: 88 },
    { time: '00:30', confidence: 92, accuracy: 91 },
    { time: '01:00', confidence: 89, accuracy: 93 },
    { time: '01:30', confidence: 95, accuracy: 96 },
    { time: '02:00', confidence: 91, accuracy: 94 },
    { time: '02:30', confidence: 97, accuracy: 98 },
    { time: '03:00', confidence: 93, accuracy: 95 }
  ];

  const movementQualityData = [
    { bodyPart: 'Head', score: 95 },
    { bodyPart: 'Shoulders', score: 88 },
    { bodyPart: 'Arms', score: 92 },
    { bodyPart: 'Torso', score: 94 },
    { bodyPart: 'Hips', score: 89 },
    { bodyPart: 'Legs', score: 91 }
  ];

  const sessionDistribution = [
    { name: 'Excellent', value: 35, color: '#10B981' },
    { name: 'Good', value: 28, color: '#00F5FF' },
    { name: 'Average', value: 22, color: '#F59E0B' },
    { name: 'Needs Work', value: 15, color: '#EF4444' }
  ];

  return (
    <div className="space-y-6">
      {/* Session Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sessionStats?.map((stat, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${stat?.color}`}>
                <Icon name={stat?.icon} size={20} />
              </div>
              <span className="text-xs text-success font-medium">{stat?.change}</span>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              <p className="text-sm text-muted-foreground">{stat?.name}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Confidence Trends Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Confidence Trends</h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-xs text-muted-foreground">Confidence</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-xs text-muted-foreground">Accuracy</span>
              </div>
            </div>
          </div>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={confidenceTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-popover)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="confidence" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)' }} />
                <Line type="monotone" dataKey="accuracy" stroke="var(--color-success)" strokeWidth={2} dot={{ fill: 'var(--color-success)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Movement Quality Scores */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Movement Quality by Body Part</h3>
            <Icon name="BarChart3" size={20} className="text-muted-foreground" />
          </div>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={movementQualityData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" domain={[0, 100]} stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis dataKey="bodyPart" type="category" stroke="var(--color-muted-foreground)" fontSize={12} width={60} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-popover)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="score" fill="var(--color-accent)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Session Quality Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Session Quality Distribution</h3>
            <Icon name="PieChart" size={20} className="text-muted-foreground" />
          </div>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sessionDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sessionDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-popover)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {sessionDistribution?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item?.color }}></div>
                <span className="text-sm text-muted-foreground">{item?.name}</span>
                <span className="text-sm font-medium text-foreground">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Performance Metrics</h3>
            <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Zap" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Processing Speed</span>
              </div>
              <span className="text-sm font-bold text-primary">60 FPS</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Clock" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">Avg Session Duration</span>
              </div>
              <span className="text-sm font-bold text-accent">3m 24s</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Users" size={16} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">Multi-person Detection</span>
              </div>
              <span className="text-sm font-bold text-secondary">87%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Cpu" size={16} className="text-success" />
                <span className="text-sm font-medium text-foreground">Model Efficiency</span>
              </div>
              <span className="text-sm font-bold text-success">94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsOverviewPanel;