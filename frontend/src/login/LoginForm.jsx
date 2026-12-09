import { data, Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function LoginForm() {
    const initialState = {
        email: "",
        password: ""
    }

    const [loginInput, setLoginInput] = useState(initialState)
    const [responseData, setResponseData] = useState({})
    const navigate = useNavigate()


    const handleInput = event => {
        const name = event.target.name
        const value = event.target.value
        // this code will create object b/c it surounded by {} and if i was [] it will create array
        //and sepred the value in this case like this email:"", password:"" and change the value of this part[name]:value and then when it find math it will repcetit
        setLoginInput(values => ({ ...values, [name]: value }))
    }

    const handleSubmit = async event => {
        event.preventDefault()
        // sicne try is fget done when success so i need to resset the input only when seccess success simple mean Execution stayed inside try

        try {
            const response = await axios.post("http://localhost:3000/login", loginInput)

            setResponseData(values => values = response.data)
            if (response.data.message === "loged In") {
                localStorage.setItem(
                    "token",
                    response.data.token
                )

                navigate("/dashboard")
            }
            setLoginInput(initialState)
        }
        // this cathc(err) is excited when the try is unsuccess like the awit return 500 when the sever is ofline and there is problem with theserver Failure means: Execution jumped to catch
        catch (err) {
            console.log(err)
        }


    }

    return (
        <div className='LoginFormContainer'>

            <div className='textBox'>
                <h2>Welcome Back</h2>
                <p>Enter credentials</p>
            </div>
            <form className='loginContainer' onSubmit={handleSubmit}>
                <div className='box'>
                    <label htmlFor="Email">Email:</label>
                    <input type="email" name="email" id="Email" placeholder='example@gamil.com' value={loginInput.email} onChange={handleInput} />
                </div>

                <div className='box'>
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" id="password" value={loginInput.password} onChange={handleInput} />
                </div>

                <button type='submit' className='login'>Log in</button>
                <p>Don't have an account? <Link to='/register' >Sign up</Link></p>
                <p>{!responseData || responseData.message}</p>
            </form>
        </div>
    )
}

export default LoginForm