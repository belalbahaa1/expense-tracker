import { useState, useEffect } from "react";
import axios from "axios";
import Balance from "./components/Balance";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";

function App() {
  const [transactions, setTransactions] = useState([]);

  // Base URL for backend
  // Base URL for backend
  const API_URL = "http://localhost:5000/api/transactions";
  // const API_URL = "https://expense-tracker-xi-beryl.vercel.app/api/transactions";

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(API_URL);
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (transaction) => {
    try {
      const response = await axios.post(API_URL, transaction);
      setTransactions([response.data, ...transactions]);
    } catch (error) {
      console.error("Error adding transaction:", error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTransactions(transactions.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting transaction:", error);
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            Expense<span className="text-blue-600">Tracker</span>.
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Manage your finances strictly.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start h-[calc(100vh-200px)] min-h-[600px]">
          {/* Left Column */}
          <div className="grid grid-rows-[auto_1fr] gap-8 h-full">
            <Balance transactions={transactions} />
            <AddTransaction addTransaction={addTransaction} />
          </div>

          {/* Right Column - Spans 2 columns on large screens */}
          <div className="md:col-span-1 lg:col-span-2 h-full">
            <TransactionList
              transactions={transactions}
              deleteTransaction={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
