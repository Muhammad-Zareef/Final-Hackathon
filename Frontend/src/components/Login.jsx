import React from 'react'

const Login = () => {
  return (
    <div className='flex flex-col'>
        <div className="flex items-start justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Authenticate your community profile
            </h2>
          </div>

        <label htmlFor="user">Select demo user</label>
        <select name="" id="user">
            <option value="">Ayesha Khan</option>
        </select>

        <label htmlFor="role">Role selection</label>
        <select name="" id="role">
            <option value="">Need Help</option>
            <option value="">Can Help</option>
            <option value="">Both</option>
        </select>

        
        
    </div>
  )
}

export default Login
