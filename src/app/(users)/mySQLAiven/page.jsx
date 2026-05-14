import sequelizeAiven from '@/lib/mySQL_Aiven/mySQLAiven';
import UserAiven from '@/models/mySQL_Model/mySQLModel';
import UserForm from './UserForm';

export default async function Page() {
    let users = [];

    try {
        // Only attempt sync if the connection is actually alive
        await sequelizeAiven.authenticate();
        await sequelizeAiven.sync({ alter: true });

        // Fetch and format records for React
        const rawUsers = await UserAiven.findAll({
            order: [['createdAt', 'DESC']]
        });
        users = rawUsers.map(user => user.get({ plain: true }));
    } catch (err) {
        console.error("Database Connection Failed:", err.message);
        return (
            <div className="p-10 flex flex-col items-center justify-center min-h-screen bg-stone-50 text-center">
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-sm">
                    <h2 className="font-bold text-lg mb-1">Database Connection Error</h2>
                    <p className="text-sm">Please check if your Aiven service has finished rebuilding.</p>
                </div>
            </div>
        );
    }

    return (
        <main className="p-8 bg-stone-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-stone-800">MySQL Inventory</h1>
                    <p className="text-stone-500">Database Engine: <span className="font-mono text-stone-600">Aiven (MySQL)</span></p>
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