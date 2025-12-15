import React, { useState } from 'react';
import { Plus, Trash2, DollarSign, Calendar } from 'lucide-react';
import type { Income, Expense, ExpenseFrequency } from '../types';
import { toast } from 'sonner';

interface BudgetFormProps {
    incomes: Income[];
    setIncomes: React.Dispatch<React.SetStateAction<Income[]>>;
    expenses: Expense[];
    setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
    savings: number;
    setSavings: (amount: number) => void;
}

export const BudgetForm: React.FC<BudgetFormProps> = ({
    incomes,
    setIncomes,
    expenses,
    setExpenses,
    savings,
    setSavings
}) => {
    const [newExpenseName, setNewExpenseName] = useState('');
    const [newExpenseAmount, setNewExpenseAmount] = useState('');
    const [newExpenseFreq, setNewExpenseFreq] = useState<ExpenseFrequency>('Monthly');
    const [newExpenseFlexible, setNewExpenseFlexible] = useState(false);

    const addIncome = () => {
        const newIncome: Income = {
            id: crypto.randomUUID(),
            source: `Source ${incomes.length + 1}`,
            weeklyAmount: 0,
        };
        setIncomes([...incomes, newIncome]);
    };

    const updateIncome = (id: string, amount: number) => {
        setIncomes(incomes.map(inc => inc.id === id ? { ...inc, weeklyAmount: amount } : inc));
    };

    const removeIncome = (id: string) => {
        setIncomes(incomes.filter(inc => inc.id !== id));
    };

    const addExpense = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newExpenseName || !newExpenseAmount) return;

        // Check for duplicates
        if (expenses.some(exp => exp.name.toLowerCase() === newExpenseName.trim().toLowerCase())) {
            toast.error('This expense already exists!');
            return;
        }

        const newExpense: Expense = {
            id: crypto.randomUUID(),
            name: newExpenseName,
            amount: parseFloat(newExpenseAmount),
            frequency: newExpenseFreq,
            isFlexible: newExpenseFlexible,
        };

        setExpenses([...expenses, newExpense]);
        toast.success(`Added ${newExpenseName}`);
        setNewExpenseName('');
        setNewExpenseAmount('');
        setNewExpenseFreq('Monthly');
        setNewExpenseFlexible(false);
    };

    const removeExpense = (id: string) => {
        setExpenses(expenses.filter(exp => exp.id !== id));
    };

    return (
        <div className="budget-form-container">
            <section className="card card-income">
                <div className="card-header">
                    <h2>Income</h2>
                    <p className="subtitle">Enter your weekly income sources (x4.33 for monthly)</p>
                </div>
                <div className="input-group-list">
                    {incomes.map((income, index) => (
                        <div key={income.id} className="input-row">
                            <span className="row-label">Source #{index + 1}</span>
                            <div className="input-wrapper">
                                <DollarSign size={16} className="input-icon" />
                                <input
                                    type="number"
                                    value={income.weeklyAmount || ''}
                                    onChange={(e) => updateIncome(income.id, parseFloat(e.target.value) || 0)}
                                    placeholder="Weekly Amount"
                                />
                            </div>
                            <button onClick={() => removeIncome(income.id)} className="btn-icon delete" aria-label="Remove income">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    <button onClick={addIncome} className="btn-secondary full-width">
                        <Plus size={16} /> Add Income Source
                    </button>
                </div>
            </section>

            <section className="card card-savings">
                <div className="card-header">
                    <h2>Savings Goal</h2>
                    <p className="subtitle">Target monthly savings</p>
                </div>
                <div className="input-row">
                    <div className="input-wrapper full-width">
                        <DollarSign size={16} className="input-icon" />
                        <input
                            type="number"
                            value={savings || ''}
                            onChange={(e) => setSavings(parseFloat(e.target.value) || 0)}
                            placeholder="Monthly Savings Target"
                        />
                    </div>
                </div>
            </section>

            <section className="card card-expenses">
                <div className="card-header">
                    <h2>Expenses</h2>
                    <p className="subtitle">Add your fixed and flexible expenses</p>
                </div>

                <form onSubmit={addExpense} className="add-expense-form">
                    <div className="form-grid">
                        <div className="input-wrapper">
                            <input
                                type="text"
                                value={newExpenseName}
                                onChange={(e) => setNewExpenseName(e.target.value)}
                                placeholder="Expense Name (e.g. Rent)"
                                required
                            />
                        </div>

                        <div className="input-wrapper">
                            <DollarSign size={16} className="input-icon" />
                            <input
                                type="number"
                                value={newExpenseAmount}
                                onChange={(e) => setNewExpenseAmount(e.target.value)}
                                placeholder="Amount"
                                required
                            />
                        </div>

                        <div className="select-wrapper">
                            <Calendar size={16} className="input-icon" />
                            <select
                                value={newExpenseFreq}
                                onChange={(e) => setNewExpenseFreq(e.target.value as ExpenseFrequency)}
                            >
                                <option value="Weekly">Weekly</option>
                                <option value="Monthly">Monthly</option>
                                <option value="Annual">Annual</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row-bottom">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={newExpenseFlexible}
                                onChange={(e) => setNewExpenseFlexible(e.target.checked)}
                            />
                            <span className="checkbox-text">
                                Flexible?
                                <span className="tooltip">(Include in Weekly Plan)</span>
                            </span>
                        </label>
                        <button type="submit" className="btn-primary">
                            <Plus size={16} /> Add Expense
                        </button>
                    </div>
                </form>

                <div className="expense-list">
                    {expenses.length === 0 && <p className="empty-state">No expenses added yet.</p>}
                    {expenses.map(expense => (
                        <div key={expense.id} className="expense-item">
                            <div className="expense-info">
                                <span className="expense-name">{expense.name}</span>
                                <span className="expense-meta">
                                    {expense.frequency} • {expense.isFlexible ? 'Flexible' : 'Fixed'}
                                </span>
                            </div>
                            <div className="expense-amount">
                                ₱ {expense.amount.toLocaleString()}
                                <button onClick={() => removeExpense(expense.id)} className="btn-icon delete-sm">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};
