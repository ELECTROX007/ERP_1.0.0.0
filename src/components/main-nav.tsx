"use client";

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { LayoutDashboard, Users, BookOpenCheck, Calendar, GraduationCap, Briefcase } from 'lucide-react';

type Role = 'admin' | 'teacher' | 'student';

const navItems = {
  all: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/timetable', label: 'Timetable', icon: Calendar },
  ],
  admin: [
    { href: '/students', label: 'Students', icon: Users },
    { href: '/staff', label: 'Staff', icon: Briefcase }
  ],
  teacher: [{ href: '/grades', label: 'Grades', icon: BookOpenCheck }],
  student: [{ href: '/grades', label: 'My Grades', icon: GraduationCap }],
};

export function MainNav({ role }: { role: Role }) {
  const pathname = usePathname();

  const getNavItems = () => {
    let items = [...navItems.all];
    if (role === 'admin') {
      items = [...items, ...navItems.admin];
    }
    if (role === 'teacher') {
      items = [...items, ...navItems.teacher];
    }
    if (role === 'student') {
      items = [...items, ...navItems.student];
    }
    return items;
  };

  const userNavItems = getNavItems();

  return (
    <SidebarMenu>
      {userNavItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            tooltip={{ children: item.label, className: 'bg-primary text-primary-foreground' }}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
