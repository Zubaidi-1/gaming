import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Together() {
    return (
        <AuthenticatedLayout>
            <Head title="Together" />
            <div className="flex flex-col h-screen items-center justify-center">
                <h1 className="text-3xl text-[#e5383b] font-bold lg:text-5xl">
                    Playing alone?
                </h1>
                <h3 className="mt-2 text-[#d3d3d3] lg:text-3xl lg:mt-4">
                    Find some friends to play with!
                </h3>
                <div className="mt-4 flex gap-4 lg:text-xl lg:mt-6">
                    <Link
                        href={route("together.groups")}
                        className="px-4 py-2 lg:py-3 bg-[#e5383b] text-white rounded hover:bg-[#d32f2f] transition duration-300"
                    >
                        Find Players
                    </Link>
                    <Link
                        className="px-4 py-2 lg:py-3  bg-[#d3d3d3] text-[#0b090a] rounded hover:bg-[#d32f2f] transition duration-300"
                        href={route("together.create")}
                    >
                        Create a Group
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
