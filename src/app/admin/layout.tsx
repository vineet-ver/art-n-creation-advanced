import { Plus, Users, Image as ImageIcon, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-soft-cream flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-midnight-black text-soft-cream flex flex-col pt-8">
                <div className="px-6 mb-10">
                    <h2 className="font-heading font-bold text-xl text-white">Admin Panel</h2>
                    <p className="text-xs text-soft-grey mt-1">Art 'n' Creation</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                        <Users className="w-5 h-5" />
                        Enquiries
                    </Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-soft-grey font-medium hover:bg-white/10 hover:text-white transition-colors">
                        <ImageIcon className="w-5 h-5" />
                        Gallery
                    </Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-soft-grey font-medium hover:bg-white/10 hover:text-white transition-colors">
                        <Plus className="w-5 h-5" />
                        Courses
                    </Link>
                    <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-soft-grey font-medium hover:bg-white/10 hover:text-white transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-400 font-medium hover:bg-white/5 transition-colors">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-10">
                {children}
            </main>
        </div>
    );
}
