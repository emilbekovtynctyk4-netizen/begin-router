import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
  return (
    <div>
      <h1>Welcome </h1>
      <nav>
        <ul>
          <li><Link to='/welcome/page1'>Page 1</Link></li>
          <li><Link to='/welcome/page2'>Page 2</Link></li>
        </ul>
      </nav>

    </div>
  )
}

export default Welcome
