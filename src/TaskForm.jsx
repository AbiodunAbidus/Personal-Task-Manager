import React,{useState} from 'react'
import useTask from './useTask';

export default function TaskForm() {
    const [taskTitle, setTaskTitle] = useState('')
    const [error, setError] = useState(null)
    const {tasks: allTasks, addTask: setAllTasks} = useTask();

  return (
    <div className="text-center-container">
      <input
        type="text"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />
      <button onClick={() => {
          if (!taskTitle) {
            setError('Please enter a task title')
            clearError = setTimeout(() => {
              setError(null)
            }, 3000);
            return
          }
          setAllTasks(taskTitle)
          setTaskTitle('')
      }}>Add Task</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        

        <div>
          <h2>All Tasks</h2>
          
            {allTasks.map((task, index) => (
              <div key={index} style={{ margin: '5px 0' }}>
                <input type="checkbox"/> {task}
              </div>
            ))}
          
        </div>
    </div>
  )
}
