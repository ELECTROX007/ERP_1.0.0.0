
"use client";

import { useMemo, useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MoreHorizontal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { AddBookDialog } from './add-book-dialog';

export function CatalogManagement() {
    const { books, bookIssuances, loading, addBook } = useApp();
    const [search, setSearch] = useState('');
    const [subjectFilter, setSubjectFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredBooks = useMemo(() => {
        return books
            .map(book => {
                const issuedCount = bookIssuances.filter(i => i.bookId === book.id).length;
                const availableCount = book.totalCopies - issuedCount;
                const status = availableCount > 0 ? 'Available' : 'Issued';
                return { ...book, availableCount, status };
            })
            .filter(book => {
                const searchLower = search.toLowerCase();
                const subjectMatch = subjectFilter === 'All' || book.subject === subjectFilter;
                const statusMatch = statusFilter === 'All' || book.status === statusFilter;
                const searchMatch = !search || 
                                    book.title.toLowerCase().includes(searchLower) ||
                                    book.author.toLowerCase().includes(searchLower) ||
                                    book.isbn.toLowerCase().includes(searchLower);

                return subjectMatch && statusMatch && searchMatch;
            });
    }, [books, bookIssuances, search, subjectFilter, statusFilter]);

    const subjects = useMemo(() => ['All', ...Array.from(new Set(books.map(b => b.subject)))], [books]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Book Inventory Catalog</CardTitle>
                <CardDescription>Manage all bibliographic and digital resources in the library.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by title, author, ISBN..." 
                            className="pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Subject" />
                        </SelectTrigger>
                        <SelectContent>
                            {subjects.map((s, i) => <SelectItem key={`${s}-${i}`} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="All">All Statuses</SelectItem>
                            <SelectItem value="Available">Available</SelectItem>
                            <SelectItem value="Issued">Issued</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="ml-auto">
                        <AddBookDialog onSave={addBook} />
                    </div>
                </div>

                {loading.books || loading.issuances ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Book ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Author</TableHead>
                                <TableHead>Available</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredBooks.map(book => (
                                <TableRow key={book.id}>
                                    <TableCell className="font-mono">{book.id}</TableCell>
                                    <TableCell className="font-medium">{book.title}</TableCell>
                                    <TableCell>{book.author}</TableCell>
                                    <TableCell>{book.availableCount} / {book.totalCopies}</TableCell>
                                    <TableCell><Badge variant={book.status === 'Available' ? 'secondary' : 'outline'}>{book.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
