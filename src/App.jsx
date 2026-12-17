
import "./App.css";
import { useState, useEffect } from "react";
import SummaryCard from"./components/SummaryCard";


function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("other");
  const [editingId, setEditingId] = useState(null);
  const [filter,setFilter] = useState("all")
  const [searchTerm, setSearchTerm]=useState("");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(e) {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid name and amount.");
      return;
    }

    if (editingId !== null) {
      const updatedTransactions = transactions.map((transaction) =>
        transaction.id === editingId
          ? {
              ...transaction,
              name: name.trim(),
              amount: Number(amount),
              type: type,
              category: category,
            }
          : transaction
      );

      setTransactions(updatedTransactions);
      setEditingId(null);
    } else {
      const newTransaction = {
        id: Date.now(),
        name: name.trim(),
        amount: Number(amount),
        type: type,
        category: category,
        date: new Date().toLocaleDateString(),
      };

      setTransactions([...transactions, newTransaction]);
    }
    setName("");
    setAmount("");
    setType("income");
    setCategory("other");
  }
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const balance = totalIncome - totalExpenses;
  const categoryTotals=transactions
  .filter((transaction)=> transaction.type==="expense")
  .reduce((totals,transaction)=>{
    totals[transaction.category]=
    (totals[transaction.category]|| 0)+
    transaction.amount;
    return totals;

  },{});

  function deleteTransaction(id) {
    const updatedTransactions = transactions.filter(
      (transaction) => transaction.id !== id
    );

    setTransactions(updatedTransactions);
    if (editingId === id) {
      cancelEdit();
    }
  }

  function editTransaction(transaction) {
    setEditingId(transaction.id);
    setName(transaction.name);
    setAmount(String(transaction.amount));
    setType(transaction.type);
    setCategory(transaction.category || "other");
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setAmount("");
    setType("income");
    setCategory("other");
  }
const filteredTransactions=
transactions.filter((transactions)=>{
  const matchesFilter=
  filter==="all"|| transactions.type===filter;

  const matchesSearch=transactions.name
  .toLowerCase()
  .includes(searchTerm.toLowerCase());


  return matchesFilter && matchesSearch
});
  return (
    <div className="container">
      <h2>My Expense Tracker</h2>
      <p>Manage your money wisely</p>

      <section className="balance">
        <h2>Total Balance</h2>
        <h1>Ksh {balance.toLocaleString()}</h1>
      </section>

      <section className="summary">
        <div>
          <h3>Total Income</h3>
          <p>Ksh {totalIncome.toLocaleString()}</p>
        </div>

        <div>
          <h3>Total Expenses</h3>
          <p>Ksh {totalExpenses.toLocaleString()}</p>
        </div>

<div className="category-summary">
  <h2>expenses by category</h2>
  {Object.entries(categoryTotals).map(([category,
    amount
  ])=>(
    <div key={category}>
      <span>{category}</span>
      <span>Ksh{amount.toLocaleString()}</span>
      </div>
  ))}
</div>

      </section>

      <section className="transactions">
        <h2>
          {editingId !== null ? "Edit Transaction" : "Add Transaction"}
        </h2>

        <form onSubmit={addTransaction}>
          <input
            type="text"
            placeholder="Transaction name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Amount (Ksh)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            step="any"
            required
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}>
            <option value="other">Other</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="bills">Bills</option>
            <option value="entertainment">Entertainment</option>
          </select>
          <button type="submit">
            {editingId !== null ? "Update Transaction" : "Add Transaction"}
          </button>
          {editingId !== null && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="transactions">
        <h2>Recent Transactions</h2>

<div className="filters">
  <button onClick={()=> setFilter("all")}>
    All transactions
  </button>

  <button onClick={()=> setFilter("income")}>
    Income only
  </button>
<button onClick={()=>setFilter("expense")}>
  Expense only
</button>

</div>

<input
type="text"
placeholder="search transactions.."
value= {searchTerm}
onChange={(e)=>setSearchTerm(e.target.value)}
/>
        {transactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          filteredTransactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <h3>{transaction.name}</h3>

              <p>{transaction.date}</p>

              <p><span className="type">{transaction.type}</span>{" - "} {transaction.category}</p>
              <p className={transaction.type}> Ksh {transaction.amount.toLocaleString()} </p>

              <button
                type="button"
                onClick={() => deleteTransaction(transaction.id)}>
                Delete
              </button>
              <button
                type="button"
                onClick={() => editTransaction(transaction)}
              >
                Edit
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
export default App;
