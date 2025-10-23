
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { CalendarIcon, Sparkles } from "lucide-react";
import { format } from "date-fns";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { AutofillStudentForm } from "./autofill-student-form";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const addStudentSchema = z.object({
  // Student Details
  firstName: z.string().min(2, "First name is required."),
  lastName: z.string().min(2, "Last name is required."),
  email: z.string().email("A valid email is required."),
  dateOfBirth: z.date({ required_error: "Date of birth is required." }),
  grade: z.coerce.number().min(1, "Grade is required.").max(12, "Grade must be between 1 and 12."),
  gender: z.string().min(1, "Gender is required."),
  nationality: z.string().min(1, "Nationality is required."),
  
  // Identity
  passportPhotoUrl: z.any().optional(),
  birthCertificateUrl: z.any().optional(),

  // Medical Info
  bloodGroup: z.string().optional(),
  allergies: z.string().optional(),
  medicalConditions: z.string().optional(),

  // SEN
  hasSEN: z.boolean().default(false),
  senDetails: z.string().optional(),

  // Family Details
  fatherName: z.string().min(2, "Father's name is required."),
  fatherContact: z.string().min(10, "Father's contact is required."),
  fatherOccupation: z.string().optional(),
  motherName: z.string().min(2, "Mother's name is required."),
  motherContact: z.string().min(10, "Mother's contact is required."),
  motherOccupation: z.string().optional(),

  // Guardian Details
  guardianName: z.string().optional(),
  guardianRelation: z.string().optional(),
  guardianContact: z.string().optional(),
  
  // Address
  currentAddress: z.string().min(5, "Current address is required."),
  permanentAddress: z.string().optional(),

  // Previous School
  previousSchoolName: z.string().optional(),
  previousSchoolGrade: z.string().optional(),

  // Miscellaneous
  notes: z.string().optional(),
});

type AddStudentFormValues = z.infer<typeof addStudentSchema>;

