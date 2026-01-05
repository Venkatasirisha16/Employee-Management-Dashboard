import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { EmployeeProvider, useEmployees } from '../context/EmployeeContext'
import EmployeeForm from '../components/EmployeeForm'
import EmployeeTable from '../components/EmployeeTable'

function DashboardContent() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { getStatistics, searchTerm, setSearchTerm, genderFilter, setGenderFilter, statusFilter, setStatusFilter } = useEmployees()
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  
  const stats = getStatistics()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleAddNew = () => {
    setEditingEmployee(null)
    setShowForm(true)
  }

  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingEmployee(null)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header no-print">
        <div className="header-content">
          <h1>Employee Management Dashboard</h1>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-stats no-print">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Total Employees</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card stat-card-success">
          <div className="stat-icon">✓</div>
          <div className="stat-info">
            <h3>Active</h3>
            <p className="stat-value">{stats.active}</p>
          </div>
        </div>
        <div className="stat-card stat-card-danger">
          <div className="stat-icon">✗</div>
          <div className="stat-info">
            <h3>Inactive</h3>
            <p className="stat-value">{stats.inactive}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-controls no-print">
        <div className="controls-left">
          <button onClick={handleAddNew} className="btn btn-primary">
            ➕ Add New Employee
          </button>
          <button onClick={handlePrint} className="btn btn-secondary">
            🖨️ Print
          </button>
        </div>
        
        <div className="controls-right">
          <input
            type="text"
            placeholder="🔍 Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select 
            value={genderFilter} 
            onChange={(e) => setGenderFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        <EmployeeTable onEdit={handleEdit} />
      </div>

      {showForm && (
        <div className="modal-overlay no-print" onClick={handleCloseForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button onClick={handleCloseForm} className="close-btn">✕</button>
            </div>
            <EmployeeForm 
              employee={editingEmployee} 
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default function Dashboard() {
  return (
    <EmployeeProvider>
      <DashboardContent />
    </EmployeeProvider>
  )
}