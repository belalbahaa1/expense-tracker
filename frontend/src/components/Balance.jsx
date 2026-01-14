import { DollarSign } from "lucide-react";

export default function Balance({ transactions }) {
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col justify-center">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">
            Total Balance
          </h2>
          <h1 className="text-4xl font-black text-gray-800">${total}</h1>
        </div>
        <div className="bg-green-100 p-3 rounded-full">
          <DollarSign className="text-green-600 w-8 h-8" />
        </div>
      </div>
    </div>
  );
}
