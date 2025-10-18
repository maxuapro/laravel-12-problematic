// import { testpage } from '@/routes';
// import { type BreadcrumbItem } from '@/types';

import OrgLayout from '@/layouts/org-layout';
import { Head } from '@inertiajs/react';

// const breadcrumbs: BreadcrumbItem[] = [
//     {
//         title: 'Testpage',
//         href: testpage().url,
//     },
// ];

export default function Index({ organisation }: any) {
    return (
        <OrgLayout>
            <Head title="Org Index Page" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div>Org Index Page</div>
                <h1 className="text-2xl font-bold">{organisation.title}</h1>
                <h1>{organisation.email}</h1>
                <h1>{organisation.website}</h1>
            </div>
        </OrgLayout>
    );
}
