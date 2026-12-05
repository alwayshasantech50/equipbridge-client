import {
    LayoutDashboard,
    CalendarDays,
    Heart,
    UserRound,
    PackagePlus,
    Boxes,
    ClipboardList,
    UsersRound,
    PackageCheck,
} from "lucide-react";

const overview = {
    name: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    color: "text-amber-300",
};

const profile = {
    name: "Profile",
    href: "/dashboard/profile",
    icon: UserRound,
    color: "text-violet-300",
};

export const dashboardNavigation = {
    customer: [
        overview,
        {
            name: "My Bookings",
            href: "/dashboard/my-bookings",
            icon: CalendarDays,
            color: "text-sky-300",
        },
        {
            name: "Favorites",
            href: "/dashboard/favorites",
            icon: Heart,
            color: "text-rose-300",
        },
        profile,
    ],

    owner: [
        overview,
        {
            name: "Add Equipment",
            href: "/dashboard/add-equipment",
            icon: PackagePlus,
            color: "text-emerald-300",
        },
        {
            name: "My Equipment",
            href: "/dashboard/my-equipment",
            icon: Boxes,
            color: "text-sky-300",
        },
        {
            name: "My Equipment Rentals",
            href: "/dashboard/my-rentals",
            icon: ClipboardList,
            color: "text-rose-300",
        },
        profile,
    ],

    admin: [
        overview,
        {
            name: "All Users",
            href: "/dashboard/all-users",
            icon: UsersRound,
            color: "text-sky-300",
        },
        {
            name: "All Equipment",
            href: "/dashboard/equipment",
            icon: PackageCheck,
            color: "text-emerald-300",
        },
        {
            name: "All Rentals",
            href: "/dashboard/all-rentals",
            icon: ClipboardList,
            color: "text-rose-300",
        },
        profile,
    ],
};