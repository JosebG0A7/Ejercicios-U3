import { useEffect, useState } from "react";

function App() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const getTasks = async () => {

    const response = await fetch("http://localhost:3000/getTasks");

    const data = await response.json();

    setTasks(data);

  };

  useEffect(() => {

    getTasks();

  }, []);

  const addTask = async () => {

    await fetch("http://localhost:3000/addTask", {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify({

        title,
        description,
        date

      })

    });

    setTitle("");
    setDescription("");
    setDate("");

    getTasks();

  };

  const deleteTask = async (id) => {

    await fetch(`http://localhost:3000/deleteTask/${id}`, {

      method: "DELETE"

    });

    getTasks();

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>
        To Do List
      </h1>

      <input
        type="text"
        placeholder="Titulo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Descripcion"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addTask}>
        Agregar tarea
      </button>

      <hr />

      {

        tasks.map((task) => (

          <div key={task._id}>

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>{task.date}</p>

            <button onClick={() => deleteTask(task._id)}>
              Eliminar
            </button>

            <hr />

          </div>

        ))

      }

    </div>

  );

}

export default App;