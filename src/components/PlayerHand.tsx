import React from 'react';
import Card from './Card';

interface CardType {
  suit: string;
  rank: string;
  value: number;
}

interface Props {
  cards: CardType[];
  isDealer?: boolean;
}

function handScore(hand: CardType[]): number {
  let score = hand.reduce((t, c) => t + c.value, 0);
  let aces = hand.filter(c => c.rank === 'A').length;
  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }
  return score;
}

const PlayerHand: React.FC<Props> = ({ cards, isDealer }) => {
  const score = handScore(cards);

  return (
    <div className="player-hand">
      <h2>{isDealer ? 'Dealer' : 'Jogador'}</h2>
      <div className="cards">
        {cards.map((card, index) => (
          <Card key={index} card={card} />
        ))}
      </div>
      <p>Pontuação: <strong>{score}</strong></p>
    </div>
  );
};

export default PlayerHand;
