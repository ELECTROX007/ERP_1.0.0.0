
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Applicant } from "@/lib/placeholder-data";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";

const DetailItem = ({ label, value }: { label: string; value?: string | null | number }) => {
    if (!value) return null;
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-base">{value}</p>
        </div>
    )
}

export default function ApplicantDetailPage() {
    const router = useRouter();
    const params = useParams();
    const applicantId = params.id as string;
    const [applicant, setApplicant] = useState<Applicant | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!applicantId) return;

        const fetchApplicant = async () => {
            setLoading(true);
            try {
                const applicantDocRef = doc(db, "applications", applicantId);
                const applicantSnap = await getDoc(applicantDocRef);

                if (applicantSnap.exists()) {
                    const data = applicantSnap.data();
                    setApplicant({ 
                        id: applicantSnap.id,
                        ...data,
                        submitted: data.submitted?.toDate().toISOString() // Convert timestamp to string
                    } as Applicant);
                } else {
                    console.error("No such applicant!");
                }
            } catch (error) {
                console.error("Error fetching applicant:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchApplicant();
    }, [applicantId]);

    if (loading) {
        return (
            <div>
                <Skeleton className="h-10 w-1/2 mb-8" />
                <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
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
    
    if (!applicant) {
        return (
            <div>
                <PageHeader title="Applicant Not Found" />
                <p>The requested applicant could not be found.</p>
                <Button onClick={() => router.push('/students')} className="mt-4">
                    Back to Admission Management
                </Button>
            </div>
        );
    }

    const fullName = `${applicant.firstName} ${applicant.lastName}`;

    return (
        <div>
            <PageHeader
                title="Application Details"
                description={`Reviewing application for ${fullName}`}
            >
                <div className="flex gap-2">
                     <Button variant="outline" onClick={() => router.push('/students?tab=admission')}>
                        <ArrowLeft />
                        Back to Admissions
                    </Button>
                </div>
            </PageHeader>

            <Card className="mb-8">
                 <CardHeader className="flex flex-row items-center justify-between gap-6 space-y-0 pb-6">
                    <div className="space-y-1">
                         <CardTitle className="text-3xl">{fullName}</CardTitle>
                         <p className="text-muted-foreground">{applicant.email}</p>
                    </div>
                     <Badge variant={applicant.status === 'Approved' ? 'default' : 'outline'} className={applicant.status === 'Approved' ? 'bg-green-100 text-green-800' : ''}>
                        {applicant.status}
                    </Badge>
                 </CardHeader>
                 <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <DetailItem label="Applying for Grade" value={applicant.grade} />
                        <DetailItem label="Date of Birth" value={format(new Date(applicant.dateOfBirth), "PPP")} />
                        <DetailItem label="Gender" value={applicant.gender} />
                        <DetailItem label="Nationality" value={applicant.nationality} />
                        <DetailItem label="Application Submitted" value={format(new Date(applicant.submitted), "PPP")} />
                    </div>
                 </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader><CardTitle>Family Information</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="p-4 border rounded-lg">
                            <h4 className="font-semibold mb-2">Father's Details</h4>
                            <DetailItem label="Name" value={applicant.fatherName} />
                            <DetailItem label="Contact" value={applicant.fatherContact} />
                            <DetailItem label="Occupation" value={applicant.fatherOccupation} />
                        </div>
                        <div className="p-4 border rounded-lg">
                            <h4 className="font-semibold mb-2">Mother's Details</h4>
                            <DetailItem label="Name" value={applicant.motherName} />
                            <DetailItem label="Contact" value={applicant.motherContact} />
                            <DetailItem label="Occupation" value={applicant.motherOccupation} />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Address & School History</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <DetailItem label="Current Address" value={applicant.currentAddress} />
                        <hr />
                        <DetailItem label="Previous School" value={applicant.previousSchoolName} />
                        <DetailItem label="Last Grade" value={applicant.previousSchoolGrade} />
                        <DetailItem label="Notes" value={applicant.notes} />
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}
