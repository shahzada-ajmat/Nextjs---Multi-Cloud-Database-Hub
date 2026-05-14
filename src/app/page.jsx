import Link from 'next/link';
import { Database, Zap, Box, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      title: "MongoDB Atlas",
      description: "NoSQL document storage for flexible, high-scale data mapping.",
      href: "/mdbAtlas", // URL ignores the (users) folder
      tech: "NoSQL",
      color: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: <Box size={24} />,
    },
    {
      title: "Neon PostgreSQL",
      description: "Serverless Postgres with branching capabilities and instant scaling.",
      href: "/pgNeon", // URL ignores the (users) folder
      tech: "PostgreSQL",
      color: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: <Zap size={24} />,
    },
    {
      title: "Aiven MySQL",
      description: "Managed MySQL instance for structured inventory and relational data.",
      href: "/mySQLAiven", 
      tech: "MySQL",
      color: "bg-amber-50 text-amber-900 border-amber-200",
      icon: <Database size={24} />,
    },
  ];

  return (
    <main className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-5xl w-full">
        {/* Header Section */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-stone-800 tracking-tight mb-3">
            Database Hub
          </h1>
          <p className="text-stone-500 max-w-lg mx-auto">
            Select a connection to manage your inventory and schema across different cloud providers.
          </p>
        </header>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link 
              key={service.title} 
              href={service.href}
              className="group relative bg-white border border-stone-200 p-8 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-xl mb-6 ${service.color}`}>
                {service.icon}
              </div>
              
              <h2 className="text-xl font-bold text-stone-800 mb-2 group-hover:text-stone-900">
                {service.title}
              </h2>
              
              <p className="text-stone-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 bg-stone-100 px-2 py-1 rounded">
                  {service.tech}
                </span>
                <span className="text-stone-400 group-hover:text-stone-800 transition-colors">
                  <ShieldCheck size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Status Indicator */}
        <footer className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-stone-200/50 rounded-full text-stone-600 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Multi-stack clusters online
          </div>
        </footer>
      </div>
    </main>
  );
}