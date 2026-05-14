import Link from 'next/link';
import { Database, Zap, Box, ChevronRight, Layers } from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      title: "MongoDB Atlas",
      description: "Cloud-native NoSQL document database for flexible JSON-like data modeling and global scale.",
      href: "/mdbAtlas",
      tech: "NoSQL",
      color: "from-emerald-500/20 to-emerald-600/5",
      iconColor: "text-emerald-600",
      icon: <Box size={28} />,
    },
    {
      title: "Neon PostgreSQL",
      description: "Serverless relational database with instant branching and bottomless storage capabilities.",
      href: "/pgNeon",
      tech: "PostgreSQL",
      color: "from-indigo-500/20 to-indigo-600/5",
      iconColor: "text-indigo-600",
      icon: <Zap size={28} />,
    },
    {
      title: "Aiven MySQL",
      description: "High-performance managed MySQL instance optimized for ACID compliance and inventory management.",
      href: "/mySQLAiven",
      tech: "MySQL",
      color: "from-amber-500/20 to-amber-600/5",
      iconColor: "text-amber-700",
      icon: <Database size={28} />,
    },
  ];

  return (
    <main className="min-h-screen bg-[#fdfcfb] relative overflow-hidden flex flex-col items-center justify-center p-6">
      
      {/* Decorative Background Element */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#4b3621 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-stone-200/40 to-transparent blur-3xl -z-10"></div>

      <div className="max-w-6xl w-full z-10">
        {/* Header Section */}
        <header className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-200/50 border border-stone-200 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 mb-4">
            <Layers size={12} /> Unified Infrastructure
          </div>
          <h1 className="text-5xl font-black text-stone-900 tracking-tight mb-4">
            Database <span className="text-stone-400 font-light">Hub</span>
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
            A centralized dashboard to manage multi-cloud database environments for the <span className="text-stone-800 font-medium">Billin.in</span> ecosystem.
          </p>
        </header>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link 
              key={service.title} 
              href={service.href}
              className="group relative flex flex-col bg-white border border-stone-200 p-8 rounded-[2rem] shadow-sm hover:shadow-2xl hover:border-stone-800 transition-all duration-500 ease-out"
            >
              {/* Gradient Corner Detail */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className={`inline-flex p-4 rounded-2xl mb-8 bg-stone-100 ${service.iconColor} group-hover:bg-stone-900 group-hover:text-white transition-colors duration-300 w-fit`}>
                {service.icon}
              </div>
              
              <h2 className="text-2xl font-bold text-stone-800 mb-3">
                {service.title}
              </h2>
              
              <p className="text-stone-500 text-sm leading-relaxed mb-10 flex-grow">
                {service.description}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-stone-100">
                <span className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-hover:text-stone-600 transition-colors">
                  {service.tech}
                </span>
                
                <div className="flex items-center gap-1 text-sm font-bold text-stone-800 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  Connect <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Dynamic Footer */}
        <footer className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-stone-200 rounded-full shadow-sm">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-stone-600 text-xs font-bold uppercase tracking-widest">
              Aiven & Neon Clusters: Operational
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}