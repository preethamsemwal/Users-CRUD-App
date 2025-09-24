import React from 'react'
import './Toast.css'

function Toast({msg, error}) {
  return <div className={`toast ${error ? 'error' : ''}`}>{msg}</div>
}

export default Toast
