import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';

import Button from '../../components/ui/Button';
import SessionCard from './components/SessionCard';
import FilterControls from './components/FilterControls';
import PlaybackModal from './components/PlaybackModal';
import ExportModal from './components/ExportModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import EmptyState from './components/EmptyState';

const SessionRecordings = () => {
  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    startDate: '',
    endDate: '',
    duration: '',
    quality: '',
    confidence: ''
  });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedSession, setSelectedSession] = useState(null);
  const [playbackModal, setPlaybackModal] = useState(false);
  const [exportModal, setExportModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock session data
  const mockSessions = [
    {
      id: 'session_001',
      name: 'Morning Yoga Session',
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 1847, // 30:47
      recordedAt: new Date('2025-01-05T08:30:00'),
      poseCount: 1245,
      avgConfidence: 92,
      quality: 'HD',
      fileSize: '45.2MB',
      tags: ['yoga', 'morning', 'stretching', 'wellness']
    },
    {
      id: 'session_002',
      name: 'Dance Practice - Hip Hop',
      thumbnail: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 2156, // 35:56
      recordedAt: new Date('2025-01-04T19:15:00'),
      poseCount: 2890,
      avgConfidence: 87,
      quality: 'HD',
      fileSize: '62.8MB',
      tags: ['dance', 'hip-hop', 'practice', 'choreography']
    },
    {
      id: 'session_003',
      name: 'Physical Therapy - Shoulder',
      thumbnail: 'https://images.pexels.com/photos/6111563/pexels-photo-6111563.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 892, // 14:52
      recordedAt: new Date('2025-01-03T14:20:00'),
      poseCount: 567,
      avgConfidence: 94,
      quality: 'HD',
      fileSize: '28.4MB',
      tags: ['therapy', 'shoulder', 'rehabilitation', 'medical']
    },
    {
      id: 'session_004',
      name: 'Fitness Training - HIIT',
      thumbnail: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 1623, // 27:03
      recordedAt: new Date('2025-01-02T17:45:00'),
      poseCount: 1876,
      avgConfidence: 89,
      quality: 'SD',
      fileSize: '38.9MB',
      tags: ['fitness', 'hiit', 'cardio', 'training']
    },
    {
      id: 'session_005',
      name: 'Ballet Practice Session',
      thumbnail: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 2734, // 45:34
      recordedAt: new Date('2025-01-01T16:00:00'),
      poseCount: 3245,
      avgConfidence: 91,
      quality: 'HD',
      fileSize: '78.1MB',
      tags: ['ballet', 'dance', 'classical', 'technique']
    },
    {
      id: 'session_006',
      name: 'Martial Arts - Karate Forms',
      thumbnail: 'https://images.pexels.com/photos/7045717/pexels-photo-7045717.jpeg?auto=compress&cs=tinysrgb&w=400',
      duration: 1456, // 24:16
      recordedAt: new Date('2024-12-31T10:30:00'),
      poseCount: 1567,
      avgConfidence: 85,
      quality: 'HD',
      fileSize: '42.3MB',
      tags: ['martial-arts', 'karate', 'forms', 'technique']
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setSessions(mockSessions);
      setFilteredSessions(mockSessions);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, sessions, sortBy, sortOrder]);

  const applyFilters = () => {
    let filtered = [...sessions];

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(session =>
        session?.name?.toLowerCase()?.includes(searchTerm) ||
        session?.tags?.some(tag => tag?.toLowerCase()?.includes(searchTerm))
      );
    }

    // Date range filter
    if (filters?.startDate) {
      const startDate = new Date(filters.startDate);
      filtered = filtered?.filter(session => session?.recordedAt >= startDate);
    }
    if (filters?.endDate) {
      const endDate = new Date(filters.endDate);
      endDate?.setHours(23, 59, 59, 999);
      filtered = filtered?.filter(session => session?.recordedAt <= endDate);
    }

    // Duration filter
    if (filters?.duration) {
      const [min, max] = filters?.duration?.split('-')?.map(Number);
      if (filters?.duration === '300+') {
        filtered = filtered?.filter(session => session?.duration >= 300);
      } else if (max) {
        filtered = filtered?.filter(session => session?.duration >= min && session?.duration <= max);
      }
    }

    // Quality filter
    if (filters?.quality) {
      filtered = filtered?.filter(session => session?.quality === filters?.quality);
    }

    // Confidence filter
    if (filters?.confidence) {
      if (filters?.confidence === '90+') {
        filtered = filtered?.filter(session => session?.avgConfidence >= 90);
      } else if (filters?.confidence?.includes('-')) {
        const [min, max] = filters?.confidence?.split('-')?.map(Number);
        filtered = filtered?.filter(session => session?.avgConfidence >= min && session?.avgConfidence <= max);
      } else if (filters?.confidence === '0-50') {
        filtered = filtered?.filter(session => session?.avgConfidence < 50);
      }
    }

    // Sort
    filtered?.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'date':
          comparison = a?.recordedAt - b?.recordedAt;
          break;
        case 'name':
          comparison = a?.name?.localeCompare(b?.name);
          break;
        case 'duration':
          comparison = a?.duration - b?.duration;
          break;
        case 'confidence':
          comparison = a?.avgConfidence - b?.avgConfidence;
          break;
        default:
          comparison = 0;
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });

    setFilteredSessions(filtered);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      startDate: '',
      endDate: '',
      duration: '',
      quality: '',
      confidence: ''
    });
  };

  const handlePlay = (session) => {
    setSelectedSession(session);
    setPlaybackModal(true);
  };

  const handleExport = (session) => {
    setSelectedSession(session);
    setExportModal(true);
  };

  const handleDelete = (session) => {
    setSelectedSession(session);
    setDeleteModal(true);
  };

  const handleConfirmDelete = (session) => {
    setSessions(prev => prev?.filter(s => s?.id !== session?.id));
    setDeleteModal(false);
    setSelectedSession(null);
  };

  const handleExportConfirm = (session, options, settings) => {
    // Simulate export process
    console.log('Exporting session:', session?.id, options, settings);
  };

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Session Recordings - PoseVision 3D</title>
          <meta name="description" content="Review and manage your pose detection session recordings" />
        </Helmet>
        
        <div className="pt-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading your recordings...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Session Recordings - PoseVision 3D</title>
        <meta name="description" content="Review, analyze, and manage your pose detection session recordings with playback and export options" />
      </Helmet>
      <div className="pt-20 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Session Recordings</h1>
              <p className="text-muted-foreground">
                Review and manage your captured pose detection sessions
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              {/* Sort Controls */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e?.target?.value)}
                  className="px-3 py-1 bg-input border border-border rounded text-sm text-foreground"
                >
                  <option value="date">Date</option>
                  <option value="name">Name</option>
                  <option value="duration">Duration</option>
                  <option value="confidence">Confidence</option>
                </select>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="text-muted-foreground hover:text-foreground"
                />
              </div>

              {/* Session Count */}
              <div className="text-sm text-muted-foreground">
                {filteredSessions?.length} of {sessions?.length} sessions
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />

          {/* Sessions Grid */}
          {filteredSessions?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSessions?.map((session) => (
                <SessionCard
                  key={session?.id}
                  session={session}
                  onPlay={handlePlay}
                  onExport={handleExport}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              hasFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />
          )}
        </div>
      </div>
      {/* Modals */}
      <PlaybackModal
        session={selectedSession}
        isOpen={playbackModal}
        onClose={() => {
          setPlaybackModal(false);
          setSelectedSession(null);
        }}
      />
      <ExportModal
        session={selectedSession}
        isOpen={exportModal}
        onClose={() => {
          setExportModal(false);
          setSelectedSession(null);
        }}
        onExport={handleExportConfirm}
      />
      <DeleteConfirmModal
        session={selectedSession}
        isOpen={deleteModal}
        onClose={() => {
          setDeleteModal(false);
          setSelectedSession(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default SessionRecordings;