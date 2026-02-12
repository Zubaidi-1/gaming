import { Head, Link } from "@inertiajs/react";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="bg-[#0b090a] min-h-screen flex flex-col justify-center items-center gap-4 lg:flex-row lg:justify-around ">
                <div className=" flex flex-col items-center gap-6 ">
                    <h1 className="text-[#ba181b] text-4xl font-bold lg:text-5xl lg:self-start">
                        JoGamers{" "}
                    </h1>
                    <h3 className="text-[#edf2f4] text-center lg:text-xl">
                        Play with others, discover new games and get best deals!
                    </h3>
                    <div className="flex gap-4 text-xl lg:self-start">
                        <Link
                            href={"/login"}
                            className="bg-[#edf2f4] text-[#2b2d42] px-4 py-2 rounded hover:bg-[#9d0208] hover:text-white transition"
                        >
                            Login
                        </Link>
                        {
                            <Link
                                href="/register"
                                className="bg-[#ba181b] text-white px-4 py-2 rounded hover:bg-[#9d0208] transition"
                            >
                                Register
                            </Link>
                        }
                    </div>
                </div>
                <div className="hidden lg:flex lg:items-center lg:max-w-lg lg:flex-col lg:gap-6">
                    <h1 className="text-[#ba181b]  font-bold mb-4 text-5xl self-start">
                        The PC Builder
                    </h1>
                    <p className="text-[#edf2f4]">
                        Build your perfect gaming pc with our custom pc builder!
                        Choose from a wide range of components and create your
                        dream gaming rig today.{" "}
                        <span className="text-[#ba181b] font-bold">
                            Powered by City Center.
                        </span>
                    </p>
                    <button className="bg-[#ba181b] text-white px-4 py-2 rounded hover:bg-[#9d0208] transition self-start">
                        Build Now
                    </button>
                </div>
            </div>
        </>
    );
}
