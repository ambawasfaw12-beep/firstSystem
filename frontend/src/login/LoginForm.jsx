import { Link } from 'react-router-dom'
import './Login.css'
import Signup from '../signup/Signup.jsx'

function LoginForm() {
    console.log("Login Rendered")

    return (
        <div className='LoginFormContainer'>

            <div className='textBox'>
                <h2>Welcome Back</h2>
                <p>Enter credentials</p>
            </div>
            <form className='loginContainer'>
                <div className='box'>
                    <label htmlFor="Email">Email:</label>
                    <input type="email" name="email" id="Email" placeholder='example@gamil.com' />
                </div>

                <div className='box'>
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" id="password" />
                </div>

                <button type='submit'>Log in</button>
                <p>Don't have an account? <Link to='/register' >Sign up</Link></p>
            </form>
        </div>
    )
}

export default LoginForm