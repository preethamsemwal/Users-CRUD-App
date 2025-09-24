import React from 'react'
import UserCard from './UserCard'
import './UserList.css'

function UserList({users, onEdit, onDelete}) {
  if (users.length === 0) return <p className="muted">No users found</p>

  return (
    <div className="user-list">
      {users.map(u => (
        <UserCard key={u.id} user={u} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default UserList
