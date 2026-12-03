
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Users } from 'lucide-react';
import './Groups.css';

function Groups() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');

  const [groups, setGroups] = useState(() => {
    return JSON.parse(localStorage.getItem('groups')) || [];
  });

  // Create a new group
  const handleCreateGroup = (e) => {
    e.preventDefault();

    if (!user) {
      navigate('/');
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName,
      description,
      createdBy: user.email,
      members: [user.email],
      createdAt: new Date().toLocaleDateString()
    };

    const updatedGroups = [...groups, newGroup];

    setGroups(updatedGroups);
    localStorage.setItem('groups', JSON.stringify(updatedGroups));

    setGroupName('');
    setDescription('');

    alert('Group created successfully!');
  };

  // Add a member to a group
  const handleAddMember = (groupId) => {
    const email = prompt('Enter the registered member email:');

    if (!email) return;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const member = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!member) {
      alert('No registered user found with this email!');
      return;
    }

    const updatedGroups = groups.map((group) => {
      if (group.id === groupId) {
        if (group.members.includes(member.email)) {
          alert('This member is already in the group!');
          return group;
        }

        return {
          ...group,
          members: [...group.members, member.email]
        };
      }

      return group;
    });

    setGroups(updatedGroups);
    localStorage.setItem('groups', JSON.stringify(updatedGroups));

    alert('Member added successfully!');
  };

  // Display groups belonging to the logged-in user
  const myGroups = groups.filter(
    (group) => group.members.includes(user?.email)
  );

  return (
    <div className="groups-page">

      <header className="groups-header">
        <button onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Dashboard
        </button>

        <h1>My Groups</h1>
      </header>

      <div className="group-content">

        {/* Create Group Form */}
        <form className="group-form" onSubmit={handleCreateGroup}>
          <h2>Create a New Group</h2>

          <label>Group Name</label>
          <input
            type="text"
            placeholder="e.g. College Friends"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            required
          />

          <label>Description</label>
          <input
            type="text"
            placeholder="What is this group for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">
            <Plus size={18} /> Create Group
          </button>
        </form>

        {/* Group List */}
        <section className="group-list">
          <h2>Your Groups</h2>

          {myGroups.length === 0 ? (
            <div className="no-groups">
              <Users size={38} />
              <h3>No groups created yet</h3>
              <p>Create your first group to get started.</p>
            </div>
          ) : (
            myGroups.map((group) => (
              <div className="group-card" key={group.id}>

                <div className="group-icon">
                  <Users size={24} />
                </div>

                <div className="group-details">
                  <h3>{group.name}</h3>

                  <p>
                    {group.description || 'No description'}
                  </p>

                  <span>
                    {group.members.length} member(s)
                  </span>

                  <div className="member-list">
                    {group.members.map((email) => (
                      <p key={email}>• {email}</p>
                    ))}
                  </div>

                  <button
                    className="add-member-button"
                    onClick={() => handleAddMember(group.id)}
                  >
                    <Plus size={16} /> Add Member
                  </button>

                </div>
              </div>
            ))
          )}
        </section>

      </div>
    </div>
  );
}

export default Groups;
