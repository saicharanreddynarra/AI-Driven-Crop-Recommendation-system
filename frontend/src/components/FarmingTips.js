function FarmingTips() {
  const tips = [
    'Always check soil moisture before irrigation',
    'Monitor weather forecasts daily',
    'Use organic fertilizers for better yield',
    'Practice crop rotation for soil health'
  ];

  return (
    <div className="tips-card" data-testid="farming-tips">
      <div className="tips-header">
        <span className="tips-icon">⚠</span>
        <h3 className="tips-title">Farming Tips</h3>
      </div>
      
      {tips.map((tip, index) => (
        <div key={index} className="tip-item" data-testid={`tip-${index}`}>
          <span className="tip-bullet">›</span>
          <span>{tip}</span>
        </div>
      ))}
    </div>
  );
}

export default FarmingTips;
