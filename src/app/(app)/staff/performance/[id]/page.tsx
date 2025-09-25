
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/context/app-context";
import { PerformanceAppraisal } from "@/lib/placeholder-data";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Textarea } from "@/components/ui/textarea";

const DetailItem = ({ label, value }: { label: string; value?: string | null }) => {
    if (!value) return null;
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-base">{value}</p>
        </div>
    )
}

export default function AppraisalDetailPage() {
    const router = useRouter();
    const params = useParams();
    const appraisalId = params.id as string;
    const { performanceAppraisals, loading } = useApp();
    const [appraisal, setAppraisal] = useState<PerformanceAppraisal | null>(null);

    useEffect(() => {
        if (!loading.performance && appraisalId) {
            const foundAppraisal = performanceAppraisals.find(a => a.id === appraisalId);
            setAppraisal(foundAppraisal || null);
        }
    }, [appraisalId, performanceAppraisals, loading.performance]);

    if (loading.performance || !appraisal) {
        return (
            <div>
                <PageHeader title="Appraisal Details" description="Loading appraisal data..." />
                <div className="space-y-6">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-48 w-full" />
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <PageHeader
                title="Performance Appraisal"
                description={`Reviewing for ${appraisal.employeeName}`}
            >
                <Button variant="outline" onClick={() => router.push('/staff?tab=performance')}>
                    <ArrowLeft className="mr-2 h-4 w-4"/>
                    Back to Appraisals
                </Button>
            </PageHeader>
            
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>{appraisal.employeeName}</CardTitle>
                            <CardDescription>{appraisal.role}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <DetailItem label="Due Date" value={format(new Date(appraisal.dueDate), "PPP")} />
                            <div>
                               <p className="text-sm font-medium text-muted-foreground">Status</p>
                               <Badge className="mt-1">{appraisal.appraisalStatus}</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Employee Self-Appraisal</CardTitle>
                             <CardDescription>Employee's assessment of their own performance.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea placeholder="Pending self-appraisal from employee..." rows={8} />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Manager's Review</CardTitle>
                            <CardDescription>Manager's feedback and evaluation.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea placeholder="Manager has not yet reviewed this appraisal." rows={8} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
