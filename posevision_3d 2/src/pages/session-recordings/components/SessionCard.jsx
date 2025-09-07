import React, { useState } from 'react';

import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SessionCard = ({ session, onPlay, onExport, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getConfidenceColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div 
      className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-200 group"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <Image
          src={session?.thumbnail}
          alt={`Session ${session?.name} thumbnail`}
          className="w-full h-full object-cover"
        />
        
        {/* Play Overlay */}
        <div className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-200 ${
          showActions ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button
            variant="default"
            size="lg"
            iconName="Play"
            onClick={() => onPlay(session)}
            className="bg-primary/90 hover:bg-primary"
          >
            Play
          </Button>
        </div>

        {/* Duration Badge */}
        <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {formatDuration(session?.duration)}
        </div>

        {/* Quality Badge */}
        <div className={`absolute top-2 left-2 text-xs px-2 py-1 rounded font-medium ${
          session?.quality === 'HD' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
        }`}>
          {session?.quality}
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate mb-1">
              {session?.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {formatDate(session?.recordedAt)}
            </p>
          </div>
          
          {/* Quick Actions */}
          <div className={`flex items-center space-x-1 transition-opacity duration-200 ${
            showActions ? 'opacity-100' : 'opacity-0'
          }`}>
            <Button
              variant="ghost"
              size="sm"
              iconName="Download"
              onClick={() => onExport(session)}
              className="text-muted-foreground hover:text-foreground"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="Trash2"
              onClick={() => onDelete(session)}
              className="text-muted-foreground hover:text-error"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="text-center">
            <div className="text-muted-foreground">Poses</div>
            <div className="font-semibold text-foreground">{session?.poseCount}</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">Confidence</div>
            <div className={`font-semibold ${getConfidenceColor(session?.avgConfidence)}`}>
              {session?.avgConfidence}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">Size</div>
            <div className="font-semibold text-foreground">{session?.fileSize}</div>
          </div>
        </div>

        {/* Tags */}
        {session?.tags && session?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {session?.tags?.slice(0, 3)?.map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
            {session?.tags?.length > 3 && (
              <span className="text-xs text-muted-foreground">
                +{session?.tags?.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionCard;