import { useState } from "react";
import ".//App.css"

export default function App() {
  const [balance, setBalance] = useState(0);

  const [selectedTask, setSelectedTask] = useState(null);

  function earnTokens(token) {
    setBalance(Balance => Balance + token);
  }

  return (
    <main>
      <h1>My productivity app</h1>
      <h2>Today, December 20 2026</h2>

      <p>Token Balance: {balance}</p>

      <div>
      <section className = "Tasks">
        <h3>Tasks</h3>

        <Task 
        title="First task" 
        description = "First task's description"
        token={15} 
        onClaim = {earnTokens}
        onSelect = {setSelectedTask}
        />

        <Task 
        title="Second task" 
        description = "Seecond task's description"
        token={10} 
        onClaim = {earnTokens} 
        onSelect = {setSelectedTask}/>

        <Task 
        title="Third task" 
        description = "First task's description"
        token={5} 
        onClaim = {earnTokens} 
        onSelect = {setSelectedTask}/>
      </section>

      <section className = "taskDetails">
        <h3>Task Details</h3>
        {selectedTask ? (
          <TaskDetails 
          title={selectedTask.title} 
          description = {selectedTask.description}
          token={selectedTask.token}
          />
        ) : (
          <p>Select a task to see its details.</p>
        )}
      </section>
      </div>
    </main>
  );
}

function Task({ title, description, token, onClaim, onSelect }) {
  const [claimed, setClaimed] = useState(false);

  function handleClaim() {
    if (claimed) return;
    setClaimed(true);
    onClaim(token);
  }

  function handleDetails() {
    onSelect({ title, description, token });
  }

  return (
    <article className = "task-row">
      <button 
      className="task-title"
      type="button"
      onClick={handleDetails}>{title}</button>

      <div className="task-actions">
      <span>Token: {token}</span>

      <button
      type="button"
      disabled = {claimed}
      onClick = {handleClaim}
      >
        {claimed ? "Claimed" : "Claim"}
      </button>
      </div>
    </article>
  );
}

//FIXME how to make task details shown upon clicking on a task
function TaskDetails({ title, description, token}) {
  return (
    <article>
      <h4>{title}</h4>
      <p>Token: {token}</p>
      <p>{description}</p>
    </article>
  );
}