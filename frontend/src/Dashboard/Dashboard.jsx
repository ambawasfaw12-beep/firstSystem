import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import './dashboard.css'

function Dashboard() {

    const [tasks, setTasks] = useState([])
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    const hadleConnection = async () => {
        const response = await fetch('http://localhost:3000/task', {

            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        const datas = await response.json()
        setTasks(t => t = datas.message)
    }

    useEffect(() => {
        hadleConnection()
    }, [])

    const handleAddTask = () => {
    navigate('/addtask')
}

    return (
        <div className="dashboardContainer">

            <div className="sidebar">
                <button className="addBtn" onClick={handleAddTask}>Add New task +</button>
            </div>

            <div className="dataContainer">
                <h1>Dashboard</h1>

                {tasks.length === 0 ? <p>Add task first </p> : tasks.map(task => {
                    //b/c inside map react expect Something to be returned
                    return <div className="data" key={task.id}>
                        <p>{task.title}</p>
                        <div>
                            <button className="eidtBtn">Edit</button>
                            <button className="deleteBtn">Delete</button>
                        </div>
                    </div>
                })}
            </div>
        </div>
    )

}

export default Dashboard