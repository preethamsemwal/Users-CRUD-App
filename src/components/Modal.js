import React from 'react'
import './Modal.css'

function Modal({title, children, onClose}) {
  return (
    <button
      type="button"
      className="modal"
      onClick={e => e.target.className === 'modal' && onClose()}
    >
      <div className="modal-content">
        <h3>{title}</h3>
        {children}
      </div>
    </button>
  )
}

export default Modal
