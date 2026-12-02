import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask, deleteTask }) {

    return (
        <div id="tasks">

            <h2>Liste des tâches</h2>

            {tasks.length === 0 ? (
                <p>Aucune tâche disponible</p>
            ) : (
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                    />
                ))
            )}

        </div>
    );
}

export default TaskList;