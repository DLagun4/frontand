import React, { useState, useEffect } from 'react';
import App from '../App';
import PlayerHand from '../components/PlayerHand';
import GameControls from '../components/GameControls';
import GameStatus from '../components/GameStatus';
import Scoreboard from '../components/Scoreboard';

interface Card {
  suit: string;
  rank: string;
  value: number;
}

const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function cardValue(rank: string): number {
  if (rank === 'A') return 11;
  if (['J', 'Q', 'K'].includes(rank)) return 10;
  return parseInt(rank);
}

function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank, value: cardValue(rank) });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function handScore(hand: Card[]): number {
  let score = hand.reduce((t, c) => t + c.value, 0);
  let aces = hand.filter(c => c.rank === 'A').length;
  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }
  return score;
}

const Jogo: React.FC = () => {
  const [deck, setDeck] = useState<Card[]>([]);
  const [playerCards, setPlayerCards] = useState<Card[]>([]);
  const [dealerCards, setDealerCards] = useState<Card[]>([]);
  const [gameStatus, setGameStatus] = useState('Clique em Nova Partida para começar!');
  const [gameActive, setGameActive] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  useEffect(() => {
    setPlayerScore(handScore(playerCards));
  }, [playerCards]);

  useEffect(() => {
    setDealerScore(handScore(dealerCards));
  }, [dealerCards]);

  const handleNewGame = () => {
    const newDeck = createDeck();
    const pCards = [newDeck.pop()!, newDeck.pop()!];
    const dCards = [newDeck.pop()!, newDeck.pop()!];
    setDeck(newDeck);
    setPlayerCards(pCards);
    setDealerCards(dCards);
    setGameActive(true);
    setGameStatus('Sua vez — Hit ou Stand?');
  };

  const handleHit = () => {
    const newDeck = [...deck];
    const newCard = newDeck.pop()!;
    const newHand = [...playerCards, newCard];
    setDeck(newDeck);
    setPlayerCards(newHand);
    const score = handScore(newHand);
    if (score > 21) {
      setGameActive(false);
      setGameStatus('Ultrapassou 21! Dealer vence.');
      setLosses(l => l + 1);
    } else if (score === 21) {
      handleStandWithHand(newHand, newDeck);
    }
  };

  const handleStandWithHand = (pHand: Card[], currentDeck: Card[]) => {
    setGameActive(false);
    let dHand = [...dealerCards];
    let dDeck = [...currentDeck];
    while (handScore(dHand) < 17) {
      dHand.push(dDeck.pop()!);
    }
    setDealerCards(dHand);
    setDeck(dDeck);
    const ps = handScore(pHand);
    const ds = handScore(dHand);
    if (ds > 21 || ps > ds) {
      setGameStatus('Você vence! 🎉');
      setWins(w => w + 1);
    } else if (ds > ps) {
      setGameStatus('Dealer vence.');
      setLosses(l => l + 1);
    } else {
      setGameStatus('Empate!');
    }
  };

  const handleStand = () => {
    handleStandWithHand(playerCards, deck);
  };

  return (
    <div>
      <App />
      <div className="game-container">
        <Scoreboard playerScore={wins} dealerScore={losses} />
        <div className="player-section">
          <PlayerHand cards={dealerCards} isDealer={true} />
        </div>
        <div className="player-section">
          <PlayerHand cards={playerCards} isDealer={false} />
        </div>
        <GameStatus status={gameStatus} />
        <GameControls
          onHit={handleHit}
          onStand={handleStand}
          onNewGame={handleNewGame}
          gameActive={gameActive}
        />
      </div>
    </div>
  );
};

export default Jogo;
