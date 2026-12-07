import dynamic from 'next/dynamic';
import { ComponentType } from 'react';

export const TEMPLATE_REGISTRY: Record<string, ComponentType> = {
    gym1: dynamic(() => import('@/components/Templates/gym/template1/main')),
    school1: dynamic(() => import('@/components/Templates/school/template1/main')),
    gym2: dynamic(() => import('@/components/Templates/gym/template2/main')),
    school2: dynamic(() => import('@/components/Templates/school/template2/main')),
    ecommerce1: dynamic(() => import('@/components/Templates/ecommerce/template1/main')),
    // Add up to 100+ templates as single lines:
    // gym2: dynamic(() => import('@/components/Templates/gym/template2/main')),
    // cafe1: dynamic(() => import('@/components/Templates/cafe/template1/main')),
};

// 1. Automatically generate static routes from the registry keys
export async function generateStaticParams() {
    return Object.keys(TEMPLATE_REGISTRY).map((templateId) => ({
        templateId,
    }));
}

// 2. Look up and render the matching template component
export default async function TemplatePage({
    params,
}: {
    params: Promise<{ templateId: string }>;
}) {
    const { templateId } = await params;

    const SelectedTemplate = TEMPLATE_REGISTRY[templateId];

    if (!SelectedTemplate) {
        return (
            <div>
                <h1>Template Not Found</h1>
                <p>No template exists for ID: {templateId}</p>
            </div>
        );
    }

    return <SelectedTemplate />;
}