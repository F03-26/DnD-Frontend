import { useAuth } from '../../auth/AuthContext'
import './App.css'
import Navbar from '../navbar/Navbar'
import SignIn from './sign-in'

function App() {

  return (
    <>
      <Navbar />
      <div className='signin-container'>
        <SignIn />
      </div>
      <br></br>
      <div className='welcome-foot'>
        <span>¿No tienes cuenta?</span>
        <a href='/sign-up' className='sign-up-link'>Crea una cuenta</a>
      </div>
      
    </>
  )
}

export default App
