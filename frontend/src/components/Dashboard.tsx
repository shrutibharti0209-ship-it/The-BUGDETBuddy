// dashboard.tsx
import React, { useState } from 'react';
import { useLocation ,useNavigate} from 'react-router-dom';
import './dashboard.css';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

const Dashboard = () => {
  const location = useLocation();
  const userName = location.state?.userName || 'Guest';

  const [budgets, setBudgets] = useState([
    { name: 'Groceries', amount: 1200, spent: 63.92, color: '#ff4d4f', showDetails: false },
    { name: 'Personal', amount: 140, spent: 65.23, color: '#ffa940', showDetails: false }
  ]);

  const [newBudget, setNewBudget] = useState({ name: '', amount: '' });
  const [newExpense, setNewExpense] = useState({ name: '', amount: '', category: 'Groceries' });

  const handleAddBudget = () => {
    if (newBudget.name && newBudget.amount) {
      setBudgets([...budgets, {
        name: newBudget.name,
        amount: parseFloat(newBudget.amount),
        spent: 0,
        color: '#' + Math.floor(Math.random()*16777215).toString(16),
        showDetails: false
      }]);
      setNewBudget({ name: '', amount: '' });
    }
  };

  const handleAddExpense = () => {
    if (newExpense.amount && newExpense.category) {
      setBudgets(budgets.map(budget => {
        if (budget.name === newExpense.category) {
          return { ...budget, spent: budget.spent + parseFloat(newExpense.amount) };
        }
        return budget;
      }));
      setNewExpense({ name: '', amount: '', category: newExpense.category });
    }
  };

  const toggleDetails = (index) => {
    const updated = budgets.map((b, i) => i === index ? { ...b, showDetails: !b.showDetails } : b);
    setBudgets(updated);
  };

  const navigate= useNavigate();
  const redirectToLogin=()=>{
  navigate("/")
  }
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">🏠 HomeBudget</div>
      </header>

      <h1 className="welcome-message">Welcome back, <span>{userName}</span></h1>
      <div className="form-section">
        <div className="form-card">
          <h2>Create budget</h2>
          <input type="text" placeholder="e.g., Groceries" value={newBudget.name} onChange={(e) => setNewBudget({ ...newBudget, name: e.target.value })} />
          <input type="number" placeholder="e.g., ₹350" value={newBudget.amount} onChange={(e) => setNewBudget({ ...newBudget, amount: e.target.value })} />
          <button onClick={handleAddBudget}>Create budget ➕</button>
        </div>

        <div className="form-card">
          <h2>Add New Expense</h2>
          <input type="text" placeholder="e.g., Coffee" value={newExpense.name} onChange={(e) => setNewExpense({ ...newExpense, name: e.target.value })} />
          <input type="number" placeholder="e.g., 3.50" value={newExpense.amount} onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })} />
          <select value={newExpense.category} onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}>
            {budgets.map(budget => <option key={budget.name} value={budget.name}>{budget.name}</option>)}
          </select>
          <button onClick={handleAddExpense}>Add Expense ➕</button>
        </div>
      </div>

      <h2 className="section-title">Existing Budgets</h2>
      <div className="budgets">
        {budgets.map((budget, index) => {
          const percentage = (budget.spent / budget.amount) * 100;
          return (
            <div key={budget.name} className="budget-card" style={{ borderColor: budget.color }}>
              <h3>{budget.name} <span>{formatCurrency(budget.amount)}</span></h3>
              <div className="progress-bar" style={{ color: budget.color }}>
                <div className="fill" style={{ width: `${percentage}%` }}></div>
              </div>
              <p><span>{formatCurrency(budget.spent)}</span> spent • {formatCurrency(budget.amount - budget.spent)} remaining</p>
              <button className="view-details" style={{ backgroundColor: budget.color }} onClick={() => toggleDetails(index)}>
                {budget.showDetails ? 'Hide Details ❌' : 'View Details 📋'}
              </button>
              {budget.showDetails && (
                <div className="details-card">
                  <p>📊 Detailed view for <strong>{budget.name}</strong></p>
                  <ul>
                    <li>Total Budget: {formatCurrency(budget.amount)}</li>
                    <li>Spent: {formatCurrency(budget.spent)}</li>
                    <li>Remaining: {formatCurrency(budget.amount - budget.spent)}</li>
                    <li>Spent Percentage: {percentage.toFixed(2)}%</li>
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <h2 className="section-title">Spending Breakdown</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={budgets}
              dataKey="spent"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {budgets.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;