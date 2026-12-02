import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function Home() {
    return (
        <div className="home">
            <h1>Employee Management System</h1>

            <p>
                Manage employee information easily using this system.
            </p>

            <Link to="/employees">
                <button>Manage Employees</button>
            </Link>
        </div>
    );
}

function Employees() {
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [refresh, setRefresh] = useState(false);

    return (
        <div>
            <h1>Employee Management System</h1>

            <EmployeeForm
                selectedEmployee={selectedEmployee}
                setSelectedEmployee={setSelectedEmployee}
                refresh={refresh}
                setRefresh={setRefresh}
            />

            <EmployeeList
                setSelectedEmployee={setSelectedEmployee}
                refresh={refresh}
            />
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/employees" element={<Employees />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;