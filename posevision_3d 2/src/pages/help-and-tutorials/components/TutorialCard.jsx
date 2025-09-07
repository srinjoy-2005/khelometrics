import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TutorialCard = ({ tutorial, onStartTutorial }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'text-success bg-success/10';
      case 'Intermediate':
        return 'text-warning bg-warning/10';
      case 'Advanced':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getDifficultyIcon = (level) => {
    switch (level) {
      case 'Beginner':
        return 'Zap';
      case 'Intermediate':
        return 'Flame';
      case 'Advanced':
        return 'Crown';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={tutorial?.icon} size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {tutorial?.title}
            </h3>
            <p className="text-sm text-muted-foreground">{tutorial?.category}</p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getDifficultyColor(tutorial?.difficulty)}`}>
          <Icon name={getDifficultyIcon(tutorial?.difficulty)} size={12} />
          <span>{tutorial?.difficulty}</span>
        </div>
      </div>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {tutorial?.description}
      </p>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{tutorial?.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} />
            <span>{tutorial?.rating}/5</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{tutorial?.completions}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {tutorial?.hasVideo && (
            <div className="flex items-center space-x-1 text-xs text-primary">
              <Icon name="Play" size={12} />
              <span>Video</span>
            </div>
          )}
          {tutorial?.hasInteractive && (
            <div className="flex items-center space-x-1 text-xs text-secondary">
              <Icon name="MousePointer" size={12} />
              <span>Interactive</span>
            </div>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => onStartTutorial(tutorial)}
        >
          Start
        </Button>
      </div>
    </div>
  );
};

export default TutorialCard;