import { useState, useEffect} from "react"
import './taskadd.css'

export default function TaskAdd() {
    const initialState = {
        id:"",
        title:"",
        description:"",
        status:"",
        createAt:"",
        userID:""
    }

    const [newTask, setNewTask] = useState(initialState)

    const token = localStorage.getItem("token")

    const handleTaskAdd = async () => {
        const response = await fetch('http://localhost:3000/task', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            
        })
     })
}

    return (
        <>
            <form onSubmit={handleTaskAdd} className="taskForm">
                <div>
                    <label htmlFor="id">ID:</label>
                    <input type="text" name="id" id="id" />
                </div>

                <div>
                    <label htmlFor="title">Title:</label>
                    <input type="text" name="title" id="title" />
                </div>

                <div>
                    <label htmlFor="description">Description:</label>
                    <input type="text" name="description" id="description" />
                </div>

                <div>
                    <label htmlFor="status">Status:</label>
                    <input type="text" name="status" id="status" />
                </div>

                <div>
                    <label htmlFor="createAt">CreateAt:</label>
                    <input type="date" name="createAt" id="createAt" />
                </div>

                <button className="submit" type="submit">Submit</button>
            </form>
        </>
    )
}