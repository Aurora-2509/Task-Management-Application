import { useEffect, useState } from "react";
import ".//App.css"
import { planner } from ".//planner.js"

export default function App() {
  const [balance, setBalance] = useState(() => {
  try {
    const storedBalance = localStorage.getItem("balance");
    return storedBalance === null ? 0 : JSON.parse(storedBalance);
  } catch {
    return 0;
  }});

  useEffect(() => {
    localStorage.setItem("balance", JSON.stringify(balance));
  }, [balance])

  const [selectedTaskID, setSelectedTaskID] = useState(null);

  //const [taskList, setTask] = useState([
  // { id: 1, title: "Task 1", token: 15, description: "This is description", completed: false, completedAt: null },
  // { id: 2, title: "Task 2", token: 5, description: "This is another description", completed: false, completedAt: null },
  // { id: 3, title: "Task 3", token: 5, description: "This is a long description in case the actual description is super long", completed: false, completedAt: null }
  //]);

  //Store taskList in local storage
  // localStorage.setItem("tasks", JSON.stringify(taskList));

  // const storedTasks = localStorage.getItem("tasks");
  // const restoredTasks = storedTasks === null ? [] : JSON.parse(storedTasks);
  // setTask(restoredTasks);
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

  function setHistory(id, time) {
    setTask(taskList => taskList.map(task => task.id === id ? { ...task, completedAt: time } : task))
  }

  const [formVisibility, setFormVisibility] = useState(false);

  function addGoal(goalData) {
    const tasksToAdd = planner(goalData);
    const newTasks = tasksToAdd.map(taskData => ({
      ...taskData,
      id: crypto.randomUUID(),
      completed: false,
      completedAt: null
    }));

    setTask(taskList => [...taskList, ...newTasks]);
    // This line shows the details right after a task is added
    // setSelectedTaskID(newTask.id);
  }

  function editTask(toEditID, property, newState) {
    setTask(taskList => taskList.map(task => task.id === toEditID ? { ...task, [property]: newState } : task))
  }

  function deleteTask(toDeleteID) {
    setTask(taskList => taskList.filter(task => task.id !== toDeleteID));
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

      <section className="addGoal">
        <button className="addGoalButton"
          type="button"
          onClick={() => setFormVisibility(true)}>
          Add a goal
        </button>

        {formVisibility && (
          <GoalForm onClose={() => setFormVisibility(false)} onSave={addGoal} />
        )}
      </section>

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
      </div>

      <details className="History">
        <summary className="historySummary">History</summary>
        {
          taskList.filter(task => task.completed).map((task) => (
            <History
              key={task.id}
              task={task}
              onSelect={setSelectedTaskID}
            />
          ))
        }
      </details>

      {/* <section className="test">
        <button type="button" onClick={() => editTask(taskList[0].id, "title", "Updated task")}>Edit Task</button>
        <button type="button" onClick={() => deleteTask(taskList[1].id)}>deleteTask</button>
      </section> */}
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
        className="ActionButton claimButton"
        type="button"
        disabled={task.completed}
        onClick={handleComplete}
      >
        {task.completed ? "Claimed" : "Claim"}
      </button>
    </article>
  );
}

//FIXME Error handling needed, error happens to the completedAt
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
        <p>{task.completedAt ? new Date(task.completedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : ""}</p>
      </div>
    </article>
  )
}

function GoalForm({ onClose, onSave }) {
  //Explaination starts here
  const [goal, setGoal] = useState("");
  const [deadline, setDeadline] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const goalData = {
      goal,
      deadline
    };

    console.log(goalData);
    onClose();
    onSave(goalData);

  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="goal">Your goal</label>
      <textarea
        className="form goal-field"
        id="goal"
        value={goal}
        onChange={event => setGoal(event.target.value)}
        required
      />

      <label htmlFor="deadline">Deadline</label>
      <input
        className="form date-field"
        type="date"
        id="deadline"
        value={deadline}
        onChange={event => setDeadline(event.target.value)}
        required />
      <div className="GoalAction">
        <button className="ActionButton goalButtons" type="submit">Save</button>
        <button className="ActionButton goalButtons" type="button"
          onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}

/*localStorage.removeItem("tasks");
localStorage.removeItem("balance");
location.reload(); resetting app */