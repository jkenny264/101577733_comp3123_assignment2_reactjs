"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { getEmployees } from "@/app/services/employeeService";

import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEmployees();

        setEmployees(data);
      } catch (error) {
        setError("Unable to fetch employees. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div>

      
      <h2 className="text-2xl font-bold text-gray-900">
        All Employees
      </h2>

      <table className="mb-6 w-full border-collaps">

        
        <thead>
          <tr className="border-b text-left">
            <th className="p-3">Name</th>
            <th className="p-3">Position</th>
            <th className="p-3">Department</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id} className="border-b">
              <td className="p-3">
                {employee.first_name} {employee.last_name}
              </td>
              <td className="p-3">{employee.position}</td>
              <td className="p-3">{employee.department}</td>
              <td className="p-3">
                <Link href={`/employees/${employee._id}`}>
                  View
                </Link>

                <Link
                  href={`/employees/${employee._id}/edit`}
                  className="ml-4"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>


      </table>
            <Link
        href={`/employees/add`}
      >
        Create New Employee -
        Click Here
      </Link>

    </div>
  );
}