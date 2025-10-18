import { Button } from '@/components/ui/button';
import { Card, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        // href: dashboard().url,
        href: dashboard().url,
    },
];

const fakeorgs = [
    {
        id: 1,
        title: 'Org1sdfsdfs fsd fsd sdf',
    },
    {
        id: 2,
        title: 'Org2',
    },
    {
        id: 3,
        title: 'Org3',
    },
    {
        id: 4,
        title: 'Org4',
    },
];

export default function Dashboard({ organisations }: any) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="p-4">
                <h1>Your organisations</h1>
                <Button type="submit" className="">
                    Create new
                </Button>
                <div className="mt-5 flex flex-wrap gap-4">
                    {organisations.map((org: any) => (
                        <Card key={org.id} className="/w-96">
                            <CardHeader>
                                <CardTitle>{org.title}</CardTitle>
                            </CardHeader>
                            <CardFooter className="flex-col gap-2">
                                <Button
                                    type="submit"
                                    onClick={() =>
                                        router.visit(`/org/${org.id}`)
                                    }
                                    className=""
                                >
                                    Open
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
                {/* <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div> */}
            </div>
        </AppLayout>
    );
}
