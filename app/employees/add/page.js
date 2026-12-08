import AddEmployeeForm from "@/app/components/AddEmployeeForm";
import EmployeeList from "@/app/components/EmployeeList";
import NavBar from "@/app/components/NavBar";



export default function EmployeesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <NavBar />

      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Add Employee
        </h1>
      </header>

      <AddEmployeeForm />
    </main>
  );
}