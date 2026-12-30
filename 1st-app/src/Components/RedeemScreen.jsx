import { useState, useEffect } from "react";
import { RewardRule } from "..//rewardRule";
import "..//App.css";
import AddRewardForm from "./AddRewardForm.jsx"
import EditRewardForm from "./editRewardForm.jsx";

export default function RedeemScreen({ onUse, balance }) {

  const [addFormVisible, setaddFormVisible] = useState(false);
  const [toEditID, setEditID] = useState(null);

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

  const [selectedRewardID, setSelectedRewardID] = useState(null);
  const selectedReward = rewardList.find(reward => reward.id === selectedRewardID);

  function setUsedReward(id, time) {
    const usedToken = rewardList.find(reward => reward.id === id).token;
    onUse(usedToken);
    setReward(rewardList => rewardList.map(reward => reward.id === id ? { ...reward, completed: true, completedAt: time } : reward))
  }

  function addReward(rewardData) {
    const rewardToAdd = RewardRule(rewardData);
    const newReward = {
      ...rewardToAdd,
      title: "test",
      token: 5,
      id: crypto.randomUUID(),
      completed: false,
      completedAt: null
    }//Temporary, change later
    setReward(rewardList => [...rewardList, newReward]); //temporarily treat new reward as on object
  }

  const edittingReward = rewardList.find(reward => reward.id === toEditID);
  function updateReward(updatedFields) {
    setReward(rewardList => rewardList.map(reward => reward.id === toEditID ? { ...reward, ...updatedFields } : reward));
    setEditID(null);
  }



  return (
    <main>
      {/* <details className="rewardChange">
          <summary>Make changes to your rewards</summary>
        </details> */}

      <section className="editReward">
        {edittingReward && (
          <EditRewardForm reward={edittingReward} onSave={updateReward} onClose={() => setEditID(null)}/>
        )}
      </section>

      <section className="addReward">
        <button className="addReward"
          type="button"
          onClick={() => setaddFormVisible(true)}>
          Add a reward
        </button>

        {addFormVisible && (
          <AddRewardForm onSave={addReward} onClose={() => setaddFormVisible(false)} />
        )}
      </section>

      {/* place holder for the pop-up badge  */}
      <div className="workspace">
        <section className="workspace1">
          <h2>Rewards</h2>
          {rewardList.filter(reward => !reward.completed).map(reward => (
            <Reward
              key={reward.id}
              reward={reward}
              onSelect={setSelectedRewardID}
            />
          ))
          }
        </section>

        <section className="workspace2">
          <h2>Details</h2>
          {selectedReward ? (
            <RewardDetails
              reward={selectedReward}
              onComplete={setUsedReward}
              onEdit={setEditID}
              balance={balance} />
          ) : <p>Select a reward to see its details.</p>}
        </section>
      </div>

      <details className="History">
        <summary className="historySummary">History</summary>
        {rewardList.filter(reward => reward.completed).map((reward) => (
          <RewardHistory key={reward.id} reward={reward} onSelect={setSelectedRewardID} />
        ))}
      </details>
    </main>
  )
}
function Reward({ reward, onSelect }) {
  function handleSelect() {
    onSelect(reward.id)
  }

  return (
    <article className="reward-row">
      <button
        className="reward-title"
        type="button"
        onClick={handleSelect}>{reward.title}
      </button>
      <span className="task-token">Token: {reward.token}</span>
    </article>
  )
}

function RewardDetails({ reward, onComplete, onEdit, balance }) {

  function handleComplete() {
    if (reward.completed) return;
    if (reward.token > balance) {
      alert (
        'Not enough token.'
      )//temporary
      return;
    }
    const clickTime = new Date();
    onComplete(reward.id, clickTime);
  }
  return (
    <article>
      <h2>{reward.title}</h2>
      <p>Token: {reward.token}</p>
      {/* <p>{reward.sastifaction}</p> */}

      <button
        className="ActionButton 
      editButton"
        type="button"
        onClick={() => onEdit(reward.id)}>
        Edit</button>
      <button
        className="ActionButton claimButton"
        type="button"
        disabled={reward.completed}
        onClick={handleComplete}
      >
        {reward.completed ? "Used" : "Use"}
      </button>
    </article>
  );
}

function RewardHistory({ reward, onSelect }) {
  function handleSelect() {
    onSelect(reward.id)
  }
  return (
    <article className="rewardHistory">
      <button className="reward-title"
        type="button"
        onClick={handleSelect}>{reward.title}</button>
      <div className="historyInfo">
        <p>Token: {reward.token}</p>
        <p>{reward.completedAt ? new Date(reward.completedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : ""}</p>
      </div>
    </article>
  )
}