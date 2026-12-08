"use client";

import Link from 'next/link'
import { useRouter } from "next/navigation";

export default function Navbar() {
    const router = useRouter();


    const logOut = () => {
        localStorage.removeItem('token');
        router.push("/login");
    }

    return (
        <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <nav className="bg-green-200 mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
                <Link href="/employees" className="text-lg font-bold">
                    Employee Management App
                </Link>
                <button type="button"
                    className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600"
                    onClick={logOut}>
                    LogOut
                </button>
            </nav>

        </header>
    )
}
