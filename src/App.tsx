import React from 'react';
import { Link } from 'react-router-dom';

const App: React.FC = () => {
  return (
    <nav className="navbar">
      <span className="nav-brand">♠ Blackjack 21</span>
      <div className="nav-links">
        <Link to="/">Home</Link> | <Link to="/jogo">Jogo</Link>
      </div>
    </nav>
  );
};

export default App;
