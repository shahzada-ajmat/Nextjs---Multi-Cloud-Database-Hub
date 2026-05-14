import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import connectDB from '@/lib/mongoDB_Atlas/mongoDBAtlas';
import User from '@/models/mongoDB_Model/mongoDBModel';
import UserForm from './UserForm';

export default async function Page() {
    await connectDB();
    // Fetch users strictly from the nextTableOn collection
    const users = await User.find({}).lean();

    return (
        <main className="p-8 bg-stone-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                
                {/* Stylish Back Button */}
                <div className="mb-8">
                    <Link 
                        href="/" 
                        className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-200 rounded-full text-stone-600 text-sm font-semibold shadow-sm hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-300"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Hub
                    </Link>
                </div>

                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-stone-800 tracking-tight">Inventory Dashboard</h1>
                    <p className="text-stone-500 mt-1">
                        Managing collection: <span className="font-mono text-stone-600 bg-stone-200/50 px-2 py-0.5 rounded text-sm">nextTableOn</span>
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Left Side: The Styled Form */}
                    <section>
                        <UserForm />
                    </section>

                    {/* Right Side: The Data List */}
                    <section className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
                        <div className="bg-stone-50 border-b border-stone-200 p-4">
                            <h3 className="font-semibold text-stone-700 uppercase text-[10px] tracking-[0.2em]">Saved Records</h3>
                        </div>
                        
                        <div className="divide-y divide-stone-100 max-h-[600px] overflow-y-auto">
                            {users.length === 0 ? (
                                <div className="p-12 text-center text-stone-400 italic text-sm">No entries found in MongoDB Atlas.</div>
                            ) : (
                                users.map((user) => (
                                    <div key={user._id.toString()} className="p-5 hover:bg-stone-50 transition-colors cursor-default">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-stone-800">{user.name}</h4>
                                            <span className="text-[10px] font-mono bg-stone-100 text-stone-500 px-2 py-1 rounded-md border border-stone-200">
                                                {user.phone}
                                            </span>
                                        </div>
                                        <p className="text-sm text-stone-500 flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            {user.email}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}