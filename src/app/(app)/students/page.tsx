import { students } from "@/lib/placeholder-data";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function StudentsPage() {
  return (
    <div>
      <PageHeader
        title="Student Management"
        description="View, add, and manage student profiles across the institution."
      >
        <Button asChild>
            <Link href="/students/add">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Student
            </Link>
        </Button>
      </PageHeader>
      <DataTable columns={columns} data={students} />
    </div>
  );
}
