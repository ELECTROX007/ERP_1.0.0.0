
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Staff } from "@/lib/placeholder-data";
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/context/app-context";

const DetailItem = ({ label, value }: { label: string; value?: string | null }) => {
    if (!value) return null;
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-base">{value}</p>
        </div>
    )
}

export default function StaffDetailPage() {
    const router = useRouter();
    const params = useParams();
    const staffId = params.id as string;
    const { staff: staffList, loading } = useApp();
    const [staffMember, setStaffMember] = useState<Staff | null>(null);

    useEffect(() => {
        if (!loading.staff && staffId) {
            const foundStaff = staffList.find(s => s.id === staffId);
            if (foundStaff) {
                setStaffMember(foundStaff);
            } else {
                 console.error("No such staff member!");
            }
        }
    }, [staffId, staffList, loading.staff]);

    const getInitials = (name: string = '') => {
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`;
        }
        return name.substring(0, 2);
    };

    if (loading.staff || !staffMember) {
        return (
            <div>
                <PageHeader title="Staff Profile" description="Loading staff data..." />
                <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                        <Skeleton className="h-24 w-24 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-6 w-32" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <Skeleton className="h-12 w-full" />
                           <Skeleton className="h-12 w-full" />
                           <Skeleton className="h-12 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    return (
        <div>
            <PageHeader
                title="Staff Profile"
                description={`Viewing details for staff ID: ${staffMember.id}`}
            >
                <div className="flex gap-2">
                     <Button variant="outline" onClick={() => router.push('/staff')}>
                        <ArrowLeft className="mr-2 h-4 w-4"/>
                        Back to Directory
                    </Button>
                    <Button asChild>
                        <Link href={`/staff/${staffMember.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Member
                        </Link>
                    </Button>
                </div>
            </PageHeader>

            <Card className="mb-8">
                 <CardHeader className="flex flex-row items-center gap-6 space-y-0 pb-6">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={staffMember.avatar} alt={staffMember.name} />
                        <AvatarFallback>{getInitials(staffMember.name)}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                         <CardTitle className="text-3xl">{staffMember.name}</CardTitle>
                         <p className="text-muted-foreground">{staffMember.email}</p>
                    </div>
                 </CardHeader>
                 <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <DetailItem label="Staff ID" value={staffMember.id} />
                        <DetailItem label="Role" value={staffMember.role} />
                        <DetailItem label="Department" value={staffMember.department} />
                        <DetailItem label="Phone Number" value={staffMember.phone} />
                    </div>
                 </CardContent>
            </Card>

        </div>
    )
}
