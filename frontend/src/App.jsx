import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginForm from './login/LoginForm.jsx'
import Signup from './signup/Signup.jsx'
import Dashboard from './Dashboard/Dashboard.jsx'
import TaskAdd from './Dashboard/taskadd.jsx'
import './App.css'

function App() {

    return (
        <BrowserRouter>
            <div className="container">
                <Routes>
                    <Route path='/' element={<LoginForm />} />
                    <Route path='/register' element={<Signup />} />
                    <Route path='/dashboard' element={<Dashboard />}/>
                    <Route path='/addtask' element={<TaskAdd/>}/>
                    <Route path='/addtask/:id' element={<TaskAdd/>}/>
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
