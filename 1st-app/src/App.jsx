import { useEffect, useState } from "react";
import ".//App.css";
import TaskScreen from "./Components/TaskScreen";
import RedeemScreen from "./Components/RedeemScreen";

export default function App() {
  const [balance, setBalance] = useState(() => {
    try {
      const storedBalance = localStorage.getItem("balance");
      return storedBalance === null ? 0 : JSON.parse(storedBalance);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem("balance", JSON.stringify(balance));
  }, [balance])

  //Update day and time
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const intervalID = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalID);
  }, []);

  const [screen, setScreen] = useState("tasks");

  function handleClaim (claimedToken) {
    setBalance(balance => balance + claimedToken);
  }

  function handleUse (usedToken) {
    setBalance(balance => balance - usedToken);
  }

  return (
    <main>
      <h1>My productivity app</h1>
      <h3>Today, {now.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })}</h3>

      <p className="balance">Token Balance: {balance}</p>

      <nav>
        <button
          className="taskScreen"
          onClick={() => setScreen("tasks")}>Tasks</button>

        <button
          className="redeemScreen"
          onClick={() => setScreen("redeem")}>Redeem</button>

      </nav>

      {screen === "tasks" && (
        <TaskScreen onClaim={handleClaim}>
        </TaskScreen>
      )}

      {screen === "redeem" && (
        <RedeemScreen onUse={handleUse} balance={balance}>
        </RedeemScreen>
      )}
    </main>
  );
}
//Enforce the balance blockade
localStorage.removeItem("rewards")
localStorage.removeItem("balance")
localStorage.removeItem("tasks")