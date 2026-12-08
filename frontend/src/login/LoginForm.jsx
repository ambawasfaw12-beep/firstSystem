import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Login.css'
import Signup from '../signup/Signup.jsx'

function LoginForm() {

    const [loginInput, setLoginInput] = useState({
        email: "",
        password: ""
    })

    const handleInput = event => {
        const name = event.target.name
        const value = event.target.value
        // this code will create object b/c it surounded by {} and if i was [] it will create array
        //and sepred the value in this case like this email:"", password:"" and change the value of this part[name]:value and then when it find math it will repcetit
        setLoginInput(values => ({ ...values, [name]: value }))
    }

    return (
        <div className='LoginFormContainer'>

            <div className='textBox'>
                <h2>Welcome Back</h2>
                <p>Enter credentials</p>
            </div>
            <form className='loginContainer'>
                <div className='box'>
                    <label htmlFor="Email">Email:</label>
                    <input type="email" name="email" id="Email" placeholder='example@gamil.com' value={loginInput.email} onChange={handleInput} />
                </div>

                <div className='box'>
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" id="password" value={loginInput.password} onChange={handleInput} />
                </div>

                <button type='submit'>Log in</button>
                <p>Don't have an account? <Link to='/register' >Sign up</Link></p>
            </form>
        </div>
    )
}

export default LoginForm