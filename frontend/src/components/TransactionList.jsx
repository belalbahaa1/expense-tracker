import { Trash2 } from "lucide-react";

export default function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
        <h3 className="text-xl font-bold text-gray-800">Transaction History</h3>
        <span className="text-xs font-semibold bg-gray-100 px-3 py-1 rounded-full text-gray-500">
          {transactions.length} items
        </span>
      </div>

      <div className="overflow-y-auto pr-2 custom-scrollbar flex-1 space-y-3">
        {transactions.length === 0 ? (
          <p className="text-center text-gray-400 py-10">
            No transactions yet.
          </p>
        ) : (
          transactions.map((transaction) => (
            <li
              key={transaction._id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-10 rounded-full ${
                    transaction.amount < 0 ? "bg-rose-500" : "bg-emerald-500"
                  }`}
                />
                <span className="font-medium text-gray-700">
                  {transaction.text}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`font-bold text-lg ${
                    transaction.amount < 0
                      ? "text-rose-500"
                      : "text-emerald-500"
                  }`}
                >
                  {transaction.amount < 0 ? "-" : "+"}$
                  {Math.abs(transaction.amount)}
                </span>
                <button
                  onClick={() => deleteTransaction(transaction._id)}
                  className="text-gray-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </li>
          ))
        )}
      </div>
    </div>
  );
}
