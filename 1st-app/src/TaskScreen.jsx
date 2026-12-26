import { useState } from "react";
import { planner } from ".//planner";
import ".//App.css";

export default function TaskScreen({ taskList, onClaim, onAddTask }) {
    const [selectedTaskID, setSelectedTaskID] = useState(null);
    const selectedTask = taskList.find(task => task.id === selectedTaskID);

    //Handle token balance

    function setComplete(id, time) {
        onClaim(id, time)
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

        onAddTask(newTasks);
        // setTask(taskList => [...taskList, ...newTasks]);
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
                <section className="workspace1">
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

                <section className="workspace2">
                    <h2>Task Details</h2>
                    {selectedTask ? (
                        <TaskDetails
                            task={selectedTask}
                            onComplete={setComplete}
                            // onClaim={earnTokens}
                            // onHistory={setHistory}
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
        </main>
        //       {/* <section className="test">
        //     <button type="button" onClick={() => editTask(taskList[0].id, "title", "Updated task")}>Edit Task</button>
        //     <button type="button" onClick={() => deleteTask(taskList[1].id)}>deleteTask</button>
        //   </section> */}
    )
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

function TaskDetails({ task, onComplete }) {

    function handleComplete() {
        if (task.completed) return;
        const clickTime = new Date();
        onComplete(task.id, clickTime);
        // onClaim(task.token)
        // onHistory(task.id, clickTime)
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