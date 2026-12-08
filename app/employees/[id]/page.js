import EmployeeDetails from "@/app/components/EmployeeDetails";

export const instant = false

export default async function EmployeeDetailsPage({ params }) {
  const { id } = await params;

  const employeeId = id;

//   if (!Number.isInteger(employeeId) || employeeId < 1 || employeeId > 10) {
//     return (
//       <main className="mx-auto max-w-3xl px-6 py-10">
//         <h1 className="text-2xl font-bold text-red-600">Invalid Employee ID</h1>

//         <p className="mt-2 text-gray-600">
//           Please provide a valid employee ID between 1 and 10.
//         </p>
//       </main>
//     );
//   }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <EmployeeDetails employeeId={employeeId} />
    </main>
  );
}
