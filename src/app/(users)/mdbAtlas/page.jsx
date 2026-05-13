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
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-stone-800">Inventory Dashboard</h1>
                    <p className="text-stone-500">Managing collection: <span className="font-mono text-stone-600">nextTableOn</span></p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Left Side: The Styled Form */}
                    <section>
                        <UserForm />
                    </section>

                    {/* Right Side: The Data List */}
                    <section className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
                        <div className="bg-stone-50 border-b border-stone-200 p-4">
                            <h3 className="font-semibold text-stone-700 uppercase text-xs tracking-widest">Saved Records</h3>
                        </div>
                        
                        <div className="divide-y divide-stone-100 max-h-150 overflow-y-auto">
                            {users.length === 0 ? (
                                <div className="p-10 text-center text-stone-400 italic">No entries found.</div>
                            ) : (
                                users.map((user) => (
                                    <div key={user._id.toString()} className="p-4 hover:bg-stone-50 transition-colors">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-stone-800">{user.name}</h4>
                                            <span className="text-xs font-mono bg-stone-200 text-stone-700 px-2 py-0.5 rounded">
                                                {user.phone}
                                            </span>
                                        </div>
                                        <p className="text-sm text-stone-500 flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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