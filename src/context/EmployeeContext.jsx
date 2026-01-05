import { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuid } from 'uuid'

const EmployeeContext = createContext()

// Mock initial data
const initialEmployees = [
  {
    id: uuid(),
    fullName: 'John Doe',
    gender: 'Male',
    dob: '1990-05-15',
    state: 'California',
    profileImage: '',
    isActive: true
  },
  {
    id: uuid(),
    fullName: 'Jane Smith',
    gender: 'Female',
    dob: '1988-08-22',
    state: 'Texas',
    profileImage: '',
    isActive: true
  },
  {
    id: uuid(),
    fullName: 'Mike Johnson',
    gender: 'Male',
    dob: '1995-03-10',
    state: 'New York',
    profileImage: '',
    isActive: false
  }
]

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees')
    return saved ? JSON.parse(saved) : initialEmployees
  })
  
  const [searchTerm, setSearchTerm] = useState('')
  const [genderFilter, setGenderFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Persist to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

  const addEmployee = (emp) => {
    const newEmployee = { ...emp, id: uuid() }
    setEmployees([...employees, newEmployee])
  }

  const updateEmployee = (id, updatedEmp) => {
    setEmployees(employees.map(e => e.id === id ? { ...updatedEmp, id } : e))
  }

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(e => e.id !== id))
  }

  const toggleEmployeeStatus = (id) => {
    setEmployees(employees.map(e => 
      e.id === id ? { ...e, isActive: !e.isActive } : e
    ))
  }

  const getFilteredEmployees = () => {
    return employees.filter(emp => {
      const matchesSearch = emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesGender = genderFilter === 'All' || emp.gender === genderFilter
      const matchesStatus = statusFilter === 'All' || 
        (statusFilter === 'Active' && emp.isActive) ||
        (statusFilter === 'Inactive' && !emp.isActive)
      
      return matchesSearch && matchesGender && matchesStatus
    })
  }

  const getStatistics = () => {
    const total = employees.length
    const active = employees.filter(e => e.isActive).length
    const inactive = total - active
    return { total, active, inactive }
  }

  return (
    <EmployeeContext.Provider value={{ 
      employees,
      filteredEmployees: getFilteredEmployees(),
      addEmployee, 
      updateEmployee,
      deleteEmployee,
      toggleEmployeeStatus,
      searchTerm,
      setSearchTerm,
      genderFilter,
      setGenderFilter,
      statusFilter,
      setStatusFilter,
      getStatistics
    }}>
      {children}
    </EmployeeContext.Provider>
  )
}

export const useEmployees = () => useContext(EmployeeContext)