import { AppContent } from '@/components/core/app-content';
import { AppShell } from '@/components/core/app-shell';
import { AppSidebar } from '@/components/core/app-sidebar';
import { AppSidebarHeader } from '@/components/core/app-sidebar-header';
import type { AppLayoutProps } from '@/types';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="overflow-x-hidden">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                {children}
            </AppContent>
        </AppShell>
    );
}
