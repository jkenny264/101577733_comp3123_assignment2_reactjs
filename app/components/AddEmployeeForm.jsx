"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { addEmployee } from "@/app/services/employeeService";

import ErrorMessage from "./ErrorMessage";

export default function AddEmployeeForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const INITIAL_VALUES = {
        first_name: '',
        last_name: '',
        email: '',
        position: '',
        salary: '',
        date_of_joining: '',
        department: ''
    }

    const onChangeValue = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    }

    const onSubmitForm = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await addEmployee(data);

            router.push("/employees");

        } catch (error) {
            setError("Unable to add employee. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    const onResetForm = (e) => {
        e.preventDefault();
        setData(INITIAL_VALUES);
    }

    const [data, setData] = useState(INITIAL_VALUES);

    return (
        <div>
            <h3 className="text-3xl font-bold underline">
                Add Employee
            </h3>

            {error && <ErrorMessage message={error} />}

            <form onSubmit={onSubmitForm} onReset={onResetForm}>

                <label htmlFor="first_name" className="block mb-2">
                    First Name:
                </label>
                <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    value={data.first_name}
                    onChange={onChangeValue}
                    placeholder="Enter first name"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="last_name" className="block mb-2">
                    Last Name:
                </label>
                <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    value={data.last_name}
                    onChange={onChangeValue}
                    placeholder="Enter last name"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="email" className="block mb-2">
                    Email:
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={data.email}
                    onChange={onChangeValue}
                    placeholder="Enter email"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="position" className="block mb-2">
                    Position:
                </label>
                <input
                    type="text"
                    id="position"
                    name="position"
                    value={data.position}
                    onChange={onChangeValue}
                    placeholder="Enter position"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="salary" className="block mb-2">
                    Salary:
                </label>
                <input
                    type="number"
                    id="salary"
                    name="salary"
                    value={data.salary}
                    onChange={onChangeValue}
                    placeholder="Enter salary"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="date_of_joining" className="block mb-2">
                    Date of Joining:
                </label>
                <input
                    type="date"
                    id="date_of_joining"
                    name="date_of_joining"
                    value={data.date_of_joining}
                    onChange={onChangeValue}
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="department" className="block mb-2">
                    Department:
                </label>
                <input
                    type="text"
                    id="department"
                    name="department"
                    value={data.department}
                    onChange={onChangeValue}
                    placeholder="Enter department"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />
                <br />

                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                    disabled={loading}
                >
                    Add Employee
                </button>

                <button
                    type="reset"
                    className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600"
                >
                    Reset
                </button>
            </form>

            <Link href="/employees">
                Back to Employees
            </Link>
        </div>
    );
}