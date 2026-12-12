import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import './taskadd.css'

export default function TaskAdd() {
    const { id: taskId } = useParams()
    const initialState = {
        id: "",
        title: "",
        description: "",
        status: "",
        createAt: ""
    }

    const [newTask, setNewTask] = useState(initialState)
    const [message, setMessage] = useState("")
    const [isLoading, setIsLoading] = useState(Boolean(taskId))
    const [isSaving, setIsSaving] = useState(false)
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    useEffect(() => {
        if (!taskId) {
            return
        }

        const loadTask = async () => {
            try {
                const response = await fetch(`http://localhost:3000/task/${encodeURIComponent(taskId)}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                const data = await response.json()
                const task = Array.isArray(data.message) ? data.message[0] : null

                if (!response.ok || !task) {
                    throw new Error(typeof data.message === "string" ? data.message : "Unable to load task")
                }

                setNewTask({
                    id: String(task.id),
                    title: task.title,
                    description: task.description,
                    status: task.status,
                    createAt: String(task.createAt).slice(0, 10)
                })
            } catch (error) {
                setMessage(error.message || "Unable to load task")
            } finally {
                setIsLoading(false)
            }
        }

        loadTask()
    }, [taskId, token])

    const handleInput = event => {
        const { name, value } = event.target
        setNewTask(values => ({ ...values, [name]: value }))
    }

    const handleTaskAdd = async event => {
        event.preventDefault()
        setIsSaving(true)

        try {
            const response = await fetch(
                taskId ? `http://localhost:3000/task?id=${encodeURIComponent(taskId)}` : 'http://localhost:3000/task',
                {
                    method: taskId ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...newTask,
                        id: Number(newTask.id)
                    })
                }
            )
            const data = await response.json()
            const successMessage = taskId ? "update successfully" : "task added successfully"

            if (!response.ok || data.message !== successMessage) {
                throw new Error(data.message || "Unable to save task")
            }

            navigate("/dashboard")
        } catch (error) {
            setMessage(error.message || "Unable to save task")
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <form onSubmit={handleTaskAdd} className="taskForm">
            <h2>{taskId ? "Edit task" : "Add a new task"}</h2>

            <div className="formField">
                <label htmlFor="id">ID:</label>
                <input type="number" name="id" id="id" value={newTask.id} onChange={handleInput} required disabled={isLoading} />
            </div>

            <div className="formField">
                <label htmlFor="title">Title:</label>
                <input type="text" name="title" id="title" value={newTask.title} onChange={handleInput} required disabled={isLoading} />
            </div>

            <div className="formField">
                <label htmlFor="description">Description:</label>
                <textarea name="description" id="description" value={newTask.description} onChange={handleInput} required disabled={isLoading} />
            </div>

            <fieldset className="statusField">
                <legend>Status:</legend>
                <div className="radioOptions">
                    <label htmlFor="pending">
                        <input type="radio" name="status" id="pending" value="pending" checked={newTask.status === "pending"} onChange={handleInput} disabled={isLoading} />
                        Pending
                    </label>
                    <label htmlFor="completed">
                        <input type="radio" name="status" id="completed" value="completed" checked={newTask.status === "completed"} onChange={handleInput} disabled={isLoading} />
                        Completed
                    </label>
                    <label htmlFor="cancelled">
                        <input type="radio" name="status" id="cancelled" value="cancelled" checked={newTask.status === "cancelled"} onChange={handleInput} disabled={isLoading} />
                        Cancelled
                    </label>
                </div>
            </fieldset>

            <div className="formField">
                <label htmlFor="createAt">Created at:</label>
                <input type="date" name="createAt" id="createAt" value={newTask.createAt} onChange={handleInput} required disabled={isLoading} />
            </div>

            {message && <p className="formMessage">{message}</p>}
            <button className="submit" type="submit" disabled={isLoading || isSaving}>{isSaving ? "Saving..." : taskId ? "Save changes" : "Submit"}</button>
        </form>
    )
}