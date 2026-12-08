import EmployeeDetails from "@/app/components/EmployeeDetails";
import NavBar from "@/app/components/NavBar";


export const instant = false

export default async function EmployeeDetailsPage({ params }) {
    const { id } = await params;

    const employeeId = id;

    return (
        <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
            <NavBar />

            <EmployeeDetails employeeId={employeeId} />
        </main>
    );
}
