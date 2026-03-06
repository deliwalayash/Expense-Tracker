import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchExpenses } from '../redux/expenseSlice';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import { PieChart, ListFilter, PlusCircle } from 'lucide-react';

const DashboardPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { items, loading } = useSelector((state) => state.expenses);
    const [filter, setFilter] = useState('All');
    const [showAddForm, setShowAddForm] = useState(false);

    useEffect(() => {
        if (user?.uid) {
            dispatch(fetchExpenses(user.uid));
        }
    }, [dispatch, user]);

    const categories = useMemo(() => {
        const list = items.map(t => t.category);
        return ['All', ...new Set(list)];
    }, [items]);

    const filteredItems = useMemo(() => {
        if (filter === 'All') return items;
        return items.filter(exp => exp.category === filter);
    }, [items, filter]);

    const totalExpense = items.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const filteredTotal = filteredItems.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    return (
        <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your expenses effectively</p>
                </div>

                <div className="mt-4 md:mt-0">
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="flex items-center px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg shadow-sm font-medium transition-colors"
                    >
                        <PlusCircle className="w-5 h-5 mr-2" />
                        {showAddForm ? 'Close Form' : 'Add Expense'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center">
                    <div className="p-3 bg-primary-500/10 rounded-xl mr-4">
                        <PieChart className="w-8 h-8 text-primary-500" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Expenses</p>
                        <p className="text-3xl font-bold text-slate-900 dark:text-white">${totalExpense.toFixed(2)}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {showAddForm && (
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <ExpenseForm onClose={() => setShowAddForm(false)} />
                        </div>
                    </div>
                )}

                <div className={showAddForm ? "lg:col-span-2" : "col-span-1 md:col-span-3 lg:col-span-3"}>
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 sm:mb-0">Recent Expenses</h2>
                            <div className="flex items-center space-x-2">
                                <ListFilter className="w-5 h-5 text-slate-400" />
                                <select
                                    className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-sm px-3 py-2 text-slate-700 dark:text-slate-300 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {filter !== 'All' && (
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                Showing {filteredItems.length} items in "{filter}" • Total: ${filteredTotal.toFixed(2)}
                            </p>
                        )}

                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                            </div>
                        ) : (
                            <ExpenseList expenses={filteredItems} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
