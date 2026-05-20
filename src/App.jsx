import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Home from './pages/home'
import Login from './pages/login' 
import Users from './pages/users'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
