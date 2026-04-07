function ProgressSteps({ currentStep }) {
  const steps = [
    { id: 1, label: 'Location', icon: '📍' },
    { id: 2, label: 'Top Crops', icon: '🌾' },
    { id: 3, label: 'Soil Analysis', icon: '🧪' },
    { id: 4, label: 'Weather', icon: '☁' },
    { id: 5, label: 'Best Crop', icon: '🎯' }
  ];

  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="progress-container" data-testid="progress-steps">
      <div className="progress-steps">
        <div className="progress-line">
          <div 
            className="progress-line-fill" 
            style={{ width: `${progressPercentage}%` }}
            data-testid="progress-fill"
          ></div>
        </div>
        
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={`step ${step.id === currentStep ? 'active' : ''} ${step.id < currentStep ? 'completed' : ''}`}
            data-testid={`step-${step.id}`}
          >
            <div className="step-icon">{step.icon}</div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressSteps;