import React from 'react';

interface Card {
  suit: string;
  rank: string;
  value: number;
}

interface CardProps {
  card: Card;
  faceDown?: boolean;
}

const suitSymbols: Record<string, string> = {
  spades: '♠',
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
};

const redSuits = ['hearts', 'diamonds'];

const CardComponent: React.FC<CardProps> = ({ card, faceDown = false }) => {
  if (faceDown) {
    return (
      <div className="card face-down">
        <span>?</span>
      </div>
    );
  }
  const symbol = suitSymbols[card.suit.toLowerCase()] || card.suit;
  const isRed = redSuits.includes(card.suit.toLowerCase());
  return (
    <div className={`card face-up ${isRed ? 'red' : 'black'}`}>
      <span className="rank">{card.rank}</span>
      <span className="suit">{symbol}</span>
    </div>
  );
};

export default CardComponent;
