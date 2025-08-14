import { useState } from "react";

function App() {
  const [initialTasks, setInitialTasks] = useState([
    {
      id: 1,
      title: "Fold laundry",
      completed: false,
    },
    {
      id: 2,
      title: "Cook dinner",
      completed: true,
    },
    {
      id: 3,
      title: "Do homework",
      completed: false,
    },
  ]);

  const changeComplete = (id) => {
    // initialTasks[id].completed = false;

    const newTasks = initialTasks.map((task) => {
      if (task.id === id) {
        return {
          id: task.id,
          title: task.title,
          completed: !task.completed,
        };
      } else return task;
    });

    setInitialTasks(newTasks);
  };
  const deleteTask = (id) => {
    const newTasks = initialTasks.filter((task) => task.id !== id);

    setInitialTasks(newTasks);
  };

  return (
    <div>
      <h1>My Todo App</h1>
      <ul>
        {initialTasks.map((task) => (
          <li key={task.id}>
            <span className={task.completed && "strikethrough"}>
              {task.title}
            </span>
            <button onClick={() => changeComplete(task.id)}>Complete</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
