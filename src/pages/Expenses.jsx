
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Receipt, Plus } from 'lucide-react';
import './Expenses.css';

function Expenses() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const [groups] = useState(() => {
    const allGroups = JSON.parse(localStorage.getItem('groups')) || [];
    return allGroups.filter(group =>
      group.members.includes(user?.email)
    );
  });

  const [groupId, setGroupId] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');

  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem('expenses')) || [];
  });

  const selectedGroup = groups.find(
    group => group.id === Number(groupId)
  );

  const handleAddExpense = (e) => {
    e.preventDefault();

    if (!selectedGroup) {
      alert('Please select a group!');
      return;
    }

    if (!paidBy) {
      alert('Please select who paid!');
      return;
    }

    const expenseAmount = Number(amount);

    if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
      alert('Enter a valid expense amount!');
      return;
    }

    const newExpense = {
      id: Date.now(),
      groupId: selectedGroup.id,
      title,
      amount: expenseAmount,
      paidBy,
      members: [...selectedGroup.members],
      splitAmount: expenseAmount / selectedGroup.members.length,
      date: new Date().toLocaleDateString()
    };

    const updatedExpenses = [...expenses, newExpense];

    setExpenses(updatedExpenses);
    localStorage.setItem('expenses', JSON.stringify(updatedExpenses));

    setTitle('');
    setAmount('');
    setPaidBy('');

    alert('Expense added successfully!');
  };

  return (
    <div className="expenses-page">
      <header className="expenses-header">
        <button onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Dashboard
        </button>
        <h1>Expenses</h1>
      </header>

      <div className="expenses-content">
        <form className="expense-form" onSubmit={handleAddExpense}>
          <h2><Plus size={20} /> Add New Expense</h2>

          <label>Select Group</label>
          <select
            value={groupId}
            onChange={(e) => {
              setGroupId(e.target.value);
              setPaidBy('');
            }}
            required
          >
            <option value="">Choose a group</option>
            {groups.map(group => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>

          <label>Expense Name</label>
          <input
            type="text"
            placeholder="e.g. Dinner, Groceries"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <label>Paid By</label>
          <select
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            required
            disabled={!selectedGroup}
          >
            <option value="">Select member</option>
            {selectedGroup?.members.map(email => (
              <option key={email} value={email}>
                {email}
              </option>
            ))}
          </select>

          {selectedGroup && (
            <div className="split-preview">
              <p>Split between: {selectedGroup.members.length} members</p>
              <h3>
                ₹{amount && Number(amount) > 0
                  ? (Number(amount) / selectedGroup.members.length).toFixed(2)
                  : '0.00'} per person
              </h3>
            </div>
          )}

          <button type="submit">
            <Plus size={18} /> Save Expense
          </button>
        </form>

        <section className="expense-list">
          <h2>Recent Expenses</h2>

          {expenses.filter(expense =>
            groups.some(group => group.id === expense.groupId)
          ).length === 0 ? (
            <div className="no-expenses">
              <Receipt size={38} />
              <h3>No expenses yet</h3>
              <p>Your saved expenses will appear here.</p>
            </div>
          ) : (
            expenses
              .filter(expense =>
                groups.some(group => group.id === expense.groupId)
              )
              .map(expense => (
                <div className="expense-card" key={expense.id}>
                  <div>
                    <h3>{expense.title}</h3>
                    <p>Paid by: {expense.paidBy}</p>
                    <span>{expense.date}</span>
                  </div>

                  <div className="expense-amount">
                    <h3>₹{expense.amount.toFixed(2)}</h3>
                    <span>
                      ₹{expense.splitAmount.toFixed(2)} / person
                    </span>
                  </div>
                </div>
              ))
          )}
        </section>
      </div>
    </div>
  );
}

export default Expenses;
