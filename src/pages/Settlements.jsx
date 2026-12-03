
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowLeftRight, CheckCircle } from 'lucide-react';
import './Settlements.css';

function Settlements() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const [expenses] = useState(() => {
    return JSON.parse(localStorage.getItem('expenses')) || [];
  });

  const [settlements, setSettlements] = useState(() => {
    return JSON.parse(localStorage.getItem('settlements')) || [];
  });

  const groups = JSON.parse(localStorage.getItem('groups')) || [];

  const myGroups = groups.filter(group =>
    group.members.includes(user?.email)
  );

  const myExpenses = expenses.filter(expense =>
    myGroups.some(group => group.id === expense.groupId)
  );

  const handleSettle = (expenseId, memberEmail, amount) => {
    const newSettlement = {
      id: Date.now(),
      expenseId,
      memberEmail,
      amount,
      settledBy: user.email,
      date: new Date().toLocaleDateString()
    };

    const updated = [...settlements, newSettlement];

    setSettlements(updated);
    localStorage.setItem('settlements', JSON.stringify(updated));

    alert('Settlement marked as completed!');
  };

  return (
    <div className="settlements-page">
      <header className="settlements-header">
        <button onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Dashboard
        </button>
        <h1>Settlements</h1>
      </header>

      <section className="settlements-content">
        <h2>Expense Settlements</h2>
        <p>Track payments between group members.</p>

        {myExpenses.length === 0 ? (
          <div className="no-settlements">
            <ArrowLeftRight size={38} />
            <h3>No settlements available</h3>
            <p>Add an expense first to see settlement details.</p>
          </div>
        ) : (
          myExpenses.map(expense => {
            const group = myGroups.find(
              g => g.id === expense.groupId
            );

            return (
              <div className="settlement-card" key={expense.id}>
                <h3>{expense.title}</h3>
                <p>Group: {group?.name}</p>
                <p>Total amount: ₹{expense.amount.toFixed(2)}</p>
                <p>Paid by: {expense.paidBy}</p>

                <div className="settlement-members">
                  {expense.members
                    .filter(email => email !== expense.paidBy)
                    .map(email => {
                      const alreadySettled = settlements.some(
                        s =>
                          s.expenseId === expense.id &&
                          s.memberEmail === email
                      );

                      return (
                        <div className="settlement-member" key={email}>
                          <div>
                            <strong>{email}</strong>
                            <p>
                              Owes ₹{expense.splitAmount.toFixed(2)}
                            </p>
                          </div>

                          {alreadySettled ? (
                            <span className="settled-label">
                              <CheckCircle size={16} /> Settled
                            </span>
                          ) : (
                            <button
                              onClick={() =>
                                handleSettle(
                                  expense.id,
                                  email,
                                  expense.splitAmount
                                )
                              }
                            >
                              Mark Settled
                            </button>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}

export default Settlements;
