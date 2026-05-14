import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import sequelizeNeon from '@/lib/pg_Neon/pgNeon';
import UserNeon from '@/models/pg_Model/pgModel';
import UserForm from './UserForm';

export default async function Page() {
    await sequelizeNeon.sync({ alter: true });
    
    // Fetch and format records for React
    const rawUsers = await UserNeon.findAll({
        order: [['createdAt', 'DESC']]
    });
    const users = rawUsers.map(user => user.get({ plain: true }));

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
                    <h1 className="text-3xl font-bold text-stone-800 tracking-tight">PostgreSQL Inventory</h1>
                    <p className="text-stone-500 mt-1">
                        Database Engine: <span className="font-mono text-stone-600 bg-stone-200/50 px-2 py-0.5 rounded text-sm">Neon (Postgres)</span>
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <section>
                        <UserForm />
                    </section>

                    <section className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
                        <div className="bg-stone-50 border-b border-stone-200 p-4">
                            <h3 className="font-semibold text-stone-700 uppercase text-[10px] tracking-[0.2em]">nextTableOn Records</h3>
                        </div>
                        
                        <div className="divide-y divide-stone-100 max-h-[600px] overflow-y-auto">
                            {users.length === 0 ? (
                                <div className="p-12 text-center text-stone-400 italic text-sm">No entries found in the Neon cluster.</div>
                            ) : (
                                users.map((user) => (
                                    <div key={user.id} className="p-5 hover:bg-stone-50 transition-colors cursor-default">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-stone-800">{user.name}</h4>
                                            <span className="text-[10px] font-mono bg-stone-100 text-stone-500 px-2 py-1 rounded-md border border-stone-200">
                                                {user.phone}
                                            </span>
                                        </div>
                                        <p className="text-sm text-stone-500">{user.email}</p>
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