import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunitySection = () => {
  const [activeTab, setActiveTab] = useState('tips');

  const communityTips = [
    {
      id: 1,
      author: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      title: 'Perfect Lighting Setup for Pose Detection',
      content: `After months of testing, I found that positioning a ring light behind your monitor creates the most consistent pose detection. The even lighting eliminates shadows that can confuse the AI model.\n\nKey tips:\n• Use daylight-balanced LED (5600K)\n• Position light 2-3 feet behind screen\n• Avoid backlighting from windows`,
      likes: 47,
      replies: 12,
      timestamp: '2 days ago',
      tags: ['lighting', 'setup', 'accuracy']
    },
    {
      id: 2,
      author: 'Marcus Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      title: 'Optimizing Performance on Older Hardware',
      content: `Running PoseVision 3D on a 2018 laptop? Here's how I got smooth 30fps:\n\n1. Lower camera resolution to 720p\n2. Close all other browser tabs\n3. Use Chrome with hardware acceleration enabled\n4. Position yourself 4-6 feet from camera for better detection efficiency`,
      likes: 33,
      replies: 8,
      timestamp: '4 days ago',
      tags: ['performance', 'optimization', 'hardware']
    },
    {
      id: 3,
      author: 'Dr. Emily Rodriguez',avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150',title: 'Using PoseVision for Physical Therapy Assessment',content: `As a PT, I've been using this tool to analyze patient movement patterns. The 3D visualization helps patients understand their posture issues better than traditional methods.\n\nBest practices for clinical use:\n• Record sessions for progress tracking\n• Use side-view angle for spinal alignment\n• Export data for documentation`,
      likes: 89,
      replies: 23,
      timestamp: '1 week ago',
      tags: ['healthcare', 'therapy', 'clinical']
    }
  ];

  const challenges = [
    {
      id: 1,
      title: 'Weekly Pose Challenge: Yoga Flow',
      description: 'Record a 5-minute yoga sequence and share your 3D visualization. Focus on smooth transitions between poses.',
      participants: 156,
      deadline: '3 days left',
      difficulty: 'Intermediate',
      prize: 'Featured on community page',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300'
    },
    {
      id: 2,
      title: 'Dance Move Breakdown',
      description: 'Break down a complex dance move into individual poses. Show the progression using our 3D tools.',
      participants: 89,
      deadline: '1 week left',
      difficulty: 'Advanced',
      prize: 'Tutorial feature + $50 gift card',
      image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=300'
    }
  ];

  const useCases = [
    {
      id: 1,
      category: 'Fitness Training',
      title: 'Personal Trainer Uses 3D Analysis for Form Correction',
      author: 'FitnessPro Mike',
      description: `I use PoseVision 3D to help clients perfect their squat form. The real-time feedback shows exactly where their knees track and if their back maintains proper alignment.\n\nResults: 40% faster form improvement compared to traditional coaching methods.`,
      metrics: ['40% faster improvement', '95% client satisfaction', '200+ sessions recorded'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300'
    },
    {
      id: 2,
      category: 'Dance Education',
      title: 'Ballet Academy Integrates Motion Analysis',
      author: 'Prima Ballet School',
      description: `Our instructors use the 3D pose visualization to teach proper ballet positions. Students can see their arm and leg positioning in real-time, making corrections instantly.\n\nThe export feature lets us create progress portfolios for each student.`,
      metrics: ['30+ students enrolled', '85% technique improvement', '50+ routines analyzed'],
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=300'
    }
  ];

  const tabs = [
    { id: 'tips', label: 'Community Tips', icon: 'Lightbulb' },
    { id: 'challenges', label: 'Challenges', icon: 'Trophy' },
    { id: 'use-cases', label: 'Use Cases', icon: 'Users' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Community</h2>
        <Button variant="outline" iconName="Plus" size="sm">
          Share Your Tip
        </Button>
      </div>
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 transition-colors duration-200 ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={18} />
              <span className="font-medium">{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {activeTab === 'tips' && (
        <div className="space-y-6">
          {communityTips?.map((tip) => (
            <div key={tip?.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={tip?.avatar}
                  alt={tip?.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{tip?.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        by {tip?.author} • {tip?.timestamp}
                      </p>
                    </div>
                  </div>
                  
                  <div className="prose prose-sm max-w-none text-muted-foreground mb-4">
                    <p className="whitespace-pre-line">{tip?.content}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {tip?.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                        <Icon name="Heart" size={16} />
                        <span>{tip?.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                        <Icon name="MessageCircle" size={16} />
                        <span>{tip?.replies}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'challenges' && (
        <div className="grid gap-6 md:grid-cols-2">
          {challenges?.map((challenge) => (
            <div key={challenge?.id} className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src={challenge?.image}
                  alt={challenge?.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{challenge?.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    challenge?.difficulty === 'Intermediate' ?'bg-warning/10 text-warning' :'bg-error/10 text-error'
                  }`}>
                    {challenge?.difficulty}
                  </span>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4">{challenge?.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Participants</span>
                    <span className="font-medium text-foreground">{challenge?.participants}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Deadline</span>
                    <span className="font-medium text-warning">{challenge?.deadline}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Prize</span>
                    <span className="font-medium text-success">{challenge?.prize}</span>
                  </div>
                </div>
                
                <Button variant="default" fullWidth className="mt-4" iconName="Trophy">
                  Join Challenge
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'use-cases' && (
        <div className="space-y-6">
          {useCases?.map((useCase) => (
            <div key={useCase?.id} className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={useCase?.image}
                    alt={useCase?.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                      {useCase?.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">{useCase?.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">by {useCase?.author}</p>
                  
                  <p className="text-muted-foreground mb-4 whitespace-pre-line">{useCase?.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4">
                    {useCase?.metrics?.map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-lg font-bold text-primary">{metric?.split(' ')?.[0]}</div>
                        <div className="text-xs text-muted-foreground">{metric?.split(' ')?.slice(1)?.join(' ')}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunitySection;