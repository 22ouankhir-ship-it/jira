import { useState } from "react";

function TaskForm({ addTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === "" || description.trim() === "") {
            alert("Remplir tous les champs !");
            return;
        }

        addTask(title, description);

        setTitle("");
        setDescription("");
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>Ajouter une tâche</h2>

            <input
                type="text"
                placeholder="Titre de la tâche"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Description de la tâche"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">
                Ajouter
            </button>

        </form>
    );
}

export default TaskForm;