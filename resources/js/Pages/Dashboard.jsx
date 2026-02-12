import Build from '@/Components/Build';
import DealsPreview from '@/Components/DealsPreview';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const { userBuild, deals, stores } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="min-h-screen flex items-center px-4 py-8 lg:px-16 lg:flex lg:items-center lg:justify-between gap-12">
                
                {/* Left Column: User Build */}
                <div className="flex-1 flex flex-col items-center lg:items-start mb-8 lg:mb-0">
                    <h1 className="text-3xl font-bold mb-4 text-[#e5383b] lg:text-5xl">
                        Your Build
                    </h1>

                    {userBuild ? (
                        <Build
                            cpu={userBuild.cpu}
                            gpu={userBuild.gpu}
                            ram={userBuild.ram}
                            storage={userBuild.storage}
                        />
                    ) : (
                        <p className="text-white text-center lg:text-left">
                            You have not created a build yet.
                        </p>
                    )}

                    <div className="mt-6 flex  sm:flex-row gap-3 lg:flex-row lg:gap-4">
                        <button className="bg-[#e5383b] text-white px-5 py-2 rounded-md hover:bg-[#660708] transition duration-300">
                            Edit Build
                        </button>
                        <button className="border-2 border-[#e5383b] text-white px-5 py-2 rounded-md hover:bg-[#0b090a] transition duration-300">
                            Explore Peripherals
                        </button>
                    </div>
                </div>

                <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:items-start lg:w-1/3 lg:gap-6">
                    <h1 className="text-3xl font-bold mb-4 text-[#e5383b] lg:text-5xl self-center">
                        Latest Deals
                    </h1>
                    <div className="w-full flex justify-center items-center">
                        <DealsPreview deals={deals} stores={stores} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
