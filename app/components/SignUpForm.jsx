"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { signup } from "@/app/services/authService";

import ErrorMessage from "./ErrorMessage";

export default function SignupForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const INITIAL_VALUES = {
        email: '',
        username: '',
        password: ''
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

            await signup(data);

            router.push("/login");

        } catch (error) {
            setError("Unable to sign up. Please try again.");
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
            <h3 className="text-3xl font-bold underline">Sign Up</h3>

            {error && <ErrorMessage message={error} />}

            <form onSubmit={onSubmitForm} onReset={onResetForm}>
                <label htmlFor="email" className="block mb-2">
                    Email:
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={data.email}
                    onChange={onChangeValue}
                    placeholder="Enter your email"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="username" className="block mb-2">
                    Username:
                </label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={data.username}
                    onChange={onChangeValue}
                    placeholder="Enter your username"
                    className="border border-gray-300 rounded-md p-2"
                    required
                />
                <br />

                <label htmlFor="password" className="block mb-2">
                    Password:
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={data.password}
                    onChange={onChangeValue}
                    placeholder="Enter your password"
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
                    Sign Up
                </button>

                <button
                    type="reset"
                    className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600"
                >
                    Reset
                </button>
            </form>

            <Link href="/login">
                Log In Instead - Click Here
            </Link>
        </div>
  );
}