export default function AddStudentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { addStudent } = useApp();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const form = useForm<AddStudentFormValues>({
    resolver: zodResolver(addStudentSchema),
    defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        grade: undefined,
        gender: "",
        nationality: "",
        passportPhotoUrl: "",
        birthCertificateUrl: "",
        bloodGroup: "",
        allergies: "",
        medicalConditions: "",
        hasSEN: false,
        senDetails: "",
        fatherName: "",
        fatherContact: "",
        fatherOccupation: "",
        motherName: "",
        motherContact: "",
        motherOccupation: "",
        guardianName: "",
        guardianRelation: "",
        guardianContact: "",
        currentAddress: "",
        permanentAddress: "",
        previousSchoolName: "",
        previousSchoolGrade: "",
        notes: "",
    },
  });

  async function onSubmit(values: AddStudentFormValues) {
    try {
        const payload = {
          ...values,
          avatar: avatarPreview, // Pass the data URL of the previewed avatar
        };
        await addStudent(payload as any);
        toast({
            title: "Student Added",
            description: `${values.firstName} ${values.lastName} has been successfully enrolled.`,
        })
        router.push("/students");
    } catch (error) {
        console.error("Failed to add student:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to add student. Please check the console for details.",
        })
    }
  }

  const handleAutofill = (data: any) => {
    for (const key in data) {
      if (key === 'dateOfBirth' && data.dateOfBirth) {
        form.setValue(key, new Date(data.dateOfBirth));
      } else if (key === 'grade' && data.grade) {
        form.setValue(key, Number(data.grade));
      } else if (key === 'gender' && data.gender) {
        form.setValue(key, data.gender);
      } else if (data[key] !== undefined && data[key] !== null) {
        form.setValue(key as keyof AddStudentFormValues, data[key]);
      }
    }

    toast({
      title: "Form Autofilled",
      description: "The student details have been filled in. Please review and complete the form.",
    });
  };
  
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <PageHeader
        title="Add New Student"
        description="Fill out the form below or use AI to autofill from a description."
      >
        <AutofillStudentForm onDataExtracted={handleAutofill} />
      </PageHeader>
      <Card>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <Accordion type="multiple" defaultValue={['item-1']} className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Student Details</AccordionTrigger>
                      <AccordionContent className="p-2">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                          <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="dateOfBirth" render={({ field }) => ( <FormItem className="flex flex-col pt-2"><FormLabel>Date of Birth</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1950-01-01")} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="grade" render={({ field }) => ( <FormItem><FormLabel>Grade</FormLabel><Select onValueChange={(value) => field.onChange(parseInt(value))} value={String(field.value ?? '')}><FormControl><SelectTrigger><SelectValue placeholder="Select a grade" /></SelectTrigger></FormControl><SelectContent>{Array.from({length: 12}, (_, i) => i + 1).map(grade => ( <SelectItem key={grade} value={String(grade)}>Grade {grade}</SelectItem> ))}</SelectContent></Select><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                          <FormField control={form.control} name="nationality" render={({ field }) => ( <FormItem><FormLabel>Nationality</FormLabel><FormControl><Input placeholder="e.g. Indian" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Identity & Photos</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <FormDescription className="mb-4">Upload student's photo and birth certificate. File upload functionality is for demonstration.</FormDescription>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="flex items-center gap-4">
                                  <Avatar className="h-20 w-20 border">
                                    <AvatarImage src={avatarPreview || undefined} />
                                    <AvatarFallback>Photo</AvatarFallback>
                                  </Avatar>
                                  <FormField
                                    control={form.control}
                                    name="passportPhotoUrl"
                                    render={({ field }) => (
                                      <FormItem className="flex-1">
                                        <FormLabel>Passport Photo</FormLabel>
                                        <FormControl>
                                          <Input type="file" accept="image/*" onChange={handlePhotoUpload}/>
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                </div>

                                <FormField
                                  control={form.control}
                                  name="birthCertificateUrl"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Birth Certificate</FormLabel>
                                      <FormControl>
                                        <Input type="file" />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                        <AccordionTrigger>Medical Information</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <FormField control={form.control} name="bloodGroup" render={({ field }) => ( <FormItem><FormLabel>Blood Group</FormLabel><FormControl><Input placeholder="e.g. B+" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name="allergies" render={({ field }) => ( <FormItem><FormLabel>Allergies</FormLabel><FormControl><Input placeholder="e.g. Peanuts, Dust" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name="medicalConditions" render={({ field }) => ( <FormItem><FormLabel>Ongoing Medical Conditions</FormLabel><FormControl><Input placeholder="e.g. Asthma" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4">
                        <AccordionTrigger>Special Educational Needs (SEN)</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <div className="grid grid-cols-1 gap-6">
                                <FormField control={form.control} name="senDetails" render={({ field }) => ( <FormItem><FormLabel>SEN Details</FormLabel><FormControl><Textarea placeholder="Describe any special educational needs..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5">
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
                         <div>
                          <h4 className="font-medium mb-4">Guardian's Details (if applicable)</h4>
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            <FormField control={form.control} name="guardianName" render={({ field }) => ( <FormItem><FormLabel>Guardian's Name</FormLabel><FormControl><Input placeholder="Sunil Varma" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="guardianRelation" render={({ field }) => ( <FormItem><FormLabel>Relation to Student</FormLabel><FormControl><Input placeholder="Uncle" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="guardianContact" render={({ field }) => ( <FormItem><FormLabel>Guardian's Contact</FormLabel><FormControl><Input placeholder="765-432-1098" {...field} /></FormControl><FormMessage /></FormItem> )} />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                     <AccordionItem value="item-6">
                        <AccordionTrigger>Address Details</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <FormField control={form.control} name="currentAddress" render={({ field }) => ( <FormItem><FormLabel>Current Address</FormLabel><FormControl><Textarea placeholder="123, Main Street, New Delhi - 110001" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name="permanentAddress" render={({ field }) => ( <FormItem><FormLabel>Permanent Address (if different)</FormLabel><FormControl><Textarea placeholder="456, Old Road, Mumbai - 400001" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    
                    <AccordionItem value="item-7">
                        <AccordionTrigger>Previous School Details</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <FormField control={form.control} name="previousSchoolName" render={({ field }) => ( <FormItem><FormLabel>School Name</FormLabel><FormControl><Input placeholder="e.g. Delhi Public School" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name="previousSchoolGrade" render={({ field }) => ( <FormItem><FormLabel>Last Grade Attended</FormLabel><FormControl><Input placeholder="e.g. Grade 8" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-8">
                        <AccordionTrigger>Miscellaneous</AccordionTrigger>
                        <AccordionContent className="p-2">
                            <FormField control={form.control} name="notes" render={({ field }) => ( <FormItem><FormLabel>Additional Notes</FormLabel><FormControl><Textarea placeholder="Any other relevant information..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                        </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                
                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => router.back()}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? "Adding Student..." : "Add Student"}
                    </Button>
                </div>
                </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  );
}

    