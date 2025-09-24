import React from 'react'
import './UserCard.css'

function UserCard({user, onEdit, onDelete}) {
  return (
    <div className="user-card">
      <h4>
        {user.firstName} {user.lastName}
      </h4>
      <p>
        <b>Email:</b> {user.email}
      </p>
      <p>
        <b>Dept:</b> {user.department}
      </p>
      <div className="card-actions">
        <button type="button" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => onDelete(user.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default UserCard
