
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Logo } from "@/components/logo";
import Link from "next/link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useState } from "react";


const applicationSchema = z.object({
  // Student Details
  firstName: z.string().min(2, "First name is required."),
  lastName: z.string().min(2, "Last name is required."),
  email: z.string().email("A valid email is required."),
  dateOfBirth: z.date({ required_error: "Date of birth is required." }),
  grade: z.coerce.number().min(1, "Grade is required.").max(12, "Grade must be between 1 and 12."),
  gender: z.string().min(1, "Gender is required."),
  nationality: z.string().min(1, "Nationality is required."),

  // Identity
  passportPhotoUrl: z.string().optional(),
  birthCertificateUrl: z.string().optional(),
  
  // Family Details
  fatherName: z.string().min(2, "Father's name is required."),
  fatherContact: z.string().min(10, "Father's contact is required."),
  fatherOccupation: z.string().optional(),
  motherName: z.string().min(2, "Mother's name is required."),
  motherContact: z.string().min(10, "Mother's contact is required."),
  motherOccupation: z.string().optional(),
  
  // Address
  currentAddress: z.string().min(5, "Current address is required."),

  // Previous School
  previousSchoolName: z.string().optional(),
  previousSchoolGrade: z.string().optional(),

  // Miscellaneous
  notes: z.string().optional(),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export default function ApplyPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        grade: undefined,
        gender: "",
        nationality: "",
        fatherName: "",
        fatherContact: "",
        fatherOccupation: "",
        motherName: "",
        motherContact: "",
        motherOccupation: "",
        currentAddress: "",
        previousSchoolName: "",
        previousSchoolGrade: "",
        notes: "",
    },
  });

  async function onSubmit(values: ApplicationFormValues) {
    try {
        const applicationData = {
            ...values,
            dateOfBirth: values.dateOfBirth.toISOString().split('T')[0],
            status: 'Pending Review',
            submitted: serverTimestamp(),
        };
        await addDoc(collection(db, "applications"), applicationData);
        setShowSuccessDialog(true);
    } catch (error) {
        console.error("Failed to submit application:", error);
        toast({
            variant: "destructive",
            title: "Submission Error",
            description: "Failed to submit your application. Please try again.",
        })
    }
  }

  return (
    <div className="bg-muted/40 min-h-screen">
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
            <Logo />
            <Button asChild variant="outline">
                <Link href="/login">Admin Login</Link>
            </Button>
            </div>
        </header>

        <main className="container py-12">
            <Card className="max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Admission Application</CardTitle>
                    <CardDescription>Fill out the form below to apply for admission. Please ensure all details are accurate.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3', 'item-4']} className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>Student Details</AccordionTrigger>
                                <AccordionContent className="p-2">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="dateOfBirth" render={({ field }) => ( <FormItem className="flex flex-col pt-2"><FormLabel>Date of Birth</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1980-01-01")} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="grade" render={({ field }) => ( <FormItem><FormLabel>Applying for Grade</FormLabel><Select onValueChange={(value) => field.onChange(parseInt(value))} value={String(field.value ?? '')}><FormControl><SelectTrigger><SelectValue placeholder="Select a grade" /></SelectTrigger></FormControl><SelectContent>{Array.from({length: 12}, (_, i) => i + 1).map(grade => ( <SelectItem key={grade} value={String(grade)}>Grade {grade}</SelectItem> ))}</SelectContent></Select><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                                    <FormField control={form.control} name="nationality" render={({ field }) => ( <FormItem><FormLabel>Nationality</FormLabel><FormControl><Input placeholder="e.g. Indian" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            
                             <AccordionItem value="item-identity">
                                <AccordionTrigger>Documents</AccordionTrigger>
                                <AccordionContent className="p-2">
                                    <FormDescription className="mb-4">Upload student's photo and birth certificate. File upload functionality is for demonstration.</FormDescription>
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <FormField
                                        control={form.control}
                                        name="passportPhotoUrl"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Passport Photo</FormLabel>
                                            <FormControl>
                                                <Input type="file" onChange={(e) => field.onChange(e.target.files?.[0]?.name)} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                        />
                                        <FormField
                                        control={form.control}
                                        name="birthCertificateUrl"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Birth Certificate</FormLabel>
                                            <FormControl>
                                                <Input type="file" onChange={(e) => field.onChange(e.target.files?.[0]?.name)} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                        />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-2">
                                <AccordionTrigger>Family Details</AccordionTrigger>
                                <AccordionContent className="p-2 space-y-6">
                                    <div>
                                    <h4 className="font-medium mb-4">Father's Details</h4>
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                        <FormField control={form.control} name="fatherName" render={({ field }) => ( <FormItem><FormLabel>Father's Name</FormLabel><FormControl><Input placeholder="Anil Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        <FormField control={form.control} name="fatherContact" render={({ field }) => ( <FormItem><FormLabel>Father's Contact</FormLabel><FormControl><Input placeholder="987-654-3210" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        <FormField control={form.control} name="fatherOccupation" render={({ field }) => ( <FormItem><FormLabel>Father's Occupation</FormLabel><FormControl><Input placeholder="Engineer" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    </div>
                                    </div>
                                    <div>
                                    <h4 className="font-medium mb-4">Mother's Details</h4>
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                        <FormField control={form.control} name="motherName" render={({ field }) => ( <FormItem><FormLabel>Mother's Name</FormLabel><FormControl><Input placeholder="Anita Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        <FormField control={form.control} name="motherContact" render={({ field }) => ( <FormItem><FormLabel>Mother's Contact</FormLabel><FormControl><Input placeholder="876-543-2109" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        <FormField control={form.control} name="motherOccupation" render={({ field }) => ( <FormItem><FormLabel>Mother's Occupation</FormLabel><FormControl><Input placeholder="Doctor" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="item-3">
                                <AccordionTrigger>Address Details</AccordionTrigger>
                                <AccordionContent className="p-2">
                                    <div className="grid grid-cols-1 gap-6">
                                        <FormField control={form.control} name="currentAddress" render={({ field }) => ( <FormItem><FormLabel>Current Address</FormLabel><FormControl><Textarea placeholder="123, Main Street, New Delhi - 110001" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="item-4">
                                <AccordionTrigger>Previous School Details (if applicable)</AccordionTrigger>
                                <AccordionContent className="p-2">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <FormField control={form.control} name="previousSchoolName" render={({ field }) => ( <FormItem><FormLabel>School Name</FormLabel><FormControl><Input placeholder="e.g. Delhi Public School" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        <FormField control={form.control} name="previousSchoolGrade" render={({ field }) => ( <FormItem><FormLabel>Last Grade Attended</FormLabel><FormControl><Input placeholder="e.g. Grade 8" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        
                        <div className="flex justify-end gap-2 pt-4">
                            <Button type="button" variant="outline" onClick={() => router.back()}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>) : "Submit Application"}
                            </Button>
                        </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Application Submitted!</AlertDialogTitle>
                    <AlertDialogDescription>
                        Thank you for applying to EduCentral. Your application has been received and is now under review. We will contact you shortly with an update. You may now close this window.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogAction onClick={() => router.push('/')}>
                        Return to Homepage
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </main>
    </div>
  );
}

    