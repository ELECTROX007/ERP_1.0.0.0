
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bell, BookOpen, Calendar, GraduationCap, Users } from 'lucide-react';
import { Logo } from '@/components/logo';

const features = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Student Profiles',
    description: 'Comprehensive management of student information from enrollment to graduation.',
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: 'Grade Management',
    description: 'Teachers can easily input and track student grades, viewable by students and admins.',
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: 'Centralized Timetable',
    description: 'A unified schedule for all classes, events, and activities, accessible to everyone.',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Role-Based Access',
    description: 'Secure login for administrators, teachers, and students with tailored permissions.',
  },
];

const announcements = [
  {
    id: '1',
    title: 'Annual Sports Day 2024',
    date: 'October 25, 2024',
    description: 'Get ready for a day of excitement and friendly competition! More details to follow.',
    image: 'https://picsum.photos/seed/announce1/400/250',
    imageHint: 'sports day'
  },
  {
    id: '2',
    title: 'Parent-Teacher Meetings',
    date: 'November 5-7, 2024',
    description: 'An opportunity to discuss student progress. Please book your slots online.',
    image: 'https://picsum.photos/seed/announce2/400/250',
    imageHint: 'meeting'
  },
  {
    id: '3',
    title: 'Science Fair Submissions Open',
    date: 'Deadline: October 30, 2024',
    description: 'We invite all budding scientists to submit their innovative projects.',
    image: 'https://picsum.photos/seed/announce3/400/250',
    imageHint: 'science'
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <Button asChild>
                <Link href="/apply">Apply for Admission</Link>
            </Button>
            <Button asChild variant="secondary">
                <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 text-center md:py-32 flex items-center justify-center">
          <Image
            src="https://picsum.photos/seed/hero-bg/1200/800"
            alt="Hero background"
            fill
            className="object-cover -z-10 opacity-20"
            data-ai-hint="abstract modern"
          />
          <div className="relative z-10 container">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              The Future of School Management
            </h1>
            <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              EduCentral is the all-in-one platform to streamline school operations, foster collaboration, and enhance the learning experience for everyone.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/login">
                  Access Portal
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        <section id="vision" className="bg-card">
          <div className="container grid items-center gap-8 py-20 md:grid-cols-2 md:py-32">
            <div className="space-y-4">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Vision</h2>
              <p className="text-muted-foreground md:text-lg">
                We believe in creating a connected and efficient educational ecosystem. Our vision is to empower schools with the tools they need to reduce administrative overhead, allowing educators to focus on what truly matters: inspiring the next generation of leaders and innovators.
              </p>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-lg shadow-lg md:h-80">
              <Image
                src="https://picsum.photos/seed/vision/600/400"
                alt="School vision"
                fill
                className="object-cover"
                data-ai-hint="school building"
              />
            </div>
          </div>
        </section>

        <section id="features" className="container py-20 md:py-32">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Why EduCentral?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A complete toolkit for a modern educational institution.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="mt-4 font-headline text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="announcements" className="bg-card">
          <div className="container py-20 md:py-32">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Important Announcements</h2>
              <p className="mt-4 text-lg text-muted-foreground">Stay updated with the latest news and events.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {announcements.map((announcement) => (
                <Card key={announcement.id} className="overflow-hidden">
                  <div className="relative h-48 w-full">
                    <Image
                      src={announcement.image}
                      alt={announcement.title}
                      fill
                      className="object-cover"
                      data-ai-hint={announcement.imageHint}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{announcement.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{announcement.date}</p>
                  </CardHeader>
                  <CardContent>
                    <p>{announcement.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Logo />
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              Built for modern schools.
            </p>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} EduCentral. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
