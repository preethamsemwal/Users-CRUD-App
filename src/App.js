import React, {useEffect, useState} from 'react'
import axios from 'axios'
import Header from './components/Header'
import UserList from './components/UserList'
import Pagination from './components/Pagination'
import Modal from './components/Modal'
import Toast from './components/Toast'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({
    first: '',
    last: '',
    email: '',
    dept: '',
  })
  const [showFilter, setShowFilter] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  })
  const [editUser, setEditUser] = useState(null)
  const [toast, setToast] = useState(null)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const showToast = (msg, error = false) => {
    setToast({msg, error})
    setTimeout(() => setToast(null), 2500)
  }

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        const mapped = res.data.map(u => ({
          id: u.id,
          firstName: u.name.split(' ')[0] || '',
          lastName: u.name.split(' ')[1] || '',
          email: u.email,
          department: u.company?.name || 'General',
        }))
        setUsers(mapped)
      })
      .catch(() => showToast('Failed to load users', true))
  }, [])

  const handleDelete = id => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUsers(prev => prev.filter(u => u.id !== id))
        showToast('User deleted')
      })
      .catch(() => showToast('Delete failed', true))
  }

  const handleSave = e => {
    e.preventDefault()
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.department
    ) {
      showToast('All fields are required', true)
      return
    }

    if (editUser) {
      axios
        .put(
          `https://jsonplaceholder.typicode.com/users/${editUser.id}`,
          formData,
        )
        .then(() => {
          setUsers(prev =>
            prev.map(u => (u.id === editUser.id ? {...formData, id: u.id} : u)),
          )
          showToast('User updated')
          setShowForm(false)
        })
        .catch(() => showToast('Update failed', true))
    } else {
      axios
        .post('https://jsonplaceholder.typicode.com/users', formData)
        .then(res => {
          setUsers(prev => [
            ...prev,
            {...formData, id: res.data.id || prev.length + 1},
          ])
          showToast('User added')
          setShowForm(false)
        })
        .catch(() => showToast('Add failed', true))
    }
  }

  // Filter + Search
  const filteredUsers = users
    .filter(u =>
      [u.firstName, u.lastName, u.email, u.department].some(f =>
        f.toLowerCase().includes(search.toLowerCase()),
      ),
    )
    .filter(
      u =>
        (filters.first
          ? u.firstName.toLowerCase().includes(filters.first.toLowerCase())
          : true) &&
        (filters.last
          ? u.lastName.toLowerCase().includes(filters.last.toLowerCase())
          : true) &&
        (filters.email
          ? u.email.toLowerCase().includes(filters.email.toLowerCase())
          : true) &&
        (filters.dept
          ? u.department.toLowerCase().includes(filters.dept.toLowerCase())
          : true),
    )

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / pageSize)
  const pageItems = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={setSearch}
        setShowForm={setShowForm}
        setEditUser={setEditUser}
        setFormData={setFormData}
        setShowFilter={setShowFilter}
      />

      <main className="container">
        <UserList
          users={pageItems}
          onEdit={u => {
            setEditUser(u)
            setFormData(u)
            setShowForm(true)
          }}
          onDelete={handleDelete}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
        />
      </main>

      {/* Filter Modal */}
      {showFilter && (
        <Modal title="Filters" onClose={() => setShowFilter(false)}>
          <input
            placeholder="First"
            value={filters.first}
            onChange={e => setFilters({...filters, first: e.target.value})}
          />
          <input
            placeholder="Last"
            value={filters.last}
            onChange={e => setFilters({...filters, last: e.target.value})}
          />
          <input
            placeholder="Email"
            value={filters.email}
            onChange={e => setFilters({...filters, email: e.target.value})}
          />
          <input
            placeholder="Dept"
            value={filters.dept}
            onChange={e => setFilters({...filters, dept: e.target.value})}
          />
          <div className="modal-actions">
            <button
              type="button"
              onClick={() => {
                setFilters({first: '', last: '', email: '', dept: ''})
                setShowFilter(false)
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => setShowFilter(false)}
            >
              Apply
            </button>
          </div>
        </Modal>
      )}

      {/* Form Modal */}
      {showForm && (
        <Modal
          title={editUser ? 'Edit User' : 'Add User'}
          onClose={() => setShowForm(false)}
        >
          <form onSubmit={handleSave}>
            <input
              placeholder="First Name"
              value={formData.firstName}
              onChange={e =>
                setFormData({...formData, firstName: e.target.value})
              }
              required
            />
            <input
              placeholder="Last Name"
              value={formData.lastName}
              onChange={e =>
                setFormData({...formData, lastName: e.target.value})
              }
              required
            />
            <input
              placeholder="Email"
              type="email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              required
            />
            <input
              placeholder="Department"
              value={formData.department}
              onChange={e =>
                setFormData({...formData, department: e.target.value})
              }
              required
            />
            <div className="modal-actions">
              <button type="button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="primary">
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} error={toast.error} />}
    </div>
  )
}

export default App
