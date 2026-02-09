import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/auth/login'
import User from './components/pages/user'
import Admin from './components/pages/admin'
import Signup from './components/auth/signup'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/user" element={<User />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
      
  )
}

export default App
