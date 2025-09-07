import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TutorialCard from './components/TutorialCard';
import FAQItem from './components/FAQItem';
import TroubleshootingWizard from './components/TroubleshootingWizard';
import CommunitySection from './components/CommunitySection';
import SearchBar from './components/SearchBar';

const HelpAndTutorials = () => {
  const [activeSection, setActiveSection] = useState('tutorials');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredContent, setFilteredContent] = useState({});
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const tutorials = [
    {
      id: 1,
      title: 'Getting Started with Pose Detection',
      category: 'Basics',
      description: 'Learn the fundamentals of pose detection, camera setup, and your first 3D visualization session.',
      difficulty: 'Beginner',
      duration: '15 min',
      rating: 4.8,
      completions: '2.3k',
      icon: 'Play',
      hasVideo: true,
      hasInteractive: true
    },
    {
      id: 2,
      title: 'Optimizing Camera Settings',
      category: 'Setup',
      description: 'Master camera positioning, lighting conditions, and resolution settings for accurate pose detection.',
      difficulty: 'Beginner',
      duration: '12 min',
      rating: 4.6,
      completions: '1.8k',
      icon: 'Camera',
      hasVideo: true,
      hasInteractive: false
    },
    {
      id: 3,
      title: 'Advanced 3D Visualization Techniques',
      category: 'Visualization',
      description: 'Explore advanced 3D rendering options, custom animations, and professional visualization workflows.',
      difficulty: 'Advanced',
      duration: '25 min',
      rating: 4.9,
      completions: '892',
      icon: 'Box',
      hasVideo: true,
      hasInteractive: true
    },
    {
      id: 4,
      title: 'Multi-Person Pose Detection',
      category: 'Advanced',
      description: 'Set up and manage pose detection for multiple people simultaneously with group analysis features.',
      difficulty: 'Advanced',
      duration: '20 min',
      rating: 4.7,
      completions: '654',
      icon: 'Users',
      hasVideo: true,
      hasInteractive: false
    },
    {
      id: 5,
      title: 'Exporting and Sharing Your Data',
      category: 'Export',
      description: 'Learn various export formats, sharing options, and integration with external analysis tools.',
      difficulty: 'Intermediate',
      duration: '18 min',
      rating: 4.5,
      completions: '1.2k',
      icon: 'Download',
      hasVideo: false,
      hasInteractive: true
    },
    {
      id: 6,
      title: 'Performance Optimization Guide',
      category: 'Performance',
      description: 'Maximize frame rates, reduce latency, and optimize system resources for smooth pose detection.',
      difficulty: 'Intermediate',
      duration: '22 min',
      rating: 4.8,
      completions: '967',
      icon: 'Zap',
      hasVideo: true,
      hasInteractive: false
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'Why is my camera not working?',
      icon: 'Camera',
      answer: `<p>Camera issues are usually related to permissions or hardware conflicts. Here are the most common solutions:</p>
        <ul>
          <li><strong>Permission Issues:</strong> Click the camera icon in your browser's address bar and select "Allow"</li>
          <li><strong>Hardware Conflicts:</strong> Close other applications using your camera (Zoom, Skype, etc.)</li>
          <li><strong>Browser Compatibility:</strong> Use Chrome, Firefox, or Edge for best results</li>
          <li><strong>HTTPS Requirement:</strong> Ensure you're accessing the site via HTTPS</li>
        </ul>
        <p>If problems persist, try refreshing the page or restarting your browser.</p>`,
      relatedLinks: [
        { title: 'Camera Setup Tutorial', url: '#' },
        { title: 'Browser Compatibility Guide', url: '#' }
      ]
    },
    {
      id: 2,
      question: 'How can I improve pose detection accuracy?',
      icon: 'Target',
      answer: `<p>Detection accuracy depends on several factors that you can optimize:</p>
        <ul>
          <li><strong>Lighting:</strong> Use even, bright lighting without harsh shadows</li>
          <li><strong>Background:</strong> Stand against a plain, contrasting background</li>
          <li><strong>Distance:</strong> Position yourself 4-6 feet from the camera</li>
          <li><strong>Clothing:</strong> Wear fitted clothing that doesn't obscure body shape</li>
          <li><strong>Camera Quality:</strong> Use HD resolution (720p or higher)</li>
        </ul>
        <p>The confidence score in the top-right corner shows real-time accuracy levels.</p>`,
      relatedLinks: [
        { title: 'Lighting Setup Guide', url: '#' },
        { title: 'Calibration Tutorial', url: '#' }
      ]
    },
    {
      id: 3,
      question: 'Why is the application running slowly?',icon: 'Zap',
      answer: `<p>Performance issues can be resolved through several optimization techniques:</p>
        <ul>
          <li><strong>System Resources:</strong> Close unnecessary browser tabs and applications</li>
          <li><strong>Video Settings:</strong> Lower camera resolution to 720p in settings</li>
          <li><strong>Browser Choice:</strong> Chrome and Edge typically offer better performance</li>
          <li><strong>Hardware Acceleration:</strong> Enable GPU acceleration in browser settings</li>
          <li><strong>Background Apps:</strong> Disable resource-heavy applications</li>
        </ul>
        <p>Pose detection is computationally intensive. Consider upgrading hardware for optimal performance.</p>`,
      relatedLinks: [
        { title: 'Performance Optimization', url: '#' },
        { title: 'System Requirements', url: '#' }
      ]
    },
    {
      id: 4,
      question: 'How do I export my pose data?',icon: 'Download',
      answer: `<p>PoseVision 3D offers multiple export options for your pose detection data:</p>
        <ul>
          <li><strong>3D Models:</strong> Export as .obj, .fbx, or .gltf files</li>
          <li><strong>Animation Data:</strong> Save as .bvh or .json keyframe data</li>
          <li><strong>Video Recording:</strong> Export MP4 with 3D visualization overlay</li>
          <li><strong>Screenshots:</strong> Capture high-resolution 3D pose images</li>
          <li><strong>CSV Data:</strong> Raw coordinate data for analysis</li>
        </ul>
        <p>Access export options from the session recording panel or analysis dashboard.</p>`,
      relatedLinks: [
        { title: 'Export Tutorial', url: '#' },
        { title: 'File Format Guide', url: '#' }
      ]
    },
    {
      id: 5,
      question: 'Can I detect multiple people at once?',icon: 'Users',
      answer: `<p>Yes! PoseVision 3D supports multi-person pose detection with these capabilities:</p>
        <ul>
          <li><strong>Group Detection:</strong> Track up to 6 people simultaneously</li>
          <li><strong>Individual Analysis:</strong> Each person gets unique color coding</li>
          <li><strong>Comparative View:</strong> Side-by-side pose comparison</li>
          <li><strong>Group Recordings:</strong> Save and replay group sessions</li>
          <li><strong>Performance Impact:</strong> More people = higher system requirements</li>
        </ul>
        <p>Enable multi-person mode in the detection settings panel.</p>`,
      relatedLinks: [
        { title: 'Multi-Person Setup', url: '#' },
        { title: 'Group Analysis Guide', url: '#' }
      ]
    }
  ];

  const categories = [
    { id: 'all', label: 'All Categories', count: tutorials?.length },
    { id: 'Basics', label: 'Getting Started', count: tutorials?.filter(t => t?.category === 'Basics')?.length },
    { id: 'Setup', label: 'Setup & Configuration', count: tutorials?.filter(t => t?.category === 'Setup')?.length },
    { id: 'Visualization', label: '3D Visualization', count: tutorials?.filter(t => t?.category === 'Visualization')?.length },
    { id: 'Advanced', label: 'Advanced Features', count: tutorials?.filter(t => t?.category === 'Advanced')?.length },
    { id: 'Performance', label: 'Performance', count: tutorials?.filter(t => t?.category === 'Performance')?.length }
  ];

  const sections = [
    { id: 'tutorials', label: 'Tutorials', icon: 'BookOpen' },
    { id: 'faq', label: 'FAQ', icon: 'HelpCircle' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: 'Wrench' },
    { id: 'community', label: 'Community', icon: 'Users' }
  ];

  useEffect(() => {
    const filterContent = () => {
      const filtered = {
        tutorials: tutorials?.filter(tutorial => {
          const matchesSearch = !searchQuery || 
            tutorial?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
            tutorial?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
            tutorial?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase());
          
          const matchesCategory = selectedCategory === 'all' || tutorial?.category === selectedCategory;
          
          return matchesSearch && matchesCategory;
        }),
        faqs: faqs?.filter(faq => 
          !searchQuery || 
          faq?.question?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          faq?.answer?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        )
      };
      
      setFilteredContent(filtered);
    };

    filterContent();
  }, [searchQuery, selectedCategory]);

  const handleStartTutorial = (tutorial) => {
    console.log('Starting tutorial:', tutorial?.title);
    // In a real app, this would navigate to the tutorial content
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const quickActions = [
    {
      title: 'Start Live Detection',
      description: 'Jump straight into pose detection',
      icon: 'Camera',
      link: '/live-pose-detection',
      color: 'bg-primary/10 text-primary'
    },
    {
      title: 'View Recordings',
      description: 'Access your saved sessions',
      icon: 'Play',
      link: '/session-recordings',
      color: 'bg-secondary/10 text-secondary'
    },
    {
      title: 'Analysis Dashboard',
      description: 'Review detailed metrics',
      icon: 'BarChart3',
      link: '/pose-analysis-dashboard',
      color: 'bg-accent/10 text-accent'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Help & Tutorials
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Master pose detection, troubleshoot issues, and learn advanced 3D visualization techniques
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {quickActions?.map((action) => (
              <Link
                key={action?.title}
                to={action?.link}
                className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-all duration-200 group"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action?.color}`}>
                  <Icon name={action?.icon} size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {action?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{action?.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 space-y-6">
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-4">Sections</h3>
              <nav className="space-y-2">
                {sections?.map((section) => (
                  <button
                    key={section?.id}
                    onClick={() => setActiveSection(section?.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
                      activeSection === section?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={section?.icon} size={18} />
                    <span className="font-medium">{section?.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {activeSection === 'tutorials' && (
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories?.map((category) => (
                    <button
                      key={category?.id}
                      onClick={() => setSelectedCategory(category?.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors duration-200 ${
                        selectedCategory === category?.id
                          ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <span className="font-medium">{category?.label}</span>
                      <span className="text-xs bg-muted px-2 py-1 rounded-full">
                        {category?.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'troubleshooting' && (
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-4">Quick Help</h3>
                <Button
                  variant="default"
                  fullWidth
                  iconName="Wrench"
                  onClick={() => setIsWizardOpen(true)}
                >
                  Start Wizard
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Get step-by-step help for common issues
                </p>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeSection === 'tutorials' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">
                    {selectedCategory === 'all' ? 'All Tutorials' : categories?.find(c => c?.id === selectedCategory)?.label}
                  </h2>
                  <div className="text-sm text-muted-foreground">
                    {filteredContent?.tutorials?.length || 0} tutorials found
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {(filteredContent?.tutorials || tutorials)?.map((tutorial) => (
                    <TutorialCard
                      key={tutorial?.id}
                      tutorial={tutorial}
                      onStartTutorial={handleStartTutorial}
                    />
                  ))}
                </div>

                {filteredContent?.tutorials?.length === 0 && searchQuery && (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No tutorials found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search terms or browse all categories
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'faq' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
                  <div className="text-sm text-muted-foreground">
                    {filteredContent?.faqs?.length || faqs?.length} questions
                  </div>
                </div>

                <div className="space-y-4">
                  {(filteredContent?.faqs || faqs)?.map((faq) => (
                    <FAQItem key={faq?.id} faq={faq} />
                  ))}
                </div>

                {filteredContent?.faqs?.length === 0 && searchQuery && (
                  <div className="text-center py-12">
                    <Icon name="HelpCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No FAQs found</h3>
                    <p className="text-muted-foreground">
                      Try different search terms or contact support for help
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'troubleshooting' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Troubleshooting</h2>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="Wrench" size={20} color="var(--color-primary)" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">Troubleshooting Wizard</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Get personalized step-by-step solutions for your specific issues
                    </p>
                    <Button
                      variant="default"
                      fullWidth
                      iconName="ArrowRight"
                      onClick={() => setIsWizardOpen(true)}
                    >
                      Start Wizard
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <Icon name="Monitor" size={20} color="var(--color-secondary)" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">System Check</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      Verify your browser and hardware compatibility
                    </p>
                    <Button variant="outline" fullWidth iconName="CheckCircle">
                      Run System Check
                    </Button>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Common Issues</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {[
                      { title: 'Camera Access Denied', icon: 'Camera', description: 'Browser permission issues' },
                      { title: 'Poor Detection Quality', icon: 'Eye', description: 'Lighting and positioning tips' },
                      { title: 'Slow Performance', icon: 'Zap', description: 'Optimization recommendations' },
                      { title: 'Export Problems', icon: 'Download', description: 'File format and saving issues' }
                    ]?.map((issue, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted transition-colors cursor-pointer">
                        <Icon name={issue?.icon} size={20} color="var(--color-primary)" />
                        <div>
                          <h4 className="font-medium text-foreground">{issue?.title}</h4>
                          <p className="text-sm text-muted-foreground">{issue?.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'community' && <CommunitySection />}
          </div>
        </div>
      </div>
      <TroubleshootingWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
      />
    </div>
  );
};

export default HelpAndTutorials;