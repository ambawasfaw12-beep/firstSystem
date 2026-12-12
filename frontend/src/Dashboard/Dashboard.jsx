import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import './dashboard.css'

function Dashboard() {

    const [tasks, setTasks] = useState([])
    const [message, setMessage] = useState("")
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    useEffect(() => {
        const loadTasks = async () => {
            try {
                const response = await fetch('http://localhost:3000/task', {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                })
                const data = await response.json()

                if (!response.ok || !Array.isArray(data.message)) {
                    throw new Error(data.message || "Unable to load tasks")
                }

                setTasks(data.message)
            } catch (error) {
                setMessage(error.message || "Unable to load tasks")
            }
        }

        loadTasks()
    }, [token])

    const handleAddTask = () => {
        navigate('/addtask')
    }

    const handleEdit = taskId => {
        navigate(`/addtask/${taskId}`)
    }

    const handleDelete = async taskId => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return
        }

        try {
            const response = await fetch(`http://localhost:3000/task?id=${encodeURIComponent(taskId)}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            const data = await response.json()

            if (!response.ok || data.message !== "task deleted successfully") {
                throw new Error(data.message || "Unable to delete task")
            }

            setTasks(currentTasks => currentTasks.filter(task => task.id !== taskId))
            setMessage("")
        } catch (error) {
            setMessage(error.message || "Unable to delete task")
        }
    }
    return (
        <div className="dashboardContainer">

            <div className="sidebar">
                <button className="addBtn" onClick={handleAddTask}>Add New task +</button>
            </div>

            <div className="dataContainer">
                <h1>Dashboard</h1>
                {message && <p className="dashboardMessage">{message}</p>}

                {tasks.length === 0 ? <p>Add task first </p> : tasks.map(task => {
                    //b/c inside map react expect Something to be returned
                    return <div className="data" key={task.id}>
                        <p>{task.title}</p>
                        <div>
                            <button className="eidtBtn" onClick={() => handleEdit(task.id)}>Edit</button>
                            <button className="deleteBtn" onClick={() => handleDelete(task.id)}>Delete</button>
                        </div>
                    </div>
                })}
            </div>
        </div>
    )

}

export default Dashboard