import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmModal = ({ session, isOpen, onClose, onConfirm }) => {
  if (!isOpen || !session) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg w-full max-w-md">
        {/* Header */}
        <div className="flex items-center space-x-3 p-6 border-b border-border">
          <div className="w-10 h-10 bg-error/20 rounded-full flex items-center justify-center">
            <Icon name="Trash2" size={20} className="text-error" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Delete Session</h2>
            <p className="text-sm text-muted-foreground">This action cannot be undone</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-foreground mb-4">
            Are you sure you want to delete <strong>"{session?.name}"</strong>?
          </p>
          
          <div className="bg-muted/20 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration:</span>
              <span className="text-foreground">
                {Math.floor(session?.duration / 60)}:{(session?.duration % 60)?.toString()?.padStart(2, '0')}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Recorded:</span>
              <span className="text-foreground">
                {new Date(session.recordedAt)?.toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">File Size:</span>
              <span className="text-foreground">{session?.fileSize}</span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-error mt-0.5" />
              <div className="text-sm">
                <p className="text-error font-medium">Warning</p>
                <p className="text-error/80">
                  This will permanently delete the session recording, pose data, and all associated files.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            iconName="Trash2"
            onClick={() => onConfirm(session)}
          >
            Delete Session
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;