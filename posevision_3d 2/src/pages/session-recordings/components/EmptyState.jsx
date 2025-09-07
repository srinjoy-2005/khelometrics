import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  if (hasFilters) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Sessions Found</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          No recordings match your current filters. Try adjusting your search criteria or clearing filters to see all sessions.
        </p>
        <Button
          variant="outline"
          iconName="X"
          onClick={onClearFilters}
        >
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
        <Icon name="Camera" size={40} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-3">No Recordings Yet</h3>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        Start your first pose detection session to create recordings. Your captured sessions will appear here for review and analysis.
      </p>
      
      <div className="space-y-4">
        <Link to="/live-pose-detection">
          <Button
            variant="default"
            iconName="Camera"
            size="lg"
          >
            Start Recording
          </Button>
        </Link>
        
        <div className="text-sm text-muted-foreground">
          <p>Or learn more about pose detection in our</p>
          <Link 
            to="/help-and-tutorials" 
            className="text-primary hover:text-primary/80 underline"
          >
            Help & Tutorials
          </Link>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
        <div className="text-center">
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Play" size={24} className="text-success" />
          </div>
          <h4 className="font-medium text-foreground mb-1">Playback & Review</h4>
          <p className="text-sm text-muted-foreground">
            Watch your recordings with synchronized 3D pose visualization
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="BarChart3" size={24} className="text-warning" />
          </div>
          <h4 className="font-medium text-foreground mb-1">Detailed Analysis</h4>
          <p className="text-sm text-muted-foreground">
            Get insights into pose accuracy and movement patterns
          </p>
        </div>
        
        <div className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Icon name="Download" size={24} className="text-accent" />
          </div>
          <h4 className="font-medium text-foreground mb-1">Export Options</h4>
          <p className="text-sm text-muted-foreground">
            Export videos, pose data, and 3D visualizations
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;