import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";

export default function Groups() {
    const groups = usePage().props.groups;
    console.log(groups);

    return (
        <AuthenticatedLayout>
            <Head title="Groups" />
        </AuthenticatedLayout>
    );
}
