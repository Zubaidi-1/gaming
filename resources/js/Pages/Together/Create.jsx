import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, processing, errors, post } = useForm({
        game_name: "",
        description: "",
        platform: "",
        players_wanted: "",
        scheduled_time: "",
        players_joined: 1,
        is_public: true,
        group_name: "",
    });

    function submit(e) {
        e.preventDefault();
        post(route("together.store"));
    }
    return (
        <AuthenticatedLayout>
            <Head title="Create a Group" />

            <div className="min-h-screen flex items-center justify-center bg-[#0b090a]">
                <form
                    onSubmit={submit}
                    className="w-full max-w-lg sm:max-w-xl bg-[#f5f3f4] rounded-2xl shadow-lg p-8 space-y-6"
                >
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold text-[#e5383b]">
                            Create a Group
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Start a gaming group and invite others to join
                        </p>
                    </div>

                    <div className="space-y-4">
                        <input
                            value={data.group_name}
                            onChange={(e) =>
                                setData("group_name", e.target.value)
                            }
                            type="text"
                            placeholder="Group Name"
                            className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] focus:border-transparent transition"
                        />
                        {errors.group_name && (
                            <div className="text-sm text-[#e5383b]">
                                {errors.group_name}
                            </div>
                        )}
                        <input
                            value={data.game_name}
                            onChange={(e) =>
                                setData("game_name", e.target.value)
                            }
                            type="text"
                            placeholder="Game Name"
                            className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] focus:border-transparent transition"
                        />
                        {errors.game_name && (
                            <div className="text-sm text-[#e5383b]">
                                {errors.game_name}
                            </div>
                        )}

                        <div className="space-y-1">
                            <label className="text-sm text-gray-600 font-medium">
                                Platform
                            </label>
                            <select
                                value={data.platform}
                                onChange={(e) =>
                                    setData("platform", e.target.value)
                                }
                                name="platform"
                                className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] focus:border-transparent transition"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Platform
                                </option>
                                <option value="pc">PC</option>
                                <option value="playstation">PlayStation</option>
                                <option value="xbox">Xbox</option>
                            </select>
                            {errors.platform && (
                                <div className="text-sm text-[#e5383b]">
                                    {errors.platform}
                                </div>
                            )}
                        </div>
                        <textarea
                            placeholder="Description"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                            rows={4}
                            className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] focus:border-transparent transition resize-none"
                        />
                        {errors.description && (
                            <div className="text-sm text-[#e5383b]">
                                {errors.description}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-sm text-gray-600 font-medium">
                                    Current Players
                                </label>
                                <input
                                    value={data.players_joined}
                                    onChange={(e) =>
                                        setData(
                                            "players_joined",
                                            e.target.value,
                                        )
                                    }
                                    type="number"
                                    className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] transition"
                                />
                                {errors.players_joined && (
                                    <div className="text-sm text-[#e5383b]">
                                        {errors.players_joined}
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm text-gray-600 font-medium">
                                    Max Players
                                </label>
                                <input
                                    value={data.players_wanted}
                                    onChange={(e) =>
                                        setData(
                                            "players_wanted",
                                            e.target.value,
                                        )
                                    }
                                    type="number"
                                    placeholder="Max Players"
                                    className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] transition"
                                />
                                {errors.players_wanted && (
                                    <div className="text-sm text-[#e5383b]">
                                        {errors.players_wanted}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm text-gray-600 font-medium">
                                When?
                            </label>
                            <input
                                value={data.scheduled_time}
                                onChange={(e) =>
                                    setData("scheduled_time", e.target.value)
                                }
                                type="datetime-local"
                                className="w-full px-4 py-3 border rounded-xl border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#e5383b] transition"
                            />
                            {errors.scheduled_time && (
                                <div className="text-sm text-[#e5383b]">
                                    {errors.scheduled_time}
                                </div>
                            )}
                        </div>

                        <label className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-xl border border-gray-200 cursor-pointer">
                            <span className="text-gray-700 text-sm">
                                Allow anyone to join
                            </span>
                            <input
                                value={data.is_public}
                                type="checkbox"
                                checked={data.is_public}
                                onChange={(e) =>
                                    setData("is_public", e.target.checked)
                                }
                                className="w-5 h-5 accent-[#e5383b]"
                            />
                            {errors.is_public && (
                                <div className="text-sm text-[#e5383b]">
                                    {errors.is_public}
                                </div>
                            )}
                        </label>

                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-[#e5383b] text-white font-semibold hover:bg-[#d32f2f] transition shadow-md hover:shadow-lg"
                        >
                            Create Group
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
