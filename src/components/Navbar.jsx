import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="gantry">
      <div className="gantry-bar">
        <div className="gantry-brand">
          <span className="gantry-shield">RP</span>
          <span className="gantry-title">Road Pulse</span>
        </div>
        <nav className="gantry-links">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/new-transaction">New Entry</NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
          <NavLink to="/plazas">Plazas</NavLink>
        </nav>
        <div className="gantry-user">
          <span>{user.username}</span>
          <button onClick={handleLogout}>Log out</button>
        </div>
      </div>
      <div className="gantry-stripe" aria-hidden="true" />
    </header>
  );
};

export default Navbar;
