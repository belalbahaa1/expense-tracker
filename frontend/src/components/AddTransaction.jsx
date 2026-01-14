import { useState } from "react";
import { PlusCircle } from "lucide-react";

export default function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || amount === 0) return;

    const newTransaction = {
      text,
      amount: +amount, // Convert string to number
    };

    addTransaction(newTransaction);
    setText("");
    setAmount(0);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
      <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">
        Add Transaction
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-500 text-xs font-bold uppercase tracking-wide mb-2">
            Description
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Salary, Groceries"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400 transition-all font-medium"
          />
        </div>
        <div>
          <label className="block text-gray-500 text-xs font-bold uppercase tracking-wide mb-2">
            Amount{" "}
            <span className="text-gray-400 font-normal normal-case ml-1">
              (negative = expense)
            </span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400 transition-all font-medium"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
        >
          <PlusCircle size={24} /> Add Transaction
        </button>
      </form>
    </div>
  );
}
