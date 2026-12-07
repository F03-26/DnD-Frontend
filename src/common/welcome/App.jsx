import './App.css'
import SignIn from './sign-in'

function App() {

  return (
    <>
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
