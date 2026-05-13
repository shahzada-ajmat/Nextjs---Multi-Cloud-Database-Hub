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
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-stone-800">PostgreSQL Inventory</h1>
                    <p className="text-stone-500">Database Engine: <span className="font-mono text-stone-600">Neon (Postgres)</span></p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <section>
                        <UserForm />
                    </section>

                    <section className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
                        <div className="bg-stone-50 border-b border-stone-200 p-4">
                            <h3 className="font-semibold text-stone-700 uppercase text-xs tracking-widest">nextTableOn Records</h3>
                        </div>
                        
                        <div className="divide-y divide-stone-100 max-h-150 overflow-y-auto">
                            {users.length === 0 ? (
                                <div className="p-10 text-center text-stone-400 italic">No entries found.</div>
                            ) : (
                                users.map((user) => (
                                    <div key={user.id} className="p-4 hover:bg-stone-50 transition-colors">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-stone-800">{user.name}</h4>
                                            <span className="text-xs font-mono bg-stone-200 text-stone-700 px-2 py-0.5 rounded">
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