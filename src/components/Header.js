import React from 'react'
import './Header.css'

function Header({
  search,
  setSearch,
  setShowForm,
  setEditUser,
  setFormData,
  setShowFilter,
}) {
  return (
    <header className="header">
      <h2>Users CRUD App</h2>
      <div className="controls">
        <input
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button
          type="button"
          onClick={() => {
            setEditUser(null)
            setFormData({
              firstName: '',
              lastName: '',
              email: '',
              department: '',
            })
            setShowForm(true)
          }}
        >
          Add User
        </button>
        <button type="button" onClick={() => setShowFilter(true)}>
          Filter
        </button>
      </div>
    </header>
  )
}

export default Header
