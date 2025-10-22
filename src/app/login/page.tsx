
"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Staff } from "@/lib/placeholder-data";

const emailFormSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(1, { message: "Password is required." }),
});

const staffIdFormSchema = z.object({
  staffId: z.string().min(1, { message: "Staff ID is required." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export default function LoginPage() {
  const router = useRouter();
  const { login, fetchUser } = useAuth();
  const { toast } = useToast();

  const emailForm = useForm<z.infer<typeof emailFormSchema>>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      email: "",
      password: "password", // Pre-filled for demo purposes
    },
  });
  
  const staffIdForm = useForm<z.infer<typeof staffIdFormSchema>>({
    resolver: zodResolver(staffIdFormSchema),
    defaultValues: {
      staffId: "",
      password: "password",
    },
  });

  async function onEmailSubmit(values: z.infer<typeof emailFormSchema>) {
    try {
      const user = await fetchUser(values.email);

      if (user) {
        login(user);
        toast({
          title: "Login Successful",
          description: `Welcome back, ${user.name}!`,
        });
        router.push("/dashboard");
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "No user found with that email. Please check your credentials and try again.",
        });
      }
    } catch(e) {
        console.error("Login error:", e);
        toast({
            variant: "destructive",
            title: "Login Error",
            description: "An unexpected error occurred during login.",
        });
    }
  }

  async function onStaffIdSubmit(values: z.infer<typeof staffIdFormSchema>) {
    try {
      const staffDocRef = doc(db, "staff", values.staffId);
      const staffDocSnap = await getDoc(staffDocRef);

      if (staffDocSnap.exists()) {
        const staffMember = { id: staffDocSnap.id, ...staffDocSnap.data() } as Staff;
        const user: User = {
            id: staffMember.id,
            name: staffMember.name,
            email: staffMember.email,
            avatar: staffMember.avatar,
            role: staffMember.accessLevel === 'Admin' ? 'admin' : 'teacher',
        };
        login(user);
        toast({
          title: "Login Successful",
          description: `Welcome back, ${user.name}!`,
        });
        router.push("/dashboard");
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "No staff member found with that ID.",
        });
      }
    } catch(e) {
        console.error("Login error:", e);
        toast({
            variant: "destructive",
            title: "Login Error",
            description: "An unexpected error occurred during login.",
        });
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-8 left-8">
        <Logo />
       </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Login</CardTitle>
          <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="email">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">Login with Email</TabsTrigger>
              <TabsTrigger value="staff_id">Login with Staff ID</TabsTrigger>
            </TabsList>
            <TabsContent value="email">
              <Form {...emailForm}>
                <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4 pt-4">
                  <FormField
                    control={emailForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select your email" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="admin@educentral.com">admin@educentral.com (Admin)</SelectItem>
                                <SelectItem value="maria.g@educentral.com">maria.g@educentral.com (Teacher)</SelectItem>
                                <SelectItem value="priya.sharma@example.com">priya.sharma@example.com (Student)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={emailForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormDescription>
                            Use `password` for the demo.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={emailForm.formState.isSubmitting}>
                     {emailForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Login
                  </Button>
                </form>
              </Form>
            </TabsContent>
            <TabsContent value="staff_id">
              <Form {...staffIdForm}>
                <form onSubmit={staffIdForm.handleSubmit(onStaffIdSubmit)} className="space-y-4 pt-4">
                  <FormField
                    control={staffIdForm.control}
                    name="staffId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Staff ID</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. STF001" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={staffIdForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormDescription>
                            Use `password` for the demo.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={staffIdForm.formState.isSubmitting}>
                     {staffIdForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Login
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
