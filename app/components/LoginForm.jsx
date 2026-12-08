"use client";

import { useEffect, useState, redirect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { login, getEmployeeById } from "@/app/services/authService";

import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";

export default function LoginForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const INITIAL_VALUES = {
        email: '',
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

        const response = await login(data.email, data.password);
        localStorage.setItem("token", response.token);

        router.push("/employees");



      } catch (error) {
        setError("Unable to login. Please try again.");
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
      <h3 className="text-3xl font-bold underline">Login</h3>
      <form>
        <label htmlFor="email" className="block mb-2">
          Email:
        </label>
        <input
          type="text"
          id="email"
          name="email"
          value={data.email}
          onChange={onChangeValue}
          placeholder="Enter your email"
          className="border border-gray-300 rounded-md p-2"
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
        />
        <br />
        <br />
        <button type="submit" 
        className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        onClick={onSubmitForm}>
          Login
        </button>
        <button type="reset"
         className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600"
         onClick={onResetForm}>
          Reset
        </button>
      </form>
      <Link
        href={`/signup`}
      >
        Create Account Instead -
        Click Here
      </Link>

    </div>
  );
}
