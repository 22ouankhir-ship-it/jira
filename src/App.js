import { useState } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {

    const [tasks, setTasks] = useState([]);

    // Ajouter une tâche
    const addTask = (title, description) => {

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            completed: false
        };

        setTasks([...tasks, newTask]);
    };

    // Terminer une tâche
    const toggleTask = (id) => {

        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    // Supprimer une tâche
    const deleteTask = (id) => {

        setTasks(
            tasks.filter((task) => task.id !== id)
        );
    };

    return (
        <div id="home">

            <Header />

            <div className="container">

                <TaskForm addTask={addTask} />

                <TaskList
                    tasks={tasks}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />

            </div>

        </div>
    );
}

export default App;