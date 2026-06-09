import React from 'react';

interface GameStatusProps {
  status: string;
}

const GameStatus: React.FC<GameStatusProps> = ({ status }) => {
  return (
    <div className="game-status">
      <p>{status}</p>
    </div>
  );
};

export default GameStatus;
