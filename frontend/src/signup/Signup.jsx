import { Link } from 'react-router-dom';
import './Signin.css'
import LoginForm from '../login/LoginForm.jsx';

export default function SignUp() {
  return (
    <div className='signinFromContainer'>
      <h2>Create an Account</h2>
      <form className='signContainer'>

        <div className='box'>
          <label htmlFor="id">ID:</label>
          <input type="number" name="id" id="id" />
        </div>

        <div className='box'>
          <label htmlFor="id">User Name:</label>
          <input type="text" name="username" id="username" />
        </div>

        <div className='box'>
          <label htmlFor="id">Email:</label>
          <input type="email" name="email" id="email" />
        </div>

        <div className='box'>
          <label htmlFor="id">Password:</label>
          <input type="password" name="password" id="password" />
        </div>

        <div className='box'>
          <label htmlFor="id">Role:</label>
          <input type="text" name="role" id="role" />
        </div>

        <button type='submit'>Sign Up</button>

      </form>
      <p>
        Already have an account?<Link to='/' >Log In</Link>
      </p>
    </div>
  );
}
