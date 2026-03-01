import React from 'react';
import { motion } from 'motion/react';
import { Truck, Shield, BarChart3, Clock, ArrowRight, CheckCircle2, Globe, Zap, Users } from 'lucide-react';

export const LandingPage = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900 uppercase">LogiTrack <span className="text-indigo-600">Pro</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Fonctionnalités</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Tarifs</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">À propos</a>
          </div>
          <button 
            onClick={onGetStarted}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-full font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
          >
            Se connecter
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-4 h-4" />
              La logistique du futur est ici
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
              Gérez votre flotte <br />
              <span className="text-indigo-600">sans effort.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 max-w-lg">
              Optimisez vos trajets, suivez vos chauffeurs et gérez vos transactions en temps réel avec la plateforme logistique la plus intuitive du marché.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={onGetStarted}
                className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                Commencer gratuitement
                <ArrowRight className="w-6 h-6" />
              </button>
              <div className="flex -space-x-3 items-center">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <span className="ml-4 text-sm font-bold text-slate-400">+500 entreprises</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-indigo-600/10 rounded-[40px] blur-3xl"></div>
            <div className="relative bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800" 
                alt="Dashboard Preview" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6 uppercase">Tout ce dont vous avez besoin pour <span className="text-indigo-600">réussir</span></h2>
            <p className="text-lg text-slate-500">Une suite complète d'outils conçus pour simplifier votre quotidien et booster votre rentabilité.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BarChart3, title: "Analyses Précises", desc: "Suivez vos revenus et bénéfices avec des graphiques interactifs et détaillés." },
              { icon: Shield, title: "Sécurité Totale", desc: "Vos données sont chiffrées et sécurisées avec les standards les plus élevés." },
              { icon: Clock, title: "Temps Réel", desc: "Mises à jour instantanées pour toutes vos transactions et mouvements de flotte." },
              { icon: Users, title: "Gestion d'Équipe", desc: "Gérez vos chauffeurs et clients avec une simplicité déconcertante." },
              { icon: Globe, title: "Accès Partout", desc: "Plateforme cloud accessible depuis n'importe quel appareil, n'importe où." },
              { icon: CheckCircle2, title: "Conformité", desc: "Générez des rapports conformes aux normes de transport en un clic." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8">
                  <f.icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-tight">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-indigo-600 rounded-[48px] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-200">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white leading-[0.95] tracking-tighter mb-10 relative z-10 uppercase">
              Prêt à transformer <br /> votre logistique ?
            </h2>
            <button 
              onClick={onGetStarted}
              className="px-12 py-6 bg-white text-indigo-600 rounded-2xl font-black text-xl shadow-xl hover:bg-slate-50 transition-all active:scale-95 relative z-10"
            >
              Démarrer l'essai gratuit
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900 uppercase">LogiTrack</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">© 2026 LogiTrack Pro. Tous droits réservés.</p>
          <div className="flex items-center gap-6 text-sm font-bold text-slate-400">
            <a href="#" className="hover:text-indigo-600 transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
