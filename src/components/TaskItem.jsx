function TaskItem({ task, toggleTask, deleteTask }) {

    return (
        <div className="task-item">

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
                Statut :
                {task.completed ? " Terminée" : " En cours"}
            </p>

            <button onClick={() => toggleTask(task.id)}>
                {task.completed ? "En cours" : "Terminer"}
            </button>

            <button onClick={() => deleteTask(task.id)}>
                Supprimer
            </button>

        </div>
    );
}

export default TaskItem;