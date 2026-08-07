import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function Balance() {

  const [amount, setAmount] = useState("");

  const { setBalance, balance } = useContext(FinanceContext);


  function addBalance() {
    setBalance(Number(amount));
    setAmount("");
  }


  return (
    <div>

      <h1>Set Your Balance</h1>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
      />

      <button onClick={addBalance}>
        Save Balance
      </button>


      <h2>
        Available Balance: ₹{balance}
      </h2>

    </div>
  );
}

export default Balance;