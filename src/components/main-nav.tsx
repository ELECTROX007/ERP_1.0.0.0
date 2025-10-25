

"use client";

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { LayoutDashboard, Users, BookOpenCheck, Calendar, GraduationCap, Briefcase, FolderKanban, BookCopy, FileClock, ClipboardCheck, Library, LineChart, LifeBuoy, CircleDollarSign, Receipt, TrendingDown, Percent, Settings, ShieldCheck, MessageSquare, Bell } from 'lucide-react';

type Role = 'admin' | 'teacher' | 'student';

const navItems = {
  admin: {
      administration: [
        { href: '/students', label: 'Student Management', icon: Users },
        { href: '/staff', label: 'Staff Management', icon: Briefcase },
        { href: '/communication', label: 'Access Control', icon: ShieldCheck },
      ],
      academic: [
        { href: '/curriculum', label: 'Curriculum', icon: FolderKanban },
        { href: '/timetable', label: 'Timetable', icon: Calendar },
        { href: '/lesson-plans', label: 'Lesson Plans', icon: BookCopy },
        { href: '/attendance', label: 'Attendance', icon: ClipboardCheck },
        { href: '/assessments', label: 'Assessments', icon: FileClock },
        { href: '/library', label: 'Library', icon: Library },
        { href: '/grades', label: 'Grades', icon: BookOpenCheck },
        { href: '#', label: 'Assignments', icon: ClipboardCheck },
        { href: '#', label: 'Progress & Analytics', icon: LineChart },
        { href: '#', label: 'Support & Development', icon: LifeBuoy },
      ],
      finance: [
        { href: '/finance', label: 'Fee Collection', icon: Receipt },
        { href: '#', label: 'Expenses', icon: TrendingDown },
        { href: '#', label: 'Discounts', icon: Percent },
        { href: '#', label: 'Financial Reports', icon: CircleDollarSign },
        { href: '#', label: 'Finance Settings', icon: Settings },
        { href: '#', label: 'Audit & Archive', icon: ShieldCheck },
      ],
  },
  teacher: {
      academic: [
        { href: '/dashboard', label: 'Teacher\'s Dashboard', icon: LayoutDashboard },
        { href: '/curriculum', label: 'Curriculum', icon: FolderKanban },
        { href: '/timetable', label: 'Timetable', icon: Calendar },
        { href: '/lesson-plans', label: 'Lesson Plans', icon: BookCopy },
        { href: '/attendance', label: 'Attendance', icon: ClipboardCheck },
        { href: '/assessments', label: 'Assessments', icon: FileClock },
        { href: '/library', label: 'Library', icon: Library },
        { href: '/grades', label: 'Grades', icon: BookOpenCheck },
      ],
      nonAcademic: [
        { href: '/students', label: 'Student Information', icon: Users },
        { href: '/communication', label: 'Communication', icon: MessageSquare },
      ]
  },
  student: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/timetable', label: 'Timetable', icon: Calendar },
    { href: '/grades', label: 'My Grades', icon: GraduationCap }
  ],
};

const AdminNav = () => {
    const pathname = usePathname();
    const activeModules = ['/students', '/staff', '/communication', '/attendance', '/dashboard'];

    return (
        <SidebarMenu>
            <SidebarGroup>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard')} tooltip={{ children: 'Dashboard' }}>
                        <Link href="/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarGroup>
            
            <SidebarGroup>
                <SidebarGroupLabel>Administration</SidebarGroupLabel>
                {navItems.admin.administration.map((item) => (
                    <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={{ children: item.label }}>
                            <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Academic</SidebarGroupLabel>
                {navItems.admin.academic.map((item) => {
                    const isModuleActive = activeModules.includes(item.href);
                    return (
                        <SidebarMenuItem key={item.label}>
                            <SidebarMenuButton
                                asChild={isModuleActive}
                                isActive={pathname.startsWith(item.href)}
                                tooltip={{ children: item.label }}
                                disabled={!isModuleActive}
                            >
                                {isModuleActive ? (
                                    <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                ) : (
                                    <div><item.icon /><span>{item.label}</span></div>
                                )}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Finance</SidebarGroupLabel>
                {navItems.admin.finance.map((item) => {
                    const isModuleActive = activeModules.includes(item.href);
                    return (
                        <SidebarMenuItem key={item.label}>
                           <SidebarMenuButton
                                asChild={isModuleActive}
                                isActive={pathname.startsWith(item.href)}
                                tooltip={{ children: item.label }}
                                disabled={!isModuleActive}
                            >
                                {isModuleActive ? (
                                    <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                ) : (
                                    <div><item.icon /><span>{item.label}</span></div>
                                )}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarGroup>
        </SidebarMenu>
    )
}

const TeacherNav = () => {
    const pathname = usePathname();
    const activeTeacherModules = ['/attendance', '/dashboard'];
    return (
        <SidebarMenu>
            <SidebarGroup>
                 <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard')} tooltip={{ children: 'Dashboard' }} disabled>
                        <Link href="/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Academic Modules</SidebarGroupLabel>
                 {navItems.teacher.academic.map((item) => {
                     const isModuleActive = activeTeacherModules.includes(item.href);
                     return (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                asChild={isModuleActive}
                                isActive={pathname.startsWith(item.href)}
                                tooltip={{ children: item.label }}
                                disabled={!isModuleActive}
                            >
                                {isModuleActive ? (
                                    <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                                ) : (
                                    <div><item.icon /><span>{item.label}</span></div>
                                )}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                     )
                 })}
            </SidebarGroup>

            <SidebarGroup>
                <SidebarGroupLabel>Other Modules</SidebarGroupLabel>
                {navItems.teacher.nonAcademic.map((item) => (
                    <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} disabled tooltip={{ children: item.label }}>
                           <div><item.icon /><span>{item.label}</span></div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarGroup>
        </SidebarMenu>
    )
}


const StudentNav = () => {
    const pathname = usePathname();
    return (
        <SidebarMenu>
            {navItems.student.map((item) => (
                <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={{ children: item.label }}>
                        <Link href={item.href}><item.icon /><span>{item.label}</span></Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    )
}

export function MainNav({ role }: { role: Role }) {
  if (role === 'admin') {
      return <AdminNav />;
  }
  if (role === 'teacher') {
      return <TeacherNav />;
  }
  return <StudentNav />;
}
