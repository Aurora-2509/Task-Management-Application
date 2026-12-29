import { useState } from "react";

export default function GoalForm({ onClose, onSave }) {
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