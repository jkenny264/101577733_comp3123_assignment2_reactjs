"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getEmployeeById, deleteEmployee } from "@/app/services/employeeService";
import { useRouter } from "next/navigation";


import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";


export default function EmployeeDetails({ employeeId }) {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEmployeeById(employeeId);

        if (active) {
          setEmployee(data);
        }
      } catch (error) {
        if (active) {
          setError("Unable to fetch employee details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEmployee();

    return () => {
      active = false;
    };
  }, [employeeId]);

  if (loading) return <Loading />;

  if (error) return <ErrorMessage message={error} />;

  if (!employee) {
    return <ErrorMessage message="Employee not found." />;
  }

  const onDeleteEmployee = async () => {
    if (!confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await deleteEmployee(employeeId);

      router.push("/employees");

    } catch (error) {
      alert("Unable to delete employee.");
    }
  };

  return (
    <div className="mx-auto max-w-3xl">

      <Link
        href="/employees"
        className="mb-6 inline-block text-sm font-semibold text-blue-600 hover:underline"
      >
        ← Back to Employees
      </Link>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">


        <div className="bg-gradient-to-r from-blue-700 to-indigo-600 p-8 text-white">

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl font-bold text-blue-700">
              {employee.first_name.charAt(0)}
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                {employee.first_name} {employee.last_name}
              </h1>

              <p className="text-blue-100">
                {employee.position}
              </p>
            </div>

          </div>
        </div>


        <div className="grid gap-6 p-8 sm:grid-cols-2">

          <section>
            <h3 className="mb-3 font-bold text-gray-900">
              Contact Information
            </h3>

            <p className="mb-2 text-sm text-gray-600">
              Email: {employee.email}
            </p>
          </section>

          <section>
            <h3 className="mb-3 font-bold text-gray-900">
              Employment Information
            </h3>

            <p className="mb-2 text-sm text-gray-600">
              Position: {employee.position}
            </p>

            <p className="mb-2 text-sm text-gray-600">
              Department: {employee.department}
            </p>

            <p className="mb-2 text-sm text-gray-600">
              Salary: ${employee.salary}
            </p>

            <p className="text-sm text-gray-600">
              Date of Joining: {new Date(employee.date_of_joining).toLocaleDateString()}
            </p>
          </section>

          <button
            type="button"
            className="bg-red-500 text-black p-2 rounded-md border"
            onClick={onDeleteEmployee}
          >
            Delete Employee
          </button>

        </div>
      </div>
    </div>
  );
}