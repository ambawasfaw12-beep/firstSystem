import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Signin.css'
import LoginForm from '../login/LoginForm.jsx';

export default function SignUp() {

  const [signInInput, setsignInInput] = useState({
    id: "",
    username: "",
    email: "",
    password: "",
    role: ""
  })

  const handleInput = event => {
    const name = event.target.name
    const value = event.target.value
    // this code will create object b/c it surounded by {} and if i was [] it will create array
    //and sepred the value in this case like this email:"", password:"" and change the value of this part[name]:value and then when it find math it will repcetit
    setsignInInput(values => ({ ...values, [name]: value }))
  }

  return (
    <div className='signinFromContainer'>
      <h2>Create an Account</h2>
      <form className='signContainer'>

        <div className='box'>
          <label htmlFor="id">ID:</label>
          <input type="number" name="id" id="id" min={1} value={signInInput.id} onChange={handleInput}/>
        </div>

        <div className='box'>
          <label htmlFor="id">User Name:</label>
          <input type="text" name="username" id="username" value={signInInput.username} onChange={handleInput}/>
        </div>

        <div className='box'>
          <label htmlFor="id">Email:</label>
          <input type="email" name="email" id="email" value={signInInput.email} onChange={handleInput}/>
        </div>

        <div className='box'>
          <label htmlFor="id">Password:</label>
          <input type="password" name="password" id="password" value={signInInput.password} onChange={handleInput}/>
        </div>

        <div className='box'>
          <label htmlFor="id">Role:</label>
          <input type="text" name="role" id="role" value={signInInput.role} onChange={handleInput}/>
        </div>

        <button type='submit'>Sign Up</button>

      </form>
      <p className='links'>
        Already have an account? <Link to='/' >Log In</Link>
      </p>
    </div>
  );
}
