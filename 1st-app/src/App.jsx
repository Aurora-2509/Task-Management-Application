import { useState } from "react";
import ".//App.css"

export default function App() {
  const [balance, setBalance] = useState(0);

  const [selectedTask, setSelectedTask] = useState(null);

  const [claimedTask, setClaimedTask] = useState(null);

  function earnTokens(token) {
    setBalance(Balance => Balance + token);
  }

  return (
    <main>
      <h1>My productivity app</h1>
      <h3>Today, December 20 2026</h3>

      <p>Token Balance: {balance}</p>

      <div className="workspace">
        <section className="Tasks">
          <h2>Tasks</h2>

          <Task
            title="First task"
            description="First task's description"
            token={15}
            onClaim={earnTokens}
            onSelect={setSelectedTask}
            onHistory={setClaimedTask}
          />

          <Task
            title="Second task"
            description="Seecond task's description"
            token={10}
            onClaim={earnTokens}
            onSelect={setSelectedTask} 
            onHistory={setClaimedTask}
            />

          <Task
            title="Third task"
            description="First task's description"
            token={5}
            onClaim={earnTokens}
            onSelect={setSelectedTask} 
            onHistory={setClaimedTask}
          
            />
        </section>

        <section className="taskDetails">
          <h2>Task Details</h2>
          {selectedTask ? (
            <TaskDetails
              title={selectedTask.title}
              description={selectedTask.description}
              token={selectedTask.token}
            />
          ) : (
            <p>Select a task to see its details.</p>
          )}
        </section>

        <section className="history">
          <h2>History</h2>
          {
            claimedTask ? (
              <History
              title={claimedTask.title}
              token={claimedTask.token}
              time={claimedTask.time}
              />
            ) : (
              <p>Nothing happened yet.</p>
            )
          }
        </section>
      </div>
    </main>
  );
}

function Task({ title, description, token, onClaim, onSelect, onHistory }) {
  const [claimed, setClaimed] = useState(false);

  function handleClaim() {
    //Handle the claim button
    if (claimed) return;
    setClaimed(true);
    onClaim(token);

    //Handle the history
    const clickTime = new Date();
    onHistory({title, token, time: clickTime})
  }

  function handleDetails() {
    onSelect({ title, description, token });
  }

  return (
    <article className="task-row">
      <button
        className="task-title"
        type="button"
        onClick={handleDetails}>{title}</button>

      <div className="task-actions">
        <span>Token: {token}</span>

        <button
          className="claimButton"
          type="button"
          disabled={claimed}
          onClick={handleClaim}
        >
          {claimed ? "Claimed" : "Claim"}
        </button>
      </div>
    </article>
  );
}

//FIXME how to make task details shown upon clicking on a task
function TaskDetails({ title, description, token }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>Token: {token}</p>
      <p>{description}</p>
    </article>
  );
}

function History({title, token, time}) {
  return (
    <article className="taskHistory">
      <h3>{title}</h3>
      <div>
        <p>Token: {token}</p>
        <p>Finished: {time.toLocaleString()}</p>
      </div>
    </article>
  )
}