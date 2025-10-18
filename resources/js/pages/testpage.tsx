import AppLayout from '@/layouts/app-layout';
import { testpage } from '@/routes';
import { type BreadcrumbItem } from '@/types';

import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Testpage',
        href: testpage().url,
    },
];

export default function Testpage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Testpage" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div>testpage</div>
            </div>
        </AppLayout>
    );
}
