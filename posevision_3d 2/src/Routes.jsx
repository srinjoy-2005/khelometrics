import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SettingsConfiguration from './pages/settings-configuration';
import HelpAndTutorials from './pages/help-and-tutorials';
import SessionRecordings from './pages/session-recordings';
import PoseAnalysisDashboard from './pages/pose-analysis-dashboard';
import LivePoseDetection from './pages/live-pose-detection';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<HelpAndTutorials />} />
        <Route path="/settings-configuration" element={<SettingsConfiguration />} />
        <Route path="/help-and-tutorials" element={<HelpAndTutorials />} />
        <Route path="/session-recordings" element={<SessionRecordings />} />
        <Route path="/pose-analysis-dashboard" element={<PoseAnalysisDashboard />} />
        <Route path="/live-pose-detection" element={<LivePoseDetection />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
