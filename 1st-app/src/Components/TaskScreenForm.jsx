import { useState } from "react";

export default function GoalForm({ onClose, onSave }) {
    const [goal, setGoal] = useState("");
    const [deadline, setDeadline] = useState("");
    const [motivation, setMotivation] = useState("");
    const [accountability, setAcc] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const goalData = {
            goal,
            deadline,
            motivation,
            accountability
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

            <fieldset>
                <legend>Type of Motivation</legend>

                <label>
                    <input type="radio"
                    value="routine"
                    checked={motivation === "routine"}
                    name="motivation"
                    onChange={event => setMotivation(event.target.value)}/>Routine
                </label>

                <label>
                    <input type="radio"
                    value="enjoyable"
                    checked={motivation === "enjoyable"}
                    name="enjoyable"
                    onChange={event => setMotivation(event.target.value)}/>Enjoyable
                </label>
            </fieldset>

            <fieldset>
                <legend>Is this a solo or shared goal?</legend>

                <label>
                    <input type="radio"
                    value="solo"
                    checked={accountability === "solo"}
                    name="accountability"
                    onChange={event => setAcc(event.target.value)}/>Solo
                </label>

                <label>
                    <input type="radio"
                    value="shared"
                    checked={accountability === "shared"}
                    name="accountability"
                    onChange={event => setAcc(event.target.value)}/>Shared
                </label>
            </fieldset>

            <div className="GoalAction">
                <button className="ActionButton goalButtons" type="submit">Save</button>
                <button className="ActionButton goalButtons" type="button"
                    onClick={onClose}>Cancel</button>
            </div>

            {/* place holder for the AI assisted parts */}
        </form>
    )
}