import OrgLayoutTemplate from '@/layouts/app/org-sidebar-layout';
import { type BreadcrumbItem } from '@/types';
import { type ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => (
    <OrgLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
        {children}
    </OrgLayoutTemplate>
);
