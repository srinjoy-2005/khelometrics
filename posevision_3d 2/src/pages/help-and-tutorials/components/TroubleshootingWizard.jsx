import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TroubleshootingWizard = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [diagnosticResults, setDiagnosticResults] = useState(null);

  const troubleshootingSteps = [
    {
      id: 'issue-type',
      title: 'What type of issue are you experiencing?',
      type: 'single-choice',
      options: [
        { id: 'camera', label: 'Camera not working', icon: 'Camera' },
        { id: 'performance', label: 'Slow performance', icon: 'Zap' },
        { id: 'detection', label: 'Pose detection issues', icon: 'User' },
        { id: 'export', label: 'Export problems', icon: 'Download' }
      ]
    },
    {
      id: 'camera-details',
      title: 'Camera Issue Details',
      type: 'single-choice',
      condition: (answers) => answers?.['issue-type'] === 'camera',
      options: [
        { id: 'no-access', label: 'No camera access permission', icon: 'Shield' },
        { id: 'black-screen', label: 'Black screen', icon: 'Monitor' },
        { id: 'poor-quality', label: 'Poor video quality', icon: 'Eye' }
      ]
    },
    {
      id: 'performance-details',
      title: 'Performance Issue Details',
      type: 'single-choice',
      condition: (answers) => answers?.['issue-type'] === 'performance',
      options: [
        { id: 'low-fps', label: 'Low frame rate', icon: 'Activity' },
        { id: 'lag', label: 'Detection lag', icon: 'Clock' },
        { id: 'freeze', label: 'Application freezing', icon: 'Pause' }
      ]
    }
  ];

  const getCurrentStep = () => {
    return troubleshootingSteps?.find(step => {
      if (step?.condition) {
        return step?.condition(answers) && !answers?.[step?.id];
      }
      return !answers?.[step?.id];
    }) || troubleshootingSteps?.[troubleshootingSteps?.length - 1];
  };

  const handleAnswer = (stepId, answerId) => {
    const newAnswers = { ...answers, [stepId]: answerId };
    setAnswers(newAnswers);
    
    // Check if we have enough answers to provide solution
    if (Object.keys(newAnswers)?.length >= 2) {
      generateSolution(newAnswers);
    }
  };

  const generateSolution = (userAnswers) => {
    const solutions = {
      'camera-no-access': {
        title: 'Camera Permission Issue',
        steps: [
          'Click the camera icon in your browser\'s address bar',
          'Select "Allow" for camera access',
          'Refresh the page and try again',
          'If still not working, check browser settings under Privacy & Security'
        ],
        additionalInfo: 'Most browsers require HTTPS for camera access. Make sure you\'re using a secure connection.'
      },
      'camera-black-screen': {
        title: 'Black Screen Solution',
        steps: [
          'Check if another application is using your camera',
          'Close other video applications (Zoom, Skype, etc.)',
          'Try switching to a different camera if available',
          'Restart your browser and try again'
        ],
        additionalInfo: 'Some antivirus software can block camera access. Check your security settings.'
      },
      'performance-low-fps': {
        title: 'Improve Frame Rate',
        steps: [
          'Lower the video resolution in settings',
          'Close other browser tabs and applications',
          'Ensure good lighting for better detection',
          'Try using Chrome or Edge for better performance'
        ],
        additionalInfo: 'Pose detection is CPU intensive. Consider using a more powerful device for better performance.'
      }
    };

    const solutionKey = `${userAnswers?.['issue-type']}-${userAnswers?.[Object.keys(userAnswers)?.[1]]}`;
    setDiagnosticResults(solutions?.[solutionKey] || {
      title: 'General Troubleshooting',
      steps: [
        'Refresh the page and try again',
        'Clear your browser cache',
        'Update your browser to the latest version',
        'Contact support if the issue persists'
      ],
      additionalInfo: 'For additional help, please contact our support team with details about your issue.'
    });
  };

  const resetWizard = () => {
    setCurrentStep(0);
    setAnswers({});
    setDiagnosticResults(null);
  };

  if (!isOpen) return null;

  const currentStepData = getCurrentStep();

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-modal flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Wrench" size={20} color="var(--color-primary)" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Troubleshooting Wizard</h2>
          </div>
          <Button variant="ghost" size="sm" iconName="X" onClick={onClose} />
        </div>

        <div className="p-6">
          {!diagnosticResults ? (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="HelpCircle" size={16} />
                <span>Step {Object.keys(answers)?.length + 1} of 3</span>
              </div>

              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">
                  {currentStepData?.title}
                </h3>
                
                <div className="grid gap-3">
                  {currentStepData?.options?.map((option) => (
                    <button
                      key={option?.id}
                      onClick={() => handleAnswer(currentStepData?.id, option?.id)}
                      className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted transition-colors duration-200 text-left"
                    >
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name={option?.icon} size={16} color="var(--color-primary)" />
                      </div>
                      <span className="font-medium text-foreground">{option?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{diagnosticResults?.title}</h3>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Follow these steps:</h4>
                <ol className="space-y-3">
                  {diagnosticResults?.steps?.map((step, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {diagnosticResults?.additionalInfo && (
                <div className="bg-muted/50 border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-2">
                    <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5" />
                    <p className="text-sm text-muted-foreground">{diagnosticResults?.additionalInfo}</p>
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <Button variant="outline" onClick={resetWizard} iconName="RotateCcw">
                  Start Over
                </Button>
                <Button variant="default" onClick={onClose} iconName="CheckCircle">
                  Got It
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TroubleshootingWizard;