
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Student } from "@/lib/placeholder-data";
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, FileText } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

const DetailItem = ({ label, value }: { label: string; value?: string | null }) => {
    if (!value) return null;
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-base">{value}</p>
        </div>
    )
}

export default function StudentDetailPage() {
    const router = useRouter();
    const params = useParams();
    const studentId = params.id as string;
    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!studentId) return;

        const fetchStudent = async () => {
            setLoading(true);
            try {
                const studentDocRef = doc(db, "students", studentId);
                const studentSnap = await getDoc(studentDocRef);

                if (studentSnap.exists()) {
                    setStudent({ id: studentSnap.id, ...studentSnap.data() } as Student);
                } else {
                    console.error("No such student!");
                    // Handle not found case, e.g., redirect
                }
            } catch (error) {
                console.error("Error fetching student:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudent();
    }, [studentId]);

    const getInitials = (name: string = '') => {
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`;
        }
        return name.substring(0, 2);
    };

    if (loading) {
        return (
            <div>
                <Skeleton className="h-10 w-1/2 mb-8" />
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
    
    if (!student) {
        return (
            <div>
                <PageHeader title="Student Not Found" />
                <p>The requested student could not be found.</p>
                <Button onClick={() => router.push('/students')} className="mt-4">
                    Back to Directory
                </Button>
            </div>
        );
    }

    const fullName = `${student.firstName} ${student.lastName}`;

    return (
        <div>
            <PageHeader
                title="Student Profile"
                description={`Viewing details for admission no. ${student.id}`}
            >
                <div className="flex gap-2">
                     <Button variant="outline" onClick={() => router.push('/students')}>
                        <ArrowLeft />
                        Back to Directory
                    </Button>
                    <Button asChild>
                        <Link href={`/students/${student.id}/edit`}>
                            <Edit />
                            Edit Student
                        </Link>
                    </Button>
                </div>
            </PageHeader>

            <Card className="mb-8">
                 <CardHeader className="flex flex-row items-center gap-6 space-y-0 pb-6">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={student.avatar} alt={fullName} />
                        <AvatarFallback>{getInitials(fullName)}</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                         <CardTitle className="text-3xl">{fullName}</CardTitle>
                         <p className="text-muted-foreground">{student.email}</p>
                         <Badge variant={student.status === 'Active' ? 'outline' : 'secondary'} className={student.status === 'Active' ? 'border-green-500 text-green-700' : ''}>
                           {student.status}
                        </Badge>
                    </div>
                 </CardHeader>
                 <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <DetailItem label="Grade" value={`Grade ${student.grade}`} />
                        <DetailItem label="Date of Birth" value={format(new Date(student.dateOfBirth), "PPP")} />
                        <DetailItem label="Gender" value={student.gender} />
                        <DetailItem label="Nationality" value={student.nationality} />
                    </div>
                 </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader><CardTitle>Family Information</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="p-4 border rounded-lg">
                            <h4 className="font-semibold mb-2">Father's Details</h4>
                            <DetailItem label="Name" value={student.fatherName} />
                            <DetailItem label="Contact" value={student.fatherContact} />
                            <DetailItem label="Occupation" value={student.fatherOccupation} />
                        </div>
                        <div className="p-4 border rounded-lg">
                            <h4 className="font-semibold mb-2">Mother's Details</h4>
                            <DetailItem label="Name" value={student.motherName} />
                            <DetailItem label="Contact" value={student.motherContact} />
                            <DetailItem label="Occupation" value={student.motherOccupation} />
                        </div>
                        {student.guardianName && (
                            <div className="p-4 border rounded-lg">
                                <h4 className="font-semibold mb-2">Guardian's Details</h4>
                                <DetailItem label="Name" value={student.guardianName} />
                                <DetailItem label="Relation" value={student.guardianRelation} />
                                <DetailItem label="Contact" value={student.guardianContact} />
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Medical & Address</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <DetailItem label="Blood Group" value={student.bloodGroup} />
                        <DetailItem label="Allergies" value={student.allergies} />
                        <DetailItem label="Ongoing Medical Conditions" value={student.medicalConditions} />
                        <hr />
                        <DetailItem label="Current Address" value={student.currentAddress} />
                        <DetailItem label="Permanent Address" value={student.permanentAddress} />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
                    <CardContent className="flex gap-4">
                        {student.passportPhotoUrl ? (
                            <Button variant="outline" asChild>
                                <Link href={student.passportPhotoUrl} target="_blank"><FileText /> View Passport Photo</Link>
                            </Button>
                        ) : <p className="text-sm text-muted-foreground">No passport photo URL.</p>}
                        
                        {student.birthCertificateUrl ? (
                            <Button variant="outline" asChild>
                                <Link href={student.birthCertificateUrl} target="_blank"><FileText /> View Birth Certificate</Link>
                            </Button>
                        ) : <p className="text-sm text-muted-foreground">No birth certificate URL.</p>}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Additional Information</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <DetailItem label="Special Educational Needs (SEN)" value={student.senDetails || "None specified"} />
                        <DetailItem label="Previous School" value={student.previousSchoolName} />
                        <DetailItem label="Last Grade" value={student.previousSchoolGrade} />
                        <DetailItem label="Notes" value={student.notes} />
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}
