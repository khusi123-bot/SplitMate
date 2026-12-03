
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  Receipt,
  Layers,
  LogOut,
  Wallet,
  TrendingUp,
  UserCheck,
  MessageSquare
} from 'lucide-react';

import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();

  const [users, setUsers] = useState(() =>
    JSON.parse(localStorage.getItem('users')) || []
  );

  const [groups, setGroups] = useState(() =>
    JSON.parse(localStorage.getItem('groups')) || []
  );

  const [expenses, setExpenses] = useState(() =>
    JSON.parse(localStorage.getItem('expenses')) || []
  );

  const [feedback, setFeedback] = useState(() =>
    JSON.parse(localStorage.getItem('feedback')) || []
  );

  const members = users.filter(user => user.role === 'user');

  const totalAmount = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Delete User
  const handleDeleteUser = (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    const updatedUsers = users.filter(user => user.id !== userId);

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);

    alert('User deleted successfully!');
  };

  // Delete Group and Related Expenses
  const handleDeleteGroup = (groupId) => {
    if (!window.confirm('Delete this group and all its expenses?')) return;

    const updatedGroups = groups.filter(group => group.id !== groupId);

    const deletedExpenseIds = expenses
      .filter(expense => expense.groupId === groupId)
      .map(expense => expense.id);

    const updatedExpenses = expenses.filter(
      expense => expense.groupId !== groupId
    );

    const allSettlements = JSON.parse(
      localStorage.getItem('settlements')
    ) || [];

    const updatedSettlements = allSettlements.filter(
      settlement => !deletedExpenseIds.includes(settlement.expenseId)
    );

    localStorage.setItem('groups', JSON.stringify(updatedGroups));
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    localStorage.setItem('settlements', JSON.stringify(updatedSettlements));

    setGroups(updatedGroups);
    setExpenses(updatedExpenses);

    alert('Group deleted successfully!');
  };

  // Delete Expense and Related Settlements
  const handleDeleteExpense = (expenseId) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    const updatedExpenses = expenses.filter(
      expense => expense.id !== expenseId
    );

    const allSettlements = JSON.parse(
      localStorage.getItem('settlements')
    ) || [];

    const updatedSettlements = allSettlements.filter(
      settlement => settlement.expenseId !== expenseId
    );

    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));
    localStorage.setItem('settlements', JSON.stringify(updatedSettlements));

    setExpenses(updatedExpenses);

    alert('Expense deleted successfully!');
  };

  // Delete Feedback
  const handleDeleteFeedback = (feedbackId) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;

    const updatedFeedback = feedback.filter(
      item => item.id !== feedbackId
    );

    localStorage.setItem('feedback', JSON.stringify(updatedFeedback));
    setFeedback(updatedFeedback);

    alert('Feedback deleted successfully!');
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>SplitMate.</h2>
        <span className="admin-label">ADMIN PANEL</span>

        <nav>
          <a className="active" href="#top">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a href="#users">
            <Users size={19} />
            Users
          </a>

          <a href="#groups">
            <Layers size={19} />
            Groups
          </a>

          <a href="#expenses">
            <Receipt size={19} />
            Expenses
          </a>

          <a href="#feedback">
            <MessageSquare size={19} />
            Feedback
          </a>
        </nav>

        <button onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main" id="top">

        <header className="admin-header">
          <div>
            <h1>Administrator Dashboard</h1>
            <p>Monitor and manage SplitMate activity.</p>
          </div>

          <span className="admin-badge">Administrator</span>
        </header>

        {/* Statistics */}
        <section className="admin-stats">

          <div className="admin-stat-card">
            <Users />
            <p>Total Users</p>
            <h2>{members.length}</h2>
          </div>

          <div className="admin-stat-card">
            <Layers />
            <p>Total Groups</p>
            <h2>{groups.length}</h2>
          </div>

          <div className="admin-stat-card">
            <Receipt />
            <p>Total Expenses</p>
            <h2>{expenses.length}</h2>
          </div>

          <div className="admin-stat-card">
            <Wallet />
            <p>Total Spending</p>
            <h2>₹{totalAmount.toFixed(2)}</h2>
          </div>

        </section>

        {/* Registered Users */}
        <section className="admin-section" id="users">
          <h2>
            <UserCheck size={20} />
            Registered Users
          </h2>

          {members.length === 0 ? (
            <p className="admin-empty">No registered users yet.</p>
          ) : (
            members.map(member => (
              <div className="admin-list-row" key={member.id}>
                <div>
                  <strong>{member.name}</strong>
                  <p>{member.email}</p>
                </div>

                <div className="admin-user-actions">
                  <span>Member</span>

                  <button
                    type="button"
                    className="delete-user-button"
                    onClick={() => handleDeleteUser(member.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Groups */}
        <section className="admin-section" id="groups">
          <h2>
            <Layers size={20} />
            All Groups
          </h2>

          {groups.length === 0 ? (
            <p className="admin-empty">No groups created yet.</p>
          ) : (
            groups.map(group => (
              <div className="admin-list-row" key={group.id}>
                <div>
                  <strong>{group.name}</strong>
                  <p>{group.members.length} members</p>
                </div>

                <div className="admin-user-actions">
                  <span>{group.createdAt}</span>

                  <button
                    type="button"
                    className="delete-user-button"
                    onClick={() => handleDeleteGroup(group.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Expenses */}
        <section className="admin-section" id="expenses">
          <h2>
            <TrendingUp size={20} />
            All Expenses
          </h2>

          {expenses.length === 0 ? (
            <p className="admin-empty">No expenses recorded yet.</p>
          ) : (
            expenses.map(expense => (
              <div className="admin-list-row" key={expense.id}>
                <div>
                  <strong>{expense.title}</strong>
                  <p>Paid by: {expense.paidBy}</p>
                </div>

                <div className="admin-user-actions">
                  <strong>
                    ₹{Number(expense.amount).toFixed(2)}
                  </strong>

                  <button
                    type="button"
                    className="delete-user-button"
                    onClick={() => handleDeleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Feedback */}
        <section className="admin-section" id="feedback">
          <h2>
            <MessageSquare size={20} />
            Member Feedback & Reports
          </h2>

          {feedback.length === 0 ? (
            <p className="admin-empty">
              No feedback or reports submitted yet.
            </p>
          ) : (
            feedback.map(item => (
              <div className="admin-list-row" key={item.id}>
                <div>
                  <strong>{item.type}</strong>
                  <p>{item.name} ({item.email})</p>
                  <p>Rating: {item.rating}/5</p>
                  <p>{item.message}</p>
                  <p>{item.date} | {item.status}</p>
                </div>

                <button
                  type="button"
                  className="delete-user-button"
                  onClick={() => handleDeleteFeedback(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
