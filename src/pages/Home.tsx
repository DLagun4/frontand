import React from 'react';
import { Link } from 'react-router-dom';
import App from '../App';

const Home: React.FC = () => {
  return (
    <div>
      <App />
      <div className="home-container">
        <h1>♠ Blackjack 21</h1>
        <p>Tente chegar mais perto de 21 do que o dealer sem ultrapassar!</p>
        <ul className="rules">
          <li>🃏 Números valem seu valor nominal</li>
          <li>👑 J, Q, K valem 10 pontos</li>
          <li>🅐 Ás vale 11 ou 1 (automático)</li>
          <li>💥 Passar de 21 = derrota</li>
          <li>🤖 Dealer compra até ter 17+</li>
        </ul>
        <Link to="/jogo" className="btn-start">Jogar agora</Link>
      </div>
    </div>
  );
};

export default Home;
