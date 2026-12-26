import { useEffect, useState } from "react";
import ".//App.css";
import TaskScreen from "./TaskScreen";
import RedeemScreen from "./RedeemScreen";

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

  //when the app is opened take the local storage taskslist, if the task list is 
  //empty then set empty, otherwise take the list, try catch makes this happen
  const [taskList, setTask] = useState(() => {
    try {
      const storedTasks = localStorage.getItem("tasks");
      return storedTasks === null ? [] : JSON.parse(storedTasks);
    } catch {
      return [];
    }
  });
  //useeffect runs this code after everytime the task list changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskList));
  }, [taskList]);

  const [rewardList, setReward] = useState(() => {
    try {
      const storedRewards = localStorage.getItem("rewards");
      return storedRewards === null ? [] : JSON.parse(storedRewards);
    } catch {
      return [];
    }
  })

  useEffect(() => {
    localStorage.setItem("rewards", JSON.stringify(rewardList));
  }, [rewardList]);

  //Update day and time
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const intervalID = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalID);
  }, []);

  const [screen, setScreen] = useState("tasks");

  function handleClaim (taskID, completeTime) {
    const tokenEarned = taskList.find(task => task.id === taskID)?.token;
    setBalance(balance => balance + tokenEarned);
    setTask(taskList => taskList.map(task => task.id === taskID ? {...task, completed: true, completedAt: completeTime} : task));
  }

  function addTasks (newTasks) {
    setTask(taskList => [...taskList, ...newTasks]);
  }

  function handleUse (rewardID, useTime) {
    const tokenUsed = rewardList.find(reward => reward.id === rewardID)?.token;
    setBalance(balance => balance - tokenUsed);
    setReward(rewardList => rewardList.map(reward => reward.id === rewardID ? {...reward, completed: true, completedAt: useTime} : reward));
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
        <TaskScreen taskList={taskList} onClaim={handleClaim} onAddTask={addTasks}>
        </TaskScreen>
      )}

      {screen === "redeem" && (
        <RedeemScreen rewardList={rewardList} onUse={handleUse}>
        </RedeemScreen>
      )}
    </main>
  );
}