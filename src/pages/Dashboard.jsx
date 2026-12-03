
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Receipt,
  ArrowLeftRight,
  Settings,
  LogOut,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const allGroups = JSON.parse(localStorage.getItem('groups')) || [];
  const allExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
  const settlements = JSON.parse(localStorage.getItem('settlements')) || [];

  const myGroups = allGroups.filter(group =>
    group.members.includes(user?.email)
  );

  const myExpenses = allExpenses.filter(expense =>
    myGroups.some(group => group.id === expense.groupId)
  );

  const totalExpenses = myExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  let youOwe = 0;
  let youAreOwed = 0;

  myExpenses.forEach(expense => {
    const members = expense.members || [];
    const split = expense.splitAmount || 0;

    if (expense.paidBy === user?.email) {
      members.forEach(member => {
        if (member !== user.email) {
          const alreadySettled = settlements
            .filter(s =>
              s.expenseId === expense.id &&
              s.memberEmail === member
            )
            .reduce((sum, s) => sum + s.amount, 0);

          youAreOwed += Math.max(0, split - alreadySettled);
        }
      });
    } else if (members.includes(user?.email)) {
      const alreadySettled = settlements
        .filter(s =>
          s.expenseId === expense.id &&
          s.memberEmail === user.email
        )
        .reduce((sum, s) => sum + s.amount, 0);

      youOwe += Math.max(0, split - alreadySettled);
    }
  });

  const recentExpenses = [...myExpenses]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  const formatAmount = amount =>
    `₹${amount.toFixed(2)}`;

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/');
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">SplitMate.</h2>

        <nav>
          <a className="active">
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a onClick={() => navigate('/groups')}>
            <Users size={19} /> My Groups
          </a>

          <a onClick={() => navigate('/expenses')}>
            <Receipt size={19} /> Expenses
          </a>

          <a onClick={() => navigate('/settlements')}>
            <ArrowLeftRight size={19} /> Settlements
          </a>

          
            <Link to="/settings">
  <Settings size={19} /> Settings
</Link>
          
        </nav>

        <a href="/feedback">
  Feedback & Reports
</a>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.name || 'Member'}!</p>
          </div>

          <button
            className="create-group-button"
            onClick={() => navigate('/groups')}
          >
            <Plus size={18} /> Create Group
          </button>
        </header>

        <section className="summary-cards">
          <div className="summary-card">
            <div className="card-icon purple"><Wallet /></div>
            <p>Total Expenses</p>
            <h2>{formatAmount(totalExpenses)}</h2>
            <span>Spending in your groups</span>
          </div>

          <div className="summary-card">
            <div className="card-icon red"><TrendingDown /></div>
            <p>You Owe</p>
            <h2>{formatAmount(youOwe)}</h2>
            <span>Your unpaid share</span>
          </div>

          <div className="summary-card">
            <div className="card-icon green"><TrendingUp /></div>
            <p>You Are Owed</p>
            <h2>{formatAmount(youAreOwed)}</h2>
            <span>Unpaid shares owed to you</span>
          </div>
        </section>

        <section className="recent-section">
          <div className="section-heading">
            <div>
              <h2>Recent Expenses</h2>
              <p>Your latest shared expenses</p>
            </div>

            <button
              className="view-all"
              onClick={() => navigate('/expenses')}
            >
              View All
            </button>
          </div>

          {recentExpenses.length === 0 ? (
            <div className="empty-expenses">
              <Receipt size={38} />
              <h3>No expenses yet</h3>
              <p>Your recent expenses will appear here.</p>
            </div>
          ) : (
            <div className="dashboard-expense-list">
              {recentExpenses.map(expense => {
                const group = myGroups.find(
                  g => g.id === expense.groupId
                );

                return (
                  <div className="dashboard-expense-row" key={expense.id}>
                    <div className="dashboard-expense-icon">
                      <Receipt size={20} />
                    </div>

                    <div className="dashboard-expense-details">
                      <h3>{expense.title}</h3>
                      <p>
                        {group?.name || 'Group'} · Paid by {expense.paidBy}
                      </p>
                    </div>

                    <strong>{formatAmount(expense.amount)}</strong>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
