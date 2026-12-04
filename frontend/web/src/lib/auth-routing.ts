import type { PlatformUserSession, VerticalType } from '@/services/auth.service';

const VERTICAL_ROUTES: Record<VerticalType, string> = {
    GYM: '/dashboard/gym',
    SCHOOL: '/dashboard/school',
    ECOMMERCE: '/dashboard/ecommerce',
};

export function getDashboardPath(user: Pick<PlatformUserSession, 'vertical' | 'slug'>): string {
    // Update this if you route via dynamic slug paths like `/${user.slug}/dashboard`
    console.log(" USER: ",user);
    console.log("vertical ", user.vertical)
    return VERTICAL_ROUTES[user.vertical] ?? '/dashboard';
}