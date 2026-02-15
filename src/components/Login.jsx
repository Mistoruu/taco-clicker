import { useState } from 'react';

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('tacoUsers')) || {};
    } catch (e) {
      return {};
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Tous les champs sont requis.');
      return;
    }

    const users = getUsers();

    if (isRegister) {
      if (users[username]) {
        setError('Ce nom est déjà pris.');
        return;
      }
      users[username] = { password };
      localStorage.setItem('tacoUsers', JSON.stringify(users));
      onLogin(username);
    } else {
      if (!users[username]) {
        setError('Utilisateur introuvable.');
        return;
      }
      if (users[username].password !== password) {
        setError('Mot de passe incorrect.');
        return;
      }
      onLogin(username);
    }
  }

  return (
    <div className="login-overlay">
      <div className="login-card">
        <h1>Taco Clicker</h1>
        <h2>{isRegister ? 'Inscription' : 'Connexion'}</h2>

        <div className="login-form">
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {error && <p className="login-error">{error}</p>}
          <button className="login-btn" onClick={handleSubmit}>
            {isRegister ? "S'inscrire" : 'Se connecter'}
          </button>
        </div>

        <p className="login-switch">
          {isRegister ? 'Déjà un compte ?' : 'Pas encore de compte ?'}{' '}
          <span onClick={() => { setIsRegister(!isRegister); setError(''); }}>
            {isRegister ? 'Se connecter' : "S'inscrire"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;