
import Link from 'next/link'

const links = [
  { href: '/employees', label: 'Employees' }
]

export default function Navbar() {

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
        <Link href="/" className="text-lg font-bold">
          EmployeeApp
        </Link>
        <ul className="flex flex-1 gap-4 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-blue-600">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>


      </nav>
    </header>
  )
}
