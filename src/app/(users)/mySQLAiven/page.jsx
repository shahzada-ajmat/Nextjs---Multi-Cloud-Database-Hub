import Link from 'next/link';
import { ArrowLeft } from 'lucide-react'; // Assuming you're using lucide-react icons
import sequelizeAiven from '@/lib/mySQL_Aiven/mySQLAiven';
import UserAiven from '@/models/mySQL_Model/mySQLModel';
import UserForm from './UserForm';

export default async function Page() {
    let users = [];

    try {
        await sequelizeAiven.authenticate();
        await sequelizeAiven.sync({ alter: true });

        const rawUsers = await UserAiven.findAll({
            order: [['createdAt', 'DESC']]
        });
        users = rawUsers.map(user => user.get({ plain: true }));
    } catch (err) {
        console.error("Database Connection Failed:", err.message);
        return (
            <div className="p-10 flex flex-col items-center justify-center min-h-screen bg-stone-50 text-center">
                {/* Stylish Back Button for Error State */}
                <Link 
                    href="/" 
                    className="group mb-8 flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-200 rounded-full text-stone-600 text-sm font-semibold shadow-sm hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-all duration-300"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Database Hub
                </Link>

                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-sm max-w-md">
                    <h2 className="font-bold text-lg mb-1">Service Unavailable</h2>
                    <p className="text-sm">The Aiven database is currently initializing. Please try again in a few minutes.</p>
                </div>
            </div>
        );
    }

    return (
        <main className="p-8 bg-stone-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                {/* Stylish Back Button for Main View */}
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
                    <h1 className="text-3xl font-bold text-stone-800 tracking-tight">MySQL Inventory</h1>
                    <p className="text-stone-500 mt-1">
                        Active Database: <span className="font-mono text-stone-600 bg-stone-200/50 px-2 py-0.5 rounded text-sm">Aiven (MySQL)</span>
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
                                <div className="p-12 text-center text-stone-400 italic text-sm">No entries found in the Aiven cluster.</div>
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