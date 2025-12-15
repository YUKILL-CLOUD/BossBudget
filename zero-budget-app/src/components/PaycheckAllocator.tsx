import React, { useState, useEffect } from 'react';
import { CreditCard, PiggyBank, Receipt, Wallet } from 'lucide-react';
import type { Expense } from '../types';

interface PaycheckAllocatorProps {
    expenses: Expense[];
    savingsTarget: number;
}

export const PaycheckAllocator: React.FC<PaycheckAllocatorProps> = ({ expenses, savingsTarget }) => {
    const [actualIncome, setActualIncome] = useState<number>(0);
    const [savingsAllocation, setSavingsAllocation] = useState<number>(0);

    // Calculate Fixed Expenses (Weekly Allocation)
    const fixedExpenses = expenses.filter(e => !e.isFlexible);
    const weeklyFixedTotal = fixedExpenses.reduce((acc, exp) => {
        let monthly = exp.amount;
        if (exp.frequency === 'Weekly') monthly = exp.amount * 4.33;
        if (exp.frequency === 'Annual') monthly = exp.amount / 12;
        return acc + (monthly / 4.33); // Convert back to weekly chunk
    }, 0);

    // Initialize Savings based on target (but user can override)
    useEffect(() => {
        setSavingsAllocation(savingsTarget / 4.33); // Weekly savings target default
    }, [savingsTarget]);

    // Calculations
    const totalDeductions = weeklyFixedTotal + savingsAllocation;
    const safeToSpend = actualIncome - totalDeductions;

    return (
        <div className="card allocator-card">
            <div className="card-header highlight-header-blue">
                <Wallet size={24} />
                <div>
                    <h2>Paycheck Allocator</h2>
                    <p className="subtitle-white">Distribute your variable weekly income</p>
                </div>
            </div>

            <div className="allocator-input-section">
                <label>Enter this week's Actual Income:</label>
                <div className="input-wrapper huge-input">
                    <span className="currency-symbol">₱</span>
                    <input
                        type="number"
                        value={actualIncome || ''}
                        onChange={(e) => setActualIncome(parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                    />
                </div>
            </div>

            <div className="bank-allocation-grid three-col">
                {/* GoTyme Account - Fixed Bills */}
                <div className="bank-card gotyme-card">
                    <div className="bank-header">
                        <CreditCard size={20} />
                        <span>GoTyme Account</span>
                    </div>
                    <div className="bank-purpose">Fixed Bills Only</div>

                    <div className="allocation-list">
                        <div className="allocation-item">
                            <span className="alloc-label"><Receipt size={14} /> Fixed Bills</span>
                            <span className="alloc-value">₱ {weeklyFixedTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                        </div>
                    </div>

                    <div className="transfer-total">
                        <span>Transfer:</span>
                        <span className="total-amount">₱ {weeklyFixedTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    </div>
                </div>

                {/* Savings Account */}
                <div className="bank-card savings-card">
                    <div className="bank-header">
                        <PiggyBank size={20} />
                        <span>Savings Account</span>
                    </div>
                    <div className="bank-purpose">Future You</div>

                    <div className="allocation-list">
                        <div className="allocation-item">
                            <span className="alloc-label">Target (Weekly)</span>
                            <input
                                type="number"
                                className="inline-input"
                                value={savingsAllocation || ''}
                                onChange={(e) => setSavingsAllocation(parseFloat(e.target.value) || 0)}
                            />
                        </div>
                    </div>

                    <div className="transfer-total">
                        <span>Transfer:</span>
                        <span className="total-amount">₱ {savingsAllocation.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                    </div>
                </div>

                {/* BPI Account - Daily Spend */}
                <div className="bank-card bpi-card">
                    <div className="bank-header">
                        <CreditCard size={20} />
                        <span>BPI Account</span>
                    </div>
                    <div className="bank-purpose">Daily Expenses (Gas, Food)</div>

                    <div className="balance-display">
                        <span className="balance-label">Safe to Spend</span>
                        <span className={`balance-amount ${safeToSpend < 0 ? 'negative' : ''}`}>
                            ₱ {safeToSpend.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </span>
                    </div>

                    <div className="status-message">
                        {safeToSpend > 0
                            ? "✅ Ready for the week."
                            : "⚠️ Over budget!"}
                    </div>
                </div>
            </div>
        </div>
    );
};
