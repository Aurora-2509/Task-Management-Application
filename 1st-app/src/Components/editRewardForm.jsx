import { useState } from "react";

export default function EditRewardForm({ onSave, onClose, reward }) {
    const [rewardName, setRewardName] = useState(reward.title);
    const [category, setCategory] = useState(reward.category);
    const [sastifaction, setSastifaction] = useState(reward.sastifaction);
    const [flag, setFlag] = useState(reward.flag);
    const [socialApproval, setSocialApproval] = useState(reward.socialApproval);
    {/*FIXME: enforce permission to edit */}
    function handleSubmit(event) {
        event.preventDefault();

        if (!rewardName.trim()) {
            alert("Please enter valid name.");
            return;
        }

        const updatedReward = {
            rewardName: rewardName.trim(),
            category,
            sastifaction,
            flag,
            socialApproval
        };

        console.log(updatedReward);
        onClose();
        onSave(updatedReward)
    }
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="rewardName">Reward Name</label>
            <textarea
                id="reward"
                value={rewardName}
                onChange={event => setRewardName(event.target.value)}
                required></textarea>

            <label> Category
                <select value={category}
                    onChange={event => setCategory(event.target.value)}>
                    <option value="Rest/Treat">Treats/Rest</option>
                    <option value="Leisure/Screen Privileges">Leisure/Screen Privileges</option>
                    <option value="Social/Shared Plans">Social/Shared Plans</option>
                    <option value="Milestones/Prosocial">Milestones/Prosocial</option>
                    <option value="Competence/Mastery">Competence/Mastery</option>
                </select>
            </label>

            {category === "Leisure/Screen Privileges" && (<label>Flag
                <select value={flag}
                    onChange={event => setFlag(event.target.value)}
                    required>
                    <option value="" disabled>Choose a category</option>
                    <option value="" disabled>Choose a flag</option>
                    <option value="Feed Scrolling/ Social Media">Feed Scrolling/ Social Media</option>
                    <option value="Gaming">Gaming</option>
                    <option value="Streaming">Streaming</option>
                    <option value="Near Bed-time">Near Bed-time</option>
                </select>
            </label>)}

            <fieldset>
                <legend>How good you feel about this reward?</legend>

                <label>
                    <input
                        type="radio"
                        value="Low"
                        name="sastifaction"
                        checked={sastifaction === "Low"}
                        onChange={event => setSastifaction(event.target.value)} />Low
                </label>
                <label>
                    <input
                        type="radio"
                        value="Medium"
                        name="sastifaction"
                        checked={sastifaction === "Medium"}
                        onChange={event => setSastifaction(event.target.value)} />Medium
                </label>
                <label>
                    <input
                        type="radio"
                        value="High"
                        name="sastifaction"
                        checked={sastifaction === "High"}
                        onChange={event => setSastifaction(event.target.value)} />High
                </label>
            </fieldset>

            <fieldset>
                <legend>Will the reward involve social/natural tie-in?</legend>
                <label>
                    <input
                        type="radio"
                        value="N/A"
                        name="socialApproval"
                        checked={socialApproval === "N/A"}
                        onChange={event => setSocialApproval(event.target.value)}
                    /> N/A
                </label>

                <label>
                    <input
                        type="radio"
                        value="yes"
                        name="socialApproval"
                        checked={socialApproval === "yes"}
                        onChange={event => setSocialApproval(event.target.value)}
                    /> Yes
                </label>

                <label>
                    <input
                        type="radio"
                        value="no"
                        name="socialApproval"
                        checked={socialApproval === "no"}
                        onChange={event => setSocialApproval(event.target.value)}
                    /> No
                </label>
            </fieldset>

            <div className="GoalAction">
                <button className="ActionButton addButtons" type="submit">Save</button>
                <button className="ActionButton addButtons" type="button"
                    onClick={onClose}>Cancel</button>
            </div>
        </form>
    )
}