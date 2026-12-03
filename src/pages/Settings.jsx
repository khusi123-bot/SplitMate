
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Save } from 'lucide-react';
import './Settings.css';

function Settings() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem('loggedInUser')
  );

  const [name, setName] = useState(currentUser?.name || '');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your name.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const updatedUsers = users.map(user =>
      user.email === currentUser.email
        ? { ...user, name: name.trim() }
        : user
    );

    const updatedUser = {
      ...currentUser,
      name: name.trim()
    };

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));

    alert('Profile updated successfully!');
  };

  return (
    <div className="settings-page">
      <div className="settings-card">

        <button
          className="settings-back"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="settings-heading">
          <User size={32} />
          <h1>Account Settings</h1>
          <p>Manage your profile information.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <div className="settings-input">
            <User size={18} />
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <label>Email Address</label>
          <div className="settings-input">
            <Mail size={18} />
            <input
              type="email"
              value={currentUser?.email || ''}
              readOnly
            />
          </div>

          <button type="submit" className="settings-save">
            <Save size={17} /> Save Changes
          </button>

        </form>
      </div>
    </div>
  );
}

export default Settings;
