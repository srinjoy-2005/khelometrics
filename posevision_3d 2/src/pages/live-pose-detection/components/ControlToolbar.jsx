import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";

const randomhuhu = () => {
  window.open("/random2.html", "_blank");
};

const ControlToolbar = ({
  isRecording,
  onToggleRecording,
  onToggleMultiPose,
  isMultiPose,
  onExportSession,
  onSettingsOpen,
  sessionStats,
}) => {
  const [detectionMode, setDetectionMode] = useState("single");
  const [qualityMode, setQualityMode] = useState("high");
  const [isExporting, setIsExporting] = useState(false);

  const detectionModeOptions = [
    { value: "single", label: "Single Person" },
    { value: "multi", label: "Multiple People" },
    { value: "group", label: "Group Analysis" },
  ];

  const qualityModeOptions = [
    { value: "low", label: "Low Quality (30fps)" },
    { value: "medium", label: "Medium Quality (45fps)" },
    { value: "high", label: "High Quality (60fps)" },
  ];

  const handleDetectionModeChange = (mode) => {
    setDetectionMode(mode);
    onToggleMultiPose?.(mode !== "single");
  };

  const handleExportSession = async () => {
    setIsExporting(true);
    try {
      await onExportSession?.();
    } finally {
      setIsExporting(false);
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, "0")}:${secs
      ?.toString()
      ?.padStart(2, "0")}`;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 mb-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Recording Controls */}
        <div className="flex items-center space-x-4">
          <Button
            variant={isRecording ? "destructive" : "default"}
            size="lg"
            iconName={isRecording ? "Square" : "Circle"}
            onClick={randomhuhu}
            className="shadow-sm"
          >
            {isRecording ? "Stop Recording" : "Start Recording"}
          </Button>

          <div className="flex items-center space-x-2 px-3 py-2 bg-background rounded-lg border border-border">
            <div
              className={`w-3 h-3 rounded-full ${
                isRecording ? "bg-error animate-pulse" : "bg-muted"
              }`}
            />
            <span className="text-sm font-mono text-foreground">
              {isRecording
                ? formatDuration(sessionStats?.duration || 0)
                : "Ready"}
            </span>
          </div>
        </div>

        {/* Center Section - Detection Settings */}
        <div className="flex items-center space-x-4">
          <Select
            label="Detection Mode"
            options={detectionModeOptions}
            value={detectionMode}
            onChange={handleDetectionModeChange}
            className="min-w-[160px]"
          />

          <Select
            label="Quality"
            options={qualityModeOptions}
            value={qualityMode}
            onChange={setQualityMode}
            className="min-w-[160px]"
          />
        </div>

        {/* Right Section - Session Stats & Actions */}
        <div className="flex items-center space-x-4">
          {/* Session Statistics */}
          <div className="hidden md:flex items-center space-x-6 px-4 py-2 bg-background rounded-lg border border-border">
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Confidence</div>
              <div className="text-sm font-mono text-foreground">
                {Math.round(sessionStats?.avgConfidence || 0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <div className="text-sm font-mono text-foreground">
                {Math.round(sessionStats?.accuracy || 0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground">FPS</div>
              <div className="text-sm font-mono text-foreground">
                {sessionStats?.fps || 60}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              onClick={handleExportSession}
              loading={isExporting}
              disabled={!sessionStats?.hasData}
            >
              Export
            </Button>

            <Button
              variant="ghost"
              size="sm"
              iconName="Settings"
              onClick={onSettingsOpen}
            >
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Stats Row */}
      <div className="md:hidden mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Confidence</div>
            <div className="text-lg font-mono text-foreground">
              {Math.round(sessionStats?.avgConfidence || 0)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Accuracy</div>
            <div className="text-lg font-mono text-foreground">
              {Math.round(sessionStats?.accuracy || 0)}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-muted-foreground">FPS</div>
            <div className="text-lg font-mono text-foreground">
              {sessionStats?.fps || 60}
            </div>
          </div>
        </div>
      </div>

      {/* Detection Mode Info */}
      {detectionMode !== "single" && (
        <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-primary" />
            <span className="text-sm text-primary font-medium">
              {detectionMode === "multi"
                ? "Multi-Person Detection Active"
                : "Group Analysis Mode Active"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {detectionMode === "multi"
              ? "Detecting up to 6 people simultaneously with individual pose tracking"
              : "Analyzing group dynamics and collective movement patterns"}
          </p>
        </div>
      )}

      {/* Recording Status Banner */}
      {isRecording && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
              <span className="text-sm text-error font-medium">
                Recording Session in Progress
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              Data points captured: {sessionStats?.dataPoints || 0}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlToolbar;
