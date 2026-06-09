import React from 'react';

interface GameControlsProps {
  onHit: () => void;
  onStand: () => void;
  onNewGame: () => void;
  gameActive?: boolean;
}

const GameControls: React.FC<GameControlsProps> = ({
  onHit,
  onStand,
  onNewGame,
  gameActive = true,
}) => {
  return (
    <div className="game-controls">
      <button onClick={onHit} disabled={!gameActive}>Hit</button>
      <button onClick={onStand} disabled={!gameActive}>Stand</button>
      <button onClick={onNewGame} className="btn-new-game">Nova Partida</button>
    </div>
  );
};

export default GameControls;
