
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (password.length < 6) {
      alert('Password must contain at least 6 characters');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert('An account with this email already exists!');
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: 'user'
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful!');
    navigate('/');
  };

  return (
    <div className="register-page">
      <div className="register-left">
        <h1>SplitMate.</h1>
        <div className="register-message">
          <h2>Start sharing,</h2>
          <h2>start saving.</h2>
          <p>
            Create your account and make managing
            shared expenses easier than ever.
          </p>
        </div>
        <p className="register-footer">
          Smart expense sharing for everyone.
        </p>
      </div>

      <div className="register-right">
        <form className="register-card" onSubmit={handleRegister}>
          <h2>Create an account</h2>
          <p className="register-subtitle">
            Join SplitMate today!
          </p>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" className="register-button">
            Create Account
          </button>

          <p className="login-text">
            Already have an account?{' '}
            <Link to="/">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
