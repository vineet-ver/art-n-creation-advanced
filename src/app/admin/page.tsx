import { connectDB } from '@/lib/mongodb';
import { DemoRequest } from '@/models/DemoRequest';
import { Search } from 'lucide-react';

// Force dynamic rendering since we are fetching from DB
export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
    await connectDB();
    // Fetch latest demo requests from mongodb, typed as any to resolve strict Mode lean interface issues
    const rawRequests = await DemoRequest.find().sort({ createdAt: -1 }).lean().exec();
    const requests = JSON.parse(JSON.stringify(rawRequests));

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-midnight-black">Demo Enquiries</h1>
                    <p className="text-midnight-black/60 mt-1">Manage new student requests for demo classes.</p>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-midnight-black/40" />
                    <input
                        type="text"
                        placeholder="Search details..."
                        className="pl-10 pr-4 py-2 border border-soft-grey rounded-lg bg-white outline-none focus:border-deep-purple transition-colors"
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-soft-grey overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-soft-cream/50 text-midnight-black font-semibold border-b border-soft-grey text-sm">
                            <th className="p-4">Name</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Interest</th>
                            <th className="p-4">Child Age</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-soft-grey">
                        {requests.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-midnight-black/50">
                                    No demo requests found.
                                </td>
                            </tr>
                        ) : (
                            requests.map((req: any) => (
                                <tr key={req._id} className="hover:bg-soft-cream/30 transition-colors">
                                    <td className="p-4 font-medium text-midnight-black">{req.name}</td>
                                    <td className="p-4 text-midnight-black/80">{req.phone}</td>
                                    <td className="p-4 text-midnight-black/80 capitalize">
                                        {req.interest.replace('-', ' ')}
                                    </td>
                                    <td className="p-4 text-midnight-black/80">{req.age || 'Not Specified'}</td>
                                    <td className="p-4 text-midnight-black/80">
                                        {new Date(req.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-block px-3 py-1 bg-paint-yellow/20 text-yellow-700 font-semibold text-xs rounded-full">
                                            {req.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
