import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {jwtDecode} from 'jwt-decode'
import '../css/Profile.css'

export default function Profile() {
  const [user, setUser] = useState({ name: '', email: '' })
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    try {
      const decode = jwtDecode(token)
      setUser({ name: decode.name, email: decode.email })
    } catch (error) {
      console.log(error)
      navigate('/login')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="profile-container">
        <h1 className="heading">Profile</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <td>{user.name}</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>{user.email}</td>
          </tr>
        </thead>
      </table>
      <button onClick={handleLogout}>LOGOUT</button>
    </div>
  )
}
