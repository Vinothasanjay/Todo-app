import { useState, useEffect } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Fetch tasks
  useEffect(() => {
    axios.get("http://localhost:7000/gettasks")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  // Add task
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    axios.post("http://localhost:7000/addtask", { task })
      .then(res => {
        setTasks([res.data, ...tasks]);
        setTask('');
      });
  };

  // Toggle status
  const toggleStatus = (id) => {
    axios.put(`http://localhost:7000/updatetask/${id}`)
      .then(res => {
        setTasks(tasks.map(t => t._id === id ? res.data : t));
      });
  };

  // Delete task
  const deleteTask = (id) => {
    axios.delete(`http://localhost:7000/deletetask/${id}`)
      .then(() => setTasks(tasks.filter(t => t._id !== id)));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple To-Do App</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input 
          type="text" 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
          placeholder="Enter task" 
        />
        <button type="submit" style={{ marginLeft: "10px" }}>Add</button>
      </form>
     <div style={{ display: "flex", justifyContent: "center" }}>
    <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "60%", textAlign: "center"}} >
  <thead>
    <tr>
      <th>Task</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks.map(t => (
      <tr key={t._id}>
        <td>{t.task}</td>
        <td style={{ color: t.status ? "green" : "black" }}>
          {t.status ? "Completed" : "Pending"}
        </td>
        <td>
          <button onClick={() => toggleStatus(t._id)} style={{ marginRight: "10px" }} className="btn btn-success"> 
            Update Status
          </button>
        </td>
         <td>
          <button onClick={() => deleteTask(t._id)} className="btn btn-danger">Delete</button>
          </td>
         
        
      </tr>
    ))}
  </tbody>
</table>
</div>

      
    </div>
  );
}

export default App;
