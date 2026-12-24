export function planner(goalData) {
    const subTasks = [];
    subTasks.push({ title: "1st subtask",
        token: 10,
        description: "goal: " + [goalData.goal]
    })
    subTasks.push({ title: "2nd subtask",
        token: 15,
        description: "goal: " + [goalData.goal]
    })
// A mock planner should divide a goal into multiple tasks and should return the task as an array

    return subTasks;
}