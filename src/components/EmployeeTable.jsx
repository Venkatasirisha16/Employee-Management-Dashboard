import { useState } from 'react'
import { useEmployees } from '../context/EmployeeContext'

export default function EmployeeTable({ onEdit }) {
  const { filteredEmployees, deleteEmployee, toggleEmployeeStatus } = useEmployees()
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleDelete = (id) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = (id) => {
    deleteEmployee(id)
    setDeleteConfirm(null)
  }

  const cancelDelete = () => {
    setDeleteConfirm(null)
  }

  const calculateAge = (dob) => {
    const birthDate = new Date(dob)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  if (filteredEmployees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No Employees Found</h3>
        <p>Start by adding a new employee or adjust your filters.</p>
      </div>
    )
  }

  return (
    <>
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Profile</th>
              <th>Full Name</th>
              <th>Gender</th>
              <th>Date of Birth</th>
              <th>Age</th>
              <th>State</th>
              <th>Status</th>
              <th className="no-print">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee, index) => (
              <tr key={employee.id}>
                <td>{index + 1}</td>
                <td>
                  <div className="profile-image-cell">
                    {employee.profileImage ? (
                      <img 
                        src={employee.profileImage} 
                        alt={employee.fullName}
                        className="table-profile-image"
                      />
                    ) : (
                      <div className="default-avatar">
                        {employee.fullName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </td>
                <td className="employee-name">{employee.fullName}</td>
                <td>{employee.gender}</td>
                <td>{formatDate(employee.dob)}</td>
                <td>{calculateAge(employee.dob)} years</td>
                <td>{employee.state}</td>
                <td>
                  <label className="toggle-switch no-print">
                    <input
                      type="checkbox"
                      checked={employee.isActive}
                      onChange={() => toggleEmployeeStatus(employee.id)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                  <span className={`status-badge ${employee.isActive ? 'status-active' : 'status-inactive'}`}>
                    {employee.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="no-print">
                  <div className="action-buttons">
                    <button
                      onClick={() => onEdit(employee)}
                      className="btn-icon btn-edit"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="btn-icon btn-delete"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteConfirm && (
        <div className="modal-overlay no-print" onClick={cancelDelete}>
          <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Delete</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete this employee? This action cannot be undone.</p>
            </div>
            <div className="modal-actions">
              <button onClick={cancelDelete} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={() => confirmDelete(deleteConfirm)} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}