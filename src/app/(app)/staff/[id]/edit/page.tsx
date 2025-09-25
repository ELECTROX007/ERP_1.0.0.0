
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Staff } from "@/lib/placeholder-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const editStaffSchema = z.object({
  name: z.string().min(2, "Name is required."),
  role: z.string().min(2, "Role is required."),
  department: z.string().min(2, "Department is required."),
  email: z.string().email("A valid email is required."),
  phone: z.string().min(10, "A valid phone number is required."),
});

type EditStaffFormValues = z.infer<typeof editStaffSchema>;

export default function EditStaffPage() {
  const router = useRouter();
  const params = useParams();
  const staffId = params.id as string;

  const { toast } = useToast();
  const { staff: staffList, updateStaffMember, loading: staffLoading } = useApp();
  const [staffMember, setStaffMember] = useState<Staff | null>(null);

  const form = useForm<EditStaffFormValues>({
    resolver: zodResolver(editStaffSchema),
    defaultValues: {},
  });

  useEffect(() => {
    if (!staffLoading && staffId) {
      const currentStaff = staffList.find(s => s.id === staffId);
      if (currentStaff) {
        setStaffMember(currentStaff);
        form.reset({
          name: currentStaff.name,
          role: currentStaff.role,
          department: currentStaff.department,
          email: currentStaff.email,
          phone: currentStaff.phone,
        });
      }
    }
  }, [staffList, staffId, staffLoading, form]);


  async function onSubmit(values: EditStaffFormValues) {
    try {
        if (!staffId) return;
        await updateStaffMember(staffId, values);
        toast({
            title: "Staff Member Updated",
            description: `${values.name}'s details have been successfully updated.`,
        })
        router.push(`/staff/${staffId}`);
    } catch (error) {
        console.error("Failed to update staff member:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to update staff member. Please try again.",
        })
    }
  }

   if (staffLoading || !staffMember) {
    return (
      <div>
        <PageHeader
          title="Edit Staff Member"
          description="Loading data..."
        />
        <Card>
          <CardContent className="p-6 space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Edit Staff Member"
        description={`Updating details for ${staffMember?.name}.`}
      />
      <Card>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Jane Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="e.g., jane.doe@educentral.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 987-654-3210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="role"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Role / Position</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Head of Science" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="department"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Department</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a department" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Administration">Administration</SelectItem>
                              <SelectItem value="Academics">Academics</SelectItem>
                              <SelectItem value="Admissions">Admissions</SelectItem>
                              <SelectItem value="Library">Library</SelectItem>
                              <SelectItem value="Sports">Sports</SelectItem>
                              <SelectItem value="Finance">Finance</SelectItem>
                              <SelectItem value="IT">IT</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                
                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => router.back()}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</>) : "Save Changes"}
                    </Button>
                </div>
                </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  );
}

