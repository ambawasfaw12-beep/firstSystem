import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginForm from './login/LoginForm.jsx'
import Signup from './signup/Signup.jsx'
import Dashboard from './Dashboard/Dashboard.jsx'
import './App.css'

function App() {

    return (
        <BrowserRouter>
            <div className="container">
                <Routes>
                    <Route path='/' element={<LoginForm />} />
                    <Route path='/register' element={<Signup />} />
                    <Route path='/dashboard' element={<Dashboard />}/>
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
