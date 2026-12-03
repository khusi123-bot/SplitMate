
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');

  const navigate = useNavigate();

  useEffect(() => {
  const users = JSON.parse(localStorage.getItem('users')) || [];

  const adminExists = users.some(
    user => user.role === 'admin'
  );

  if (!adminExists) {
    users.push({
      id: Date.now(),
      name: 'Administrator',
      email: 'admin@splitmate.com',
      password: 'admin123',
      role: 'admin'
    });

    localStorage.setItem('users', JSON.stringify(users));
  }
}, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const account = users.find(
      (user) =>
        user.email === email &&
        user.password === password &&
        user.role === role
    );

    if (!account) {
      alert('Invalid email or password!');
      return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(account));

    if (account.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <h1>SplitMate.</h1>
        <div className="login-message">
          <h2>Sharing expenses,</h2>
          <h2>made simple.</h2>
          <p>
            Manage group expenses, split bills
            and keep track of who owes whom.
          </p>
        </div>
        <p className="login-footer">
          Smart expense sharing for everyone.
        </p>
      </div>

      <div className="login-right">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Welcome back!</h2>
          <p className="login-subtitle">
            Sign in to continue to SplitMate
          </p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Login As</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Member</option>
            <option value="admin">Administrator</option>
          </select>

          <button type="submit" className="login-button">
            Sign In
          </button>

          <p className="register-text">
            Don't have an account?{' '}
            <Link to="/register">Create Account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
