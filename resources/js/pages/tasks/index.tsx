import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Task } from '@/types';
// import { tasks } from '@/routes';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';

import { Button, buttonVariants } from '@/components/ui/button';
import { Head, Link, router } from '@inertiajs/react';
// import route from 'ziggy-js';

//* icons
import { X } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Tasks',
        href: '/tasks',
    },
];

export default function Index({ tasks }: { tasks: Task[] }) {
    const deleteTask = (id: number) => {
        if (confirm('Are you sure?')) {
            router.delete(`/tasks/${id}`);
            toast.success('Task deleted');
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />
            <div className="w-full">
                <Link
                    href="/tasks/create"
                    className={buttonVariants({ variant: 'outline' })}
                >
                    Create task
                </Link>
                <Table className="mt-4">
                    <TableHeader>
                        <TableRow>
                            <TableHead>Task</TableHead>
                            <TableHead className="w-[150px] text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>{task.name}</TableCell>
                                <TableCell>
                                    <Link
                                        href={`/tasks/${task.id}/edit`}
                                        className={buttonVariants({
                                            variant: 'outline',
                                            size: 'sm',
                                        })}
                                    >
                                        Edit
                                    </Link>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => deleteTask(task.id)}
                                        className="cursor-pointer"
                                    >
                                        <X />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
