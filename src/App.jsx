import React from 'react'
import Button from '@mui/material/Button'

export default function App(){
  return (
    <div className="app-root min-h-screen flex items-center justify-center bg-gray-50">
      <div className="card p-8 rounded-lg shadow-md bg-white text-center">
        <h1 className="title text-2xl font-semibold mb-4">Welcome</h1>
        <p className="subtitle text-gray-600 mb-6">Basic app scaffold with MUI + Tailwind</p>
        <Button variant="contained" color="primary">Primary Action</Button>
      </div>
    </div>
  )
}
