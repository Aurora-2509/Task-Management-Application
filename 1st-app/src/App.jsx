import { useEffect, useState } from "react";
import ".//App.css"

export default function App() {
  const [balance, setBalance] = useState(0);

  const [selectedTaskID, setSelectedTaskID] = useState(null);

  const [taskList, setTask] = useState([{ id: 1, title: "Task 1", token: 15, description: "This is description", completed: false, completedAt: null },
  { id: 2, title: "Task 2", token: 5, description: "This is another description", completed: false, completedAt: null },
  { id: 3, title: "Task 3", token: 5, description: "This is a long description in case the actual description is super long", completed: false, completedAt: null }
  ]);

  const selectedTask = taskList.find(task => task.id === selectedTaskID);

  //Update day and time
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const intervalID = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalID);
  }, []);

  //Handle token balance
  function earnTokens(token) {
    setBalance(Balance => Balance + token);
  }

  function setComplete(id) {
    setTask(taskList => taskList.map(task => task.id === id ? { ...task, completed: true } : task))
  }

  function setHistory( id, time ) {
    setTask(taskList => taskList.map(task => task.id === id ? { ...task, completedAt: time } : task))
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

      <div className="workspace">
        <section className="Tasks">
          <h2>Tasks</h2>
          {taskList.filter(task => !task.completed).map((task) => (
            <Task
              key={task.id}
              task={task}
              onSelect={setSelectedTaskID}
            />
          ))
          }
        </section>

        <section className="taskDetails">
          <h2>Task Details</h2>
          {selectedTask ? (
            <TaskDetails
              task={selectedTask}
              onComplete={setComplete}
              onClaim={earnTokens}
              onHistory={setHistory}
            />
          ) : (
            <p>Select a task to see its details.</p>
          )}
        </section>

        <section className="History">
          <h2>History</h2>
          {
            taskList.filter(task => task.completed).map((task) => (
              <History
                key={task.id}
                task={task}
                onSelect={setSelectedTaskID}
              />
            ))
          }
        </section>
      </div>
    </main>
  );
}

function Task({ task, onSelect }) {

  function handleSelect() {
    onSelect(task.id)
  }

  return (
    <article className="task-row">
      <button
        className="task-title"
        type="button"
        onClick={handleSelect}>{task.title}
        </button>
        <span className="task-token">Token: {task.token}</span>
    </article>
  )
}

function TaskDetails({ task, onComplete, onClaim, onHistory }) {

  function handleComplete() {
    if (task.completed) return;
    onComplete(task.id)
    onClaim(task.token)

    const clickTime = new Date();
    onHistory(task.id, clickTime)
  }
  return (
    <article>
      <h2>{task.title}</h2>
      <p>Token: {task.token}</p>
      <p>{task.description}</p>

      <button
        className="claimButton"
        type="button"
        disabled={task.completed}
        onClick={handleComplete}
      >
        {task.completed ? "Claimed" : "Claim"}
      </button>
    </article>
  );
}

function History({ task, onSelect }) {
  function handleSelect() {
    onSelect(task.id)
  }
  return (
    <article className="taskHistory">
      <button className="task-title"
        type="button"
        onClick={handleSelect}>{task.title}</button>
      <div className="historyInfo">
        <p>Token: {task.token}</p>
        <p>{task.completedAt.toLocaleTimeString("en-US", {hour: "numeric", minute: "2-digit"})}</p>
      </div>
    </article>
  )
}
