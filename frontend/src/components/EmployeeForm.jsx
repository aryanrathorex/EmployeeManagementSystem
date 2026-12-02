import { useEffect, useState } from "react";

function EmployeeForm({ selectedEmployee, setSelectedEmployee, setRefresh, refresh }) {

    const [employee, setEmployee] = useState({ name: "", email: "", department: "", salary: "" });

    useEffect(() => {
        if (selectedEmployee) {
            setEmployee(selectedEmployee);
        }
    }, [selectedEmployee]);

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!employee.name || !employee.email || !employee.department || !employee.salary) {
            alert("Please fill all fields");
            return;
        }

        if (selectedEmployee) {
            await fetch(`http://localhost:8080/employees/${selectedEmployee.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

            alert("Employee updated successfully");
            setRefresh(!refresh);
            setSelectedEmployee(null);
        } else {
            await fetch("http://localhost:8080/employees", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

            alert("Employee added successfully");
            setRefresh(!refresh);
        }

        setEmployee({ name: "", email: "", department: "", salary: "" });
    };

    return (
        <div>
            <h2>{selectedEmployee ? "Edit Employee" : "Add Employee"}</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" value={employee.name} onChange={handleChange} />
                <input type="email" name="email" placeholder="Email" value={employee.email} onChange={handleChange} />
                <input type="text" name="department" placeholder="Department" value={employee.department} onChange={handleChange} />
                <input type="number" name="salary" placeholder="Salary" value={employee.salary} onChange={handleChange} />

                <button type="submit">
                    {selectedEmployee ? "Update Employee" : "Add Employee"}
                </button>
            </form>
        </div>
    );
}

export default EmployeeForm;