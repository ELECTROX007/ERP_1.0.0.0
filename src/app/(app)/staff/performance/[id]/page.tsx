
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/context/app-context";
import { PerformanceAppraisal } from "@/lib/placeholder-data";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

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
    const { performanceAppraisals, loading, handlePerformanceAction } = useApp();
    const [appraisal, setAppraisal] = useState<PerformanceAppraisal | null>(null);
    const [employeeSelfAppraisal, setEmployeeSelfAppraisal] = useState('');
    const [managerReview, setManagerReview] = useState('');
    const [appraisalStatus, setAppraisalStatus] = useState<PerformanceAppraisal['appraisalStatus']>('Manager Review');
    const { toast } = useToast();

    useEffect(() => {
        if (!loading.performance && appraisalId) {
            const foundAppraisal = performanceAppraisals.find(a => a.id === appraisalId);
            setAppraisal(foundAppraisal || null);
            if (foundAppraisal) {
                setEmployeeSelfAppraisal(foundAppraisal.employeeSelfAppraisal || '');
                setManagerReview(foundAppraisal.managerReview || '');
                setAppraisalStatus(foundAppraisal.appraisalStatus);
            }
        }
    }, [appraisalId, performanceAppraisals, loading.performance]);
    
    const handleSaveChanges = async () => {
        if (!appraisal) return;

        const newStatus = managerReview.trim() ? 'Completed' : 'Manager Review';

        try {
            await handlePerformanceAction(appraisal.id, 'edit', {
                employeeSelfAppraisal,
                managerReview,
                appraisalStatus: newStatus,
            });
            setAppraisalStatus(newStatus);
            toast({
                title: "Appraisal Updated",
                description: "The appraisal details have been saved successfully."
            });
        } catch (error) {
             toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to save appraisal details."
            });
            console.error(error);
        }
    };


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
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => router.push('/staff?tab=performance')}>
                        <ArrowLeft className="mr-2 h-4 w-4"/>
                        Back to Appraisals
                    </Button>
                     <Button onClick={handleSaveChanges}>
                        <Save className="mr-2 h-4 w-4"/>
                        Save Changes
                    </Button>
                </div>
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
                               <Badge className={cn("mt-1", {
                                'bg-green-100 text-green-800': appraisalStatus === 'Completed',
                                'bg-yellow-100 text-yellow-800': appraisalStatus === 'Manager Review'
                               })}>{appraisalStatus}</Badge>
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
                            <Textarea 
                                placeholder="Pending self-appraisal from employee..." 
                                rows={8} 
                                value={employeeSelfAppraisal}
                                onChange={(e) => setEmployeeSelfAppraisal(e.target.value)}
                            />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Manager's Review</CardTitle>
                            <CardDescription>Manager's feedback and evaluation. Completing this will mark the appraisal as 'Completed'.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea 
                                placeholder="Manager has not yet reviewed this appraisal." 
                                rows={8}
                                value={managerReview}
                                onChange={(e) => setManagerReview(e.target.value)}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

    