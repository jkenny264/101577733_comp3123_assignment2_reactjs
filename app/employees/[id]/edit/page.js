import EmployeeDetails from "@/app/components/EmployeeDetails";

export const instant = false

export default async function EmployeeEditPage({ params }) {
  const { id } = await params;

  const employeeId = id;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <EmployeeDetails employeeId={employeeId} />
    </main>
  );
}