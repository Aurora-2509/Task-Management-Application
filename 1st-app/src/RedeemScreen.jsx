import { useState } from "react";
import {planner} from ".//planner";
import ".//App.css";

export default function RedeemScreen ({rewardList, onUse}) {

  function setUsedReward(id, time) {
    onUse(id, time);
    }

  const [selectedRewardID, setSelectedRewardID] = useState(null);
  const selectedReward = rewardList.find(reward => reward.id === selectedRewardID);

  return (
    <main>
        {/* <details className="rewardChange">
          <summary>Make changes to your rewards</summary>
        </details> */}

          {/* place holder for the pop-up badge  */}

          <div className="workspace">
            <section className="workspace1">
              <h2>Rewards</h2>
              {rewardList.filter(reward => !reward.completed).map((reward) => (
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
                onComplete={setUsedReward} />
              ) : <p>Select a reward to see its details.</p>}
            </section>
          </div>

          <details className="History">
            <summary className="historySummary">History</summary>
            {rewardList.filter(reward => reward.completed).map((reward) => (
              <RewardHistory reward={reward} onSelect={setSelectedRewardID} />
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

function RewardDetails({ reward, onComplete }) {

  function handleComplete() {
    if (reward.completed) return;
    const clickTime = new Date();
    onComplete(reward.id, clickTime);
  }
  return (
    <article>
      <h2>{reward.title}</h2>
      <p>Token: {reward.token}</p>
      <p>{reward.description}</p>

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
