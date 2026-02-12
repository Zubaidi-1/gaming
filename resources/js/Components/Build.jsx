export default function Build({cpu, gpu, ram, storage}) {
    return (
        <div className="bg-[#ffffff] shadow-md rounded-lg p-6 w-full max-w-md lg:text-xl">
            <ul className="space-y-2">
                <li>
                    <span className="font-semibold text-[#0b090a]">CPU:</span> {cpu} 
                </li>
                <li>
                    <span className="font-semibold text-[#0b090a]">GPU:</span> {gpu}
                </li>
                <li>
                    <span className="font-semibold text-[#0b090a]">RAM:</span> {ram}
                </li>
                <li>
                    <span className="font-semibold text-[#0b090a]">Storage:</span> {storage}
                </li>
            </ul>
        </div>
    );
}