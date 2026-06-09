import React from 'react';

interface ScoreboardProps {
  playerScore: number;
  dealerScore: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ playerScore, dealerScore }) => {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">Vitórias</span>
        <span className="score-value">{playerScore}</span>
      </div>
      <div className="score-item">
        <span className="score-label">Derrotas</span>
        <span className="score-value">{dealerScore}</span>
      </div>
    </div>
  );
};

export default Scoreboard;
