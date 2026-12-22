import {useEffect, useState} from 'react'
import axios from 'axios'
import './App.css'

const App = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get('/api/Employee')
      .then(response => {
        const data = response.data
        setEmployees(Array.isArray(data) ? data : data?.$values ?? data?.employees ?? data?.Employees ?? [])
      })
      .catch(() => setError('Could not load employee data. Make sure the .NET API is running, then refresh.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="directory-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">E</div>
        <span className="eyebrow">PEOPLE &amp; CULTURE</span>
        <h1>Employee directory</h1>
        <p className="page-description">A clear view of the people who make our team.</p>
      </header>

      <section className="directory-panel" aria-labelledby="team-heading">
        <div className="panel-heading">
          <div>
            <h2 id="team-heading">Our team</h2>
            <p>Employee details and departments</p>
          </div>
          <span className="employee-count">
            <span className="count-dot" aria-hidden="true" />
            {loading ? 'Loading…' : `${employees.length} ${employees.length === 1 ? 'employee' : 'employees'}`}
          </span>
        </div>

        {loading ? (
          <div className="message-state" role="status">Loading employee records…</div>
        ) : error ? (
          <div className="message-state error-state" role="alert">{error}</div>
        ) : employees.length === 0 ? (
          <div className="message-state">No employee records were found.</div>
        ) : (
          <div className="table-scroll">
            <table className="employee-table">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">Department</th>
                  <th scope="col">Employee ID</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee, index) => {
                  const id = employee.id ?? employee.Id ?? employee.employeeId ?? employee.EmployeeId ?? index
                  const name = employee.name ?? employee.Name ?? 'Unnamed employee'
                  const department = employee.department ?? employee.Department ?? 'Unassigned'
                  const initials = name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()

                  return (
                    <tr key={id}>
                      <td data-label="Employee">
                        <div className="employee-cell">
                          <span className="avatar" aria-hidden="true">{initials}</span>
                          <span className="employee-name">{name}</span>
                        </div>
                      </td>
                      <td data-label="Department"><span className="department-pill">{department}</span></td>
                      <td data-label="Employee ID" className="employee-id">{id}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer className="page-footer">Employee information · Internal directory</footer>
    </main>
  )
}


export default App
