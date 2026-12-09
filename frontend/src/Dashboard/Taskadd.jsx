import { useState } from "react"
import { useNavigate } from "react-router-dom"
import './taskadd.css'

export default function TaskAdd() {
    const initialState = {
        id: "",
        title: "",
        description: "",
        status: "",
        createAt: ""
    }

    const [newTask, setNewTask] = useState(initialState)
    const [message, setMessage] = useState("")
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    const handleInput = event => {
        const { name, value } = event.target
        setNewTask(values => ({ ...values, [name]: value }))
    }

    const handleTaskAdd = async event => {
        event.preventDefault()

        const response = await fetch('http://localhost:3000/task', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...newTask,
                id: Number(newTask.id)
            })
        })

        const data = await response.json()

        if (data.message === "task added successfully") {
            navigate("/dashboard")
            return
        }

        setMessage(data.message)
    }

    return (
        <form onSubmit={handleTaskAdd} className="taskForm">
            <h2>Add a new task</h2>

            <div className="formField">
                <label htmlFor="id">ID:</label>
                <input type="number" name="id" id="id" value={newTask.id} onChange={handleInput} required />
            </div>

            <div className="formField">
                <label htmlFor="title">Title:</label>
                <input type="text" name="title" id="title" value={newTask.title} onChange={handleInput} required />
            </div>

            <div className="formField">
                <label htmlFor="description">Description:</label>
                <textarea name="description" id="description" value={newTask.description} onChange={handleInput} required />
            </div>

            <fieldset className="statusField">
                <legend>Status:</legend>
                <div className="radioOptions">
                    <label htmlFor="pending">
                        <input type="radio" name="status" id="pending" value="pending" checked={newTask.status === "pending"} onChange={handleInput} />
                        Pending
                    </label>
                    <label htmlFor="completed">
                        <input type="radio" name="status" id="completed" value="completed" checked={newTask.status === "completed"} onChange={handleInput} />
                        Completed
                    </label>
                    <label htmlFor="cancelled">
                        <input type="radio" name="status" id="cancelled" value="cancelled" checked={newTask.status === "cancelled"} onChange={handleInput} />
                        Cancelled
                    </label>
                </div>
            </fieldset>

            <div className="formField">
                <label htmlFor="createAt">Created at:</label>
                <input type="date" name="createAt" id="createAt" value={newTask.createAt} onChange={handleInput} required />
            </div>

            {message && <p className="formMessage">{message}</p>}
            <button className="submit" type="submit">Submit</button>
        </form>
    )
}