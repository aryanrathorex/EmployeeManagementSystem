import { useEffect, useState } from "react";

function EmployeeList({ setSelectedEmployee, refresh }) {

    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/employees")
            .then(response => response.json())
            .then(data => setEmployees(data));
    }, [refresh]);

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);
    };

    const handleDelete = async (id) => {
        const response = await fetch(`http://localhost:8080/employees/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            setEmployees(
                employees.filter(employee => employee.id !== id)
            );

            alert("Employee deleted successfully");
        } else {
            alert("Failed to delete employee");
        }
    };

    return (
        <div>
            <h2>Employee List</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>
                            <td>
                                <button onClick={() => handleEdit(employee)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(employee.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;