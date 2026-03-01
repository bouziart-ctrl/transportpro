import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Truck, 
  Settings, 
  Moon, 
  LogOut, 
  ChevronRight,
  Wallet,
  TrendingUp,
  CreditCard,
  MapPin,
  Bell,
  Search,
  User,
  MoreVertical,
  Filter,
  Download,
  Plus,
  X,
  Calendar,
  FileText,
  ArrowRight,
  Edit,
  Trash2,
  Menu,
  ChevronLeft
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from './lib/utils';
import { supabase } from './lib/supabase';
import { Auth } from './components/Auth';
import { LandingPage } from './components/LandingPage';

const financialData = [
  { name: 'Jan', revenu: 4000, benefice: 2400 },
  { name: 'Feb', revenu: 3000, benefice: 1398 },
  { name: 'Mar', revenu: 2000, benefice: 9800 },
  { name: 'Apr', revenu: 2780, benefice: 3908 },
  { name: 'May', revenu: 1890, benefice: 4800 },
  { name: 'Jun', revenu: 2390, benefice: 3800 },
  { name: 'Jul', revenu: 3490, benefice: 4300 },
];

const expenseData = [
  { name: 'Carburant', value: 45, color: '#6366f1' },
  { name: 'Maintenance', value: 25, color: '#f43f5e' },
  { name: 'Salaires', value: 30, color: '#f59e0b' },
];

const transactionsData = [
  { 
    id: 1, 
    date: '2026-02-28', 
    chauffeur: 'Yassine Mansouri', 
    immat: 'AA-123-BB', 
    bonNo: 'BN-001', 
    client: 'Entreprise ABC', 
    designation: 'Transport de Gravier', 
    trajet: 'Casablanca → Rabat', 
    prixHT: 1500, 
    tva: 20, 
    totalTTC: 1800 
  },
  { 
    id: 2, 
    date: '2026-02-27', 
    chauffeur: 'Omar Idrissi', 
    immat: 'CC-456-DD', 
    bonNo: 'BN-002', 
    client: 'Logistique Express', 
    designation: 'Livraison Marchandise', 
    trajet: 'Tanger → Kenitra', 
    prixHT: 2200, 
    tva: 20, 
    totalTTC: 2640 
  },
  { 
    id: 3, 
    date: '2026-02-25', 
    chauffeur: 'Hassan Amrani', 
    immat: 'EE-789-FF', 
    bonNo: 'BN-003', 
    client: 'Global Trade', 
    designation: 'Produits Chimiques', 
    trajet: 'Agadir → Marrakech', 
    prixHT: 3500, 
    tva: 20, 
    totalTTC: 4200 
  },
];

const driverTransactionsData = [
  {
    id: 1,
    date: '2026-02-28',
    chauffeur: 'Yassine Mansouri',
    client: 'Entreprise ABC',
    designation: 'Transport de Gravier',
    vente: 1800,
    paiement: 1500,
    frais: 200,
    encaissement: 100,
    benefice: 1600
  },
  {
    id: 2,
    date: '2026-02-27',
    chauffeur: 'Omar Idrissi',
    client: 'Logistique Express',
    designation: 'Livraison Marchandise',
    vente: 2640,
    paiement: 2000,
    frais: 300,
    encaissement: 340,
    benefice: 2340
  },
  {
    id: 3,
    date: '2026-02-25',
    chauffeur: 'Hassan Amrani',
    client: 'Global Trade',
    designation: 'Produits Chimiques',
    vente: 4200,
    paiement: 3500,
    frais: 500,
    encaissement: 200,
    benefice: 3700
  }
];

const clientsData = [
  { id: 1, name: 'Entreprise ABC', contact: 'Ahmed Alami', status: 'Actif', revenue: '12,500 DH', lastTrip: '2024-02-25' },
  { id: 2, name: 'Logistique Express', contact: 'Sara Benani', status: 'Actif', revenue: '8,200 DH', lastTrip: '2024-02-24' },
  { id: 3, name: 'Global Trade', contact: 'Karim Tazi', status: 'Inactif', revenue: '0 DH', lastTrip: '2023-12-15' },
];

const driversData = [
  { id: 1, name: 'Yassine Mansouri', license: 'B/C/D', status: 'En route', vehicle: 'Volvo FH16', rating: 4.8 },
  { id: 2, name: 'Omar Idrissi', license: 'B/C', status: 'Disponible', vehicle: 'Mercedes Actros', rating: 4.9 },
  { id: 3, name: 'Hassan Amrani', license: 'B/C', status: 'Repos', vehicle: 'Scania R500', rating: 4.7 },
];

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon: Icon, label, active, onClick }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg group",
      active 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    )}
  >
    <Icon className={cn("w-5 h-5 mr-3", active ? "text-white" : "text-slate-400 group-hover:text-slate-900")} />
    {label}
  </button>
);

const SidebarSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-6">
    <h3 className="px-4 mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
      {title}
    </h3>
    <div className="space-y-1">
      {children}
    </div>
  </div>
);

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState(transactionsData);
  const [driverTransactions, setDriverTransactions] = useState(driverTransactionsData);
  const [clients, setClients] = useState(clientsData);
  const [drivers, setDrivers] = useState(driversData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDriverModalOpen, setIsDriverModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isDriverDataModalOpen, setIsDriverDataModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);
  const [editingDriver, setEditingDriver] = useState<any>(null);
  const [editingTransaction, setEditingTransaction] = useState<any>(null);
  const [editingDriverTransaction, setEditingDriverTransaction] = useState<any>(null);
  const [itemToDelete, setItemToDelete] = useState<{ item: any, type: 'clients' | 'drivers' | 'client-tx' | 'driver-tx' } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchData = async () => {
    if (!session?.user?.id) return;
    setIsLoading(true);
    try {
      const [
        { data: clientsData, error: clientsError },
        { data: driversData, error: driversError },
        { data: clientTxData, error: clientTxError },
        { data: driverTxData, error: driverTxError }
      ] = await Promise.all([
        supabase.from('clients').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
        supabase.from('drivers').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
        supabase.from('client_transactions').select('*').eq('user_id', session.user.id).order('date', { ascending: false }),
        supabase.from('driver_transactions').select('*').eq('user_id', session.user.id).order('date', { ascending: false })
      ]);

      if (clientsError) throw clientsError;
      if (driversError) throw driversError;
      if (clientTxError) throw clientTxError;
      if (driverTxError) throw driverTxError;

      if (clientsData) setClients(clientsData);
      if (driversData) setDrivers(driversData);
      if (clientTxData) setTransactions(clientTxData.map(tx => ({
        ...tx,
        prixHT: Number(tx.prix_ht),
        totalTTC: Number(tx.total_ttc),
        bonNo: tx.bon_no
      })));
      if (driverTxData) setDriverTransactions(driverTxData.map(tx => ({
        ...tx,
        vente: Number(tx.vente),
        paiement: Number(tx.paiement),
        frais: Number(tx.frais),
        encaissement: Number(tx.encaissement),
        benefice: Number(tx.benefice)
      })));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (session) {
      fetchData();
    }
  }, [session]);

  useEffect(() => {
    // Keep the loading animation for tab switches
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Derived data: Update clients with real transaction data
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const enrichedClients = clients.map(client => {
    const clientTx = transactions.filter(tx => tx.client === client.name);
    const totalRevenue = clientTx.reduce((acc, tx) => acc + (tx.totalTTC || 0), 0);
    const lastTrip = clientTx.length > 0 
      ? clientTx.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date 
      : 'Aucun';
    
    return {
      ...client,
      revenue: `${totalRevenue.toLocaleString()} DH`,
      lastTrip
    };
  });

  // Derived data: Update drivers with real transaction data
  const enrichedDrivers = drivers.map(driver => {
    const driverTx = driverTransactions.filter(tx => tx.chauffeur === driver.name);
    const totalTrips = driverTx.length;
    const lastTrip = driverTx.length > 0 
      ? driverTx.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date 
      : 'Aucun';
    
    return {
      ...driver,
      trips: totalTrips,
      lastTrip
    };
  });

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const { item, type } = itemToDelete;
    
    try {
      let table = '';
      if (type === 'clients') table = 'clients';
      else if (type === 'drivers') table = 'drivers';
      else if (type === 'client-tx') table = 'client_transactions';
      else if (type === 'driver-tx') table = 'driver_transactions';

      const { error } = await supabase.from(table).delete().eq('id', item.id).eq('user_id', session.user.id);
      if (error) throw error;

      if (type === 'clients') {
        setClients(clients.filter(c => c.id !== item.id));
      } else if (type === 'drivers') {
        setDrivers(drivers.filter(d => d.id !== item.id));
      } else if (type === 'client-tx') {
        setTransactions(transactions.filter(t => t.id !== item.id));
      } else if (type === 'driver-tx') {
        setDriverTransactions(driverTransactions.filter(t => t.id !== item.id));
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Erreur lors de la suppression');
    }
    
    setItemToDelete(null);
  };

  if (!session) {
    if (showAuth) {
      return <Auth />;
    }
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 flex flex-col z-50 transition-transform duration-300 transform lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-indigo-100">
              <Truck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">TransportPro</h1>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Manager</p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 lg:hidden"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 overflow-y-auto">
          <SidebarSection title="Menu Principal">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Tableau de bord" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <SidebarItem 
              icon={Users} 
              label="Suivi Clients" 
              active={activeTab === 'clients-tracking'} 
              onClick={() => setActiveTab('clients-tracking')} 
            />
            <SidebarItem 
              icon={Truck} 
              label="Suivi Chauffeurs" 
              active={activeTab === 'drivers-tracking'} 
              onClick={() => setActiveTab('drivers-tracking')} 
            />
          </SidebarSection>

          <SidebarSection title="Gestion Données">
            <SidebarItem 
              icon={Users} 
              label="Clients" 
              active={activeTab === 'clients'} 
              onClick={() => setActiveTab('clients')} 
            />
            <SidebarItem 
              icon={Truck} 
              label="Chauffeurs" 
              active={activeTab === 'drivers'} 
              onClick={() => setActiveTab('drivers')} 
            />
          </SidebarSection>

          <SidebarSection title="Système">
            <SidebarItem 
              icon={Settings} 
              label="Paramètres" 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
            <SidebarItem 
              icon={Moon} 
              label="Mode Sombre" 
            />
            <SidebarItem 
              icon={LogOut} 
              label="Déconnexion" 
              onClick={() => supabase.auth.signOut()}
            />
          </SidebarSection>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center text-slate-500 text-sm font-medium">
              <span className="hidden sm:inline">
                {activeTab === 'dashboard' && 'Tableau de Bord'}
                {activeTab === 'clients-tracking' && 'Suivi Transactions Clients'}
                {activeTab === 'drivers-tracking' && 'Suivi Transactions Chauffeurs'}
                {activeTab === 'clients' && 'Gestion Clients'}
                {activeTab === 'drivers' && 'Gestion Chauffeurs'}
                {activeTab === 'settings' && 'Paramètres'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-6">
            <div className="relative hidden md:block">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 w-48 lg:w-64 transition-all"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center space-x-3 sm:pl-6 sm:border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{session?.user?.email?.split('@')[0] || 'Utilisateur'}</p>
                <p className="text-xs text-slate-500">{session?.user?.email}</p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold uppercase">
                {session?.user?.email?.[0] || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-50/50 backdrop-blur-[2px] z-50">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-500 font-medium animate-pulse">Chargement des données...</p>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView 
                  transactions={transactions} 
                  driverTransactions={driverTransactions} 
                />
              )}
              {activeTab === 'clients-tracking' && (
                <ClientTransactionsView 
                  transactions={transactions} 
                  onAdd={() => {
                    setEditingTransaction(null);
                    setIsModalOpen(true);
                  }} 
                  onEdit={(tx) => {
                    setEditingTransaction(tx);
                    setIsModalOpen(true);
                  }}
                  onDelete={(tx) => setItemToDelete({ item: tx, type: 'client-tx' })}
                  clients={clients}
                  drivers={drivers}
                />
              )}
              {activeTab === 'drivers-tracking' && (
                <DriverTransactionsView 
                  transactions={driverTransactions} 
                  onAdd={() => {
                    setEditingDriverTransaction(null);
                    setIsDriverModalOpen(true);
                  }} 
                  onEdit={(tx) => {
                    setEditingDriverTransaction(tx);
                    setIsDriverModalOpen(true);
                  }}
                  onDelete={(tx) => setItemToDelete({ item: tx, type: 'driver-tx' })}
                  drivers={drivers}
                  clients={clients}
                />
              )}
              {activeTab === 'clients' && (
                <DataView 
                  title="Gestion Clients" 
                  data={enrichedClients} 
                  type="clients" 
                  onAdd={() => {
                    setEditingClient(null);
                    setIsClientModalOpen(true);
                  }}
                  onEdit={(client) => {
                    setEditingClient(client);
                    setIsClientModalOpen(true);
                  }}
                  onDelete={(client) => setItemToDelete({ item: client, type: 'clients' })}
                />
              )}
              {activeTab === 'drivers' && (
                <DataView 
                  title="Gestion Chauffeurs" 
                  data={enrichedDrivers} 
                  type="drivers" 
                  onAdd={() => {
                    setEditingDriver(null);
                    setIsDriverDataModalOpen(true);
                  }}
                  onEdit={(driver) => {
                    setEditingDriver(driver);
                    setIsDriverDataModalOpen(true);
                  }}
                  onDelete={(driver) => setItemToDelete({ item: driver, type: 'drivers' })}
                />
              )}
              {activeTab === 'settings' && <SettingsView />}
            </>
          )}
        </div>
      </main>

      {/* Modals */}
      {isModalOpen && (
        <TransactionModal 
          onClose={() => {
            setIsModalOpen(false);
            setEditingTransaction(null);
          }} 
          onSave={async (newTx) => {
            try {
              const payload = {
                date: newTx.date,
                chauffeur: newTx.chauffeur,
                immat: newTx.immat,
                bon_no: newTx.bonNo,
                client: newTx.client,
                designation: newTx.designation,
                trajet: newTx.trajet,
                prix_ht: newTx.prixHT,
                tva: newTx.tva,
                total_ttc: newTx.totalTTC,
                user_id: session.user.id
              };

              if (editingTransaction) {
                const { data, error } = await supabase
                  .from('client_transactions')
                  .update(payload)
                  .eq('id', editingTransaction.id)
                  .eq('user_id', session.user.id)
                  .select()
                  .single();
                
                if (error) throw error;
                setTransactions(transactions.map(t => t.id === editingTransaction.id ? { ...data, bonNo: data.bon_no, prixHT: Number(data.prix_ht), totalTTC: Number(data.total_ttc) } : t));
              } else {
                const { data, error } = await supabase
                  .from('client_transactions')
                  .insert([payload])
                  .select()
                  .single();
                
                if (error) throw error;
                setTransactions([{ ...data, bonNo: data.bon_no, prixHT: Number(data.prix_ht), totalTTC: Number(data.total_ttc) }, ...transactions]);
              }
              setIsModalOpen(false);
              setEditingTransaction(null);
            } catch (error) {
              console.error('Error saving transaction:', error);
              alert('Erreur lors de l\'enregistrement');
            }
          }}
          clients={clients}
          drivers={drivers}
          initialData={editingTransaction}
        />
      )}
      {isDriverModalOpen && (
        <DriverTransactionModal 
          onClose={() => {
            setIsDriverModalOpen(false);
            setEditingDriverTransaction(null);
          }} 
          onSave={async (newTx) => {
            try {
              const payload = {
                date: newTx.date,
                chauffeur: newTx.chauffeur,
                client: newTx.client,
                designation: newTx.designation,
                vente: newTx.vente,
                paiement: newTx.paiement,
                frais: newTx.frais,
                encaissement: newTx.encaissement,
                benefice: newTx.benefice,
                user_id: session.user.id
              };

              if (editingDriverTransaction) {
                const { data, error } = await supabase
                  .from('driver_transactions')
                  .update(payload)
                  .eq('id', editingDriverTransaction.id)
                  .eq('user_id', session.user.id)
                  .select()
                  .single();
                
                if (error) throw error;
                setDriverTransactions(driverTransactions.map(t => t.id === editingDriverTransaction.id ? { 
                  ...data, 
                  vente: Number(data.vente),
                  paiement: Number(data.paiement),
                  frais: Number(data.frais),
                  encaissement: Number(data.encaissement),
                  benefice: Number(data.benefice)
                } : t));
              } else {
                const { data, error } = await supabase
                  .from('driver_transactions')
                  .insert([payload])
                  .select()
                  .single();
                
                if (error) throw error;
                setDriverTransactions([{ 
                  ...data, 
                  vente: Number(data.vente),
                  paiement: Number(data.paiement),
                  frais: Number(data.frais),
                  encaissement: Number(data.encaissement),
                  benefice: Number(data.benefice)
                }, ...driverTransactions]);
              }
              setIsDriverModalOpen(false);
              setEditingDriverTransaction(null);
            } catch (error) {
              console.error('Error saving driver transaction:', error);
              alert('Erreur lors de l\'enregistrement');
            }
          }}
          drivers={drivers}
          clients={clients}
          initialData={editingDriverTransaction}
        />
      )}
      {isClientModalOpen && (
        <ClientModal 
          onClose={() => {
            setIsClientModalOpen(false);
            setEditingClient(null);
          }} 
          onSave={async (newClient) => {
            try {
              const payload = {
                name: newClient.name,
                contact: newClient.contact,
                status: newClient.status,
                user_id: session.user.id
              };

              if (editingClient) {
                const { data, error } = await supabase
                  .from('clients')
                  .update(payload)
                  .eq('id', editingClient.id)
                  .eq('user_id', session.user.id)
                  .select()
                  .single();
                
                if (error) throw error;
                setClients(clients.map(c => c.id === editingClient.id ? data : c));
              } else {
                const { data, error } = await supabase
                  .from('clients')
                  .insert([payload])
                  .select()
                  .single();
                
                if (error) throw error;
                setClients([data, ...clients]);
              }
              setIsClientModalOpen(false);
              setEditingClient(null);
            } catch (error) {
              console.error('Error saving client:', error);
              alert('Erreur lors de l\'enregistrement');
            }
          }}
          initialData={editingClient}
        />
      )}
      {isDriverDataModalOpen && (
        <DriverModal 
          onClose={() => {
            setIsDriverDataModalOpen(false);
            setEditingDriver(null);
          }} 
          onSave={async (newDriver) => {
            try {
              const payload = {
                name: newDriver.name,
                license: newDriver.license,
                status: newDriver.status,
                vehicle: newDriver.vehicle,
                rating: newDriver.rating,
                user_id: session.user.id
              };

              if (editingDriver) {
                const { data, error } = await supabase
                  .from('drivers')
                  .update(payload)
                  .eq('id', editingDriver.id)
                  .eq('user_id', session.user.id)
                  .select()
                  .single();
                
                if (error) throw error;
                setDrivers(drivers.map(d => d.id === editingDriver.id ? data : d));
              } else {
                const { data, error } = await supabase
                  .from('drivers')
                  .insert([payload])
                  .select()
                  .single();
                
                if (error) throw error;
                setDrivers([data, ...drivers]);
              }
              setIsDriverDataModalOpen(false);
              setEditingDriver(null);
            } catch (error) {
              console.error('Error saving driver:', error);
              alert('Erreur lors de l\'enregistrement');
            }
          }}
          initialData={editingDriver}
        />
      )}
      {itemToDelete && (
        <DeleteConfirmationModal 
          title={itemToDelete.item.name}
          onClose={() => setItemToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}

function DashboardView({ transactions, driverTransactions }: { transactions: any[], driverTransactions: any[] }) {
  const [period, setPeriod] = useState('30');

  const filterByPeriod = (data: any[]) => {
    const now = new Date('2026-02-28');
    const cutoff = new Date(now);
    
    if (period === '1') cutoff.setHours(0, 0, 0, 0);
    else if (period === '7') cutoff.setDate(now.getDate() - 7);
    else if (period === '30') cutoff.setDate(now.getDate() - 30);
    else if (period === '365') cutoff.setFullYear(now.getFullYear() - 1);
    else return data;

    return data.filter(item => new Date(item.date) >= cutoff);
  };

  const filteredClientTx = filterByPeriod(transactions);
  const filteredDriverTx = filterByPeriod(driverTransactions);

  const totalRevenue = filteredClientTx.reduce((acc, tx) => acc + (tx.totalTTC || 0), 0);
  const totalProfit = filteredDriverTx.reduce((acc, tx) => acc + (tx.benefice || 0), 0);
  const totalExpenses = filteredDriverTx.reduce((acc, tx) => acc + (tx.frais || 0), 0);
  const totalPayments = filteredDriverTx.reduce((acc, tx) => acc + (tx.paiement || 0), 0);
  const totalTrips = filteredClientTx.length;

  // Prepare chart data (last 7 days for better visualization)
  const getChartData = () => {
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date('2026-02-28');
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayRevenue = transactions
        .filter(tx => tx.date === date)
        .reduce((acc, tx) => acc + (tx.totalTTC || 0), 0);
      const dayProfit = driverTransactions
        .filter(tx => tx.date === date)
        .reduce((acc, tx) => acc + (tx.benefice || 0), 0);
      
      return {
        name: new Date(date).toLocaleDateString('fr-FR', { weekday: 'short' }),
        revenu: dayRevenue,
        benefice: dayProfit
      };
    });
  };

  const dynamicFinancialData = getChartData();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Title and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Tableau de Bord</h2>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">Vue d'ensemble de votre activité de transport</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
          {[
            { id: '1', label: "Aujourd'hui" },
            { id: '7', label: "7 Jours" },
            { id: '30', label: "30 Jours" },
            { id: '365', label: "1 An" },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPeriod(p.id)}
              className={cn(
                "px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap",
                period === p.id 
                  ? "bg-indigo-600 text-white shadow-md" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <StatCard 
          title="CHIFFRE D'AFFAIRES" 
          value={`${totalRevenue.toLocaleString()} DH`} 
          trend="+12.5%" 
          icon={Wallet} 
          color="indigo" 
        />
        <StatCard 
          title="BÉNÉFICE NET" 
          value={`${totalProfit.toLocaleString()} DH`} 
          trend="+8.2%" 
          icon={TrendingUp} 
          color="emerald" 
        />
        <StatCard 
          title="DÉPENSES" 
          value={`${totalExpenses.toLocaleString()} DH`} 
          trend="-2.4%" 
          icon={CreditCard} 
          color="rose" 
          trendDown
        />
        <StatCard 
          title="PAIEMENTS" 
          value={`${totalPayments.toLocaleString()} DH`} 
          trend="+4.1%" 
          icon={Wallet} 
          color="amber" 
        />
        <StatCard 
          title="TRAJETS" 
          value={totalTrips.toString()} 
          trend="+5.1%" 
          icon={Truck} 
          color="sky" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Évolution Financière</h3>
              <p className="text-sm text-slate-500">Revenus et bénéfices sur les 7 derniers jours</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-indigo-500 mr-2"></div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revenu</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Bénéfice</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dynamicFinancialData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenu" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="benefice" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorBen)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Répartition Dépenses</h3>
          <p className="text-sm text-slate-500 mb-8">Dépenses par catégorie</p>
          
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total</p>
              <p className="text-2xl font-black text-slate-900">100%</p>
            </div>
          </div>
          
          <div className="mt-8 space-y-4">
            {expenseData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const EmptyState = ({ message, onAdd, icon: Icon }: { message: string, onAdd: () => void, icon: any }) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200">
    <div className="w-20 h-20 bg-white rounded-3xl shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 group transition-all hover:scale-110">
      <Icon className="w-10 h-10 text-indigo-500 group-hover:text-indigo-600" />
    </div>
    <h3 className="text-xl font-black text-slate-900 mb-2">Aucune transaction trouvée</h3>
    <p className="text-slate-500 max-w-sm mb-8">{message}</p>
    <button 
      onClick={onAdd}
      className="flex items-center px-8 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
    >
      <Plus className="w-4 h-4 mr-2" />
      Ajouter votre première transaction
    </button>
  </div>
);

const ClientTransactionsView = ({ transactions, onAdd, onEdit, onDelete, clients, drivers }: { transactions: any[], onAdd: () => void, onEdit: (tx: any) => void, onDelete: (tx: any) => void, clients: any[], drivers: any[] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState('Tous les clients');
  const [selectedDriver, setSelectedDriver] = useState('Tous les chauffeurs');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeMenu, setActiveMenu] = useState<{ id: number, x: number, y: number } | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.chauffeur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.bonNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClient = selectedClient === 'Tous les clients' || tx.client === selectedClient;
    const matchesDriver = selectedDriver === 'Tous les chauffeurs' || tx.chauffeur === selectedDriver;
    
    const matchesStartDate = !startDate || tx.date >= startDate;
    const matchesEndDate = !endDate || tx.date <= endDate;
    
    return matchesSearch && matchesClient && matchesDriver && matchesStartDate && matchesEndDate;
  });

  const totalHT = filteredTransactions.reduce((acc, tx) => acc + tx.prixHT, 0);
  const totalTTC = filteredTransactions.reduce((acc, tx) => acc + tx.totalTTC, 0);
  const totalTVA = totalTTC - totalHT;
  const nombreBons = filteredTransactions.length;

  const stats = [
    { label: 'TOTAL HT', value: `${totalHT.toLocaleString()} DH`, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'TOTAL TVA', value: `${totalTVA.toLocaleString()} DH`, color: 'bg-amber-50 text-amber-600' },
    { label: 'TOTAL TTC', value: `${totalTTC.toLocaleString()} DH`, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'NOMBRE BONS', value: nombreBons.toString(), color: 'bg-slate-50 text-slate-600' },
    { label: 'CLIENTS ACTIFS', value: new Set(filteredTransactions.map(t => t.client)).size.toString(), color: 'bg-sky-50 text-sky-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Suivi Transactions Clients</h2>
        </div>
        <div className="flex flex-wrap gap-2 sm:space-x-3 sm:gap-0">
          <button className="flex items-center px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button 
            onClick={onAdd}
            className="flex items-center px-3 py-2 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle Transaction
          </button>
        </div>
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Recherche</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher par client, chauffeur, bon..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Client</label>
            <select 
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
            >
              <option>Tous les clients</option>
              {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Chauffeur</label>
            <select 
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              value={selectedDriver}
              onChange={(e) => setSelectedDriver(e.target.value)}
            >
              <option>Tous les chauffeurs</option>
              {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Période</label>
            <div className="flex items-center space-x-2">
              <input
                type="date"
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <span className="text-slate-400">à</span>
              <input
                type="date"
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className={cn("p-3 sm:p-4 rounded-xl border border-slate-100", stat.color)}>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider opacity-80">{stat.label}</p>
              <p className="text-lg sm:text-xl font-black mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 ? (
          <EmptyState 
            message="Commencez par enregistrer vos transactions clients pour suivre votre chiffre d'affaires en temps réel."
            onAdd={onAdd}
            icon={FileText}
          />
        ) : (
          <div className="border border-slate-200 rounded-lg overflow-x-auto no-scrollbar">
            <div className="min-w-[1000px]">
              <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Chauffeur / Immat</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Bon N°</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Client</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Désignation</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Trajet</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Prix HT</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total TTC</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{tx.date}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">{tx.chauffeur}</div>
                      <div className="text-xs text-slate-500">{tx.immat}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                        {tx.bonNo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-900 whitespace-nowrap font-medium">{tx.client}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{tx.designation}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{tx.trajet}</td>
                    <td className="px-4 py-3 text-sm text-slate-900 text-right font-mono">{tx.prixHT.toLocaleString()} DH</td>
                    <td className="px-4 py-3 text-sm font-bold text-indigo-600 text-right font-mono whitespace-nowrap">{tx.totalTTC.toLocaleString()} DH</td>
                    <td className="px-4 py-3 text-center relative">
                      <button 
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setActiveMenu(activeMenu?.id === tx.id ? null : { id: tx.id, x: rect.right, y: rect.bottom });
                        }}
                        className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {activeMenu?.id === tx.id && (
                        <>
                          <div 
                            className="fixed inset-0 z-[90]" 
                            onClick={() => setActiveMenu(null)}
                          ></div>
                          <div 
                            style={{ 
                              position: 'fixed', 
                              top: activeMenu.y + 4, 
                              left: activeMenu.x - 160,
                              zIndex: 100 
                            }}
                            className="w-40 bg-white rounded-xl shadow-2xl border border-slate-100 py-2"
                          >
                            <button 
                              onClick={() => {
                                onEdit(tx);
                                setActiveMenu(null);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center mr-3">
                                <Edit className="w-4 h-4 text-indigo-600" />
                              </div>
                              Modifier
                            </button>
                            <button 
                              onClick={() => {
                                onDelete(tx);
                                setActiveMenu(null);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 flex items-center transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center mr-3">
                                <Trash2 className="w-4 h-4 text-rose-600" />
                              </div>
                              Supprimer
                            </button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TransactionModal = ({ onClose, onSave, clients, drivers, initialData }: { onClose: () => void, onSave: (tx: any) => void, clients: any[], drivers: any[], initialData?: any }) => {
  const [formData, setFormData] = useState(initialData || {
    date: new Date().toISOString().split('T')[0],
    bonNo: '',
    client: '',
    chauffeur: '',
    immat: '',
    designation: '',
    provenance: '',
    destination: '',
    prixHT: '',
    tvaRate: '20',
  });

  const ht = parseFloat(formData.prixHT) || 0;
  const tvaRate = parseFloat(formData.tvaRate) || 0;
  const tvaAmount = ht * (tvaRate / 100);
  const ttc = ht + tvaAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: initialData?.id || Date.now(),
      trajet: `${formData.provenance} → ${formData.destination}`,
      prixHT: ht,
      tva: tvaRate,
      totalTTC: ttc
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden flex flex-col"
      >
        <div className="px-4 sm:px-8 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            {initialData ? 'Modifier la Transaction Client' : 'Nouvelle Transaction Client'}
          </h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 sm:px-8 py-5 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</label>
              <input 
                type="date" 
                required
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Numéro de Bon</label>
              <input 
                type="text" 
                required
                placeholder="N° Bon"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.bonNo}
                onChange={(e) => setFormData({...formData, bonNo: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</label>
              <select 
                required
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
              >
                <option value="">Sélectionner un client</option>
                {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Chauffeur</label>
              <select 
                required
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.chauffeur}
                onChange={(e) => {
                  const driver = drivers.find(d => d.name === e.target.value);
                  setFormData({...formData, chauffeur: e.target.value, immat: driver?.vehicle || ''});
                }}
              >
                <option value="">Sélectionner un chauffeur</option>
                {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Immatriculation</label>
              <input 
                type="text" 
                required
                placeholder="Ex: AA-123-BB"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.immat}
                onChange={(e) => setFormData({...formData, immat: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Désignation</label>
              <input 
                type="text" 
                required
                placeholder="Nature de la marchandise"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.designation}
                onChange={(e) => setFormData({...formData, designation: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Provenance</label>
              <input 
                type="text" 
                required
                placeholder="Lieu de chargement"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.provenance}
                onChange={(e) => setFormData({...formData, provenance: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Destination</label>
              <input 
                type="text" 
                required
                placeholder="Lieu de livraison"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Prix (HT)</label>
              <input 
                type="number" 
                required
                placeholder="0.00"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.prixHT}
                onChange={(e) => setFormData({...formData, prixHT: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Taux TVA (%)</label>
              <input 
                type="number" 
                required
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.tvaRate}
                onChange={(e) => setFormData({...formData, tvaRate: e.target.value})}
              />
            </div>
            <div className="sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 bg-indigo-50/50 border border-indigo-100 rounded-xl px-4 py-2">
              <div className="flex flex-col w-full sm:w-auto">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total TTC</span>
                <p className="text-lg font-black text-indigo-600 font-mono">
                  {ttc.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xs">DH</span>
                </p>
              </div>
              <div className="flex gap-4 w-full sm:w-auto justify-end">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="px-8 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-lg shadow-indigo-100 uppercase tracking-wider"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const DriverTransactionsView = ({ transactions, onAdd, onEdit, onDelete, drivers, clients }: { transactions: any[], onAdd: () => void, onEdit: (tx: any) => void, onDelete: (tx: any) => void, drivers: any[], clients: any[] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDriver, setSelectedDriver] = useState('Tous les chauffeurs');
  const [selectedClient, setSelectedClient] = useState('Tous les clients');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeMenu, setActiveMenu] = useState<{ id: number, x: number, y: number } | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.chauffeur.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.designation.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDriver = selectedDriver === 'Tous les chauffeurs' || tx.chauffeur === selectedDriver;
    const matchesClient = selectedClient === 'Tous les clients' || tx.client === selectedClient;
    
    const matchesStartDate = !startDate || tx.date >= startDate;
    const matchesEndDate = !endDate || tx.date <= endDate;
    
    return matchesSearch && matchesDriver && matchesClient && matchesStartDate && matchesEndDate;
  });

  const totalVentes = filteredTransactions.reduce((acc, tx) => acc + tx.vente, 0);
  const totalFrais = filteredTransactions.reduce((acc, tx) => acc + tx.frais, 0);
  const totalBenefices = filteredTransactions.reduce((acc, tx) => acc + tx.benefice, 0);
  const totalPaiements = filteredTransactions.reduce((acc, tx) => acc + tx.paiement, 0);
  const nombreTrajets = filteredTransactions.length;

  const stats = [
    { label: 'TOTAL VENTES', value: `${totalVentes.toLocaleString()} DH`, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'TOTAL FRAIS', value: `${totalFrais.toLocaleString()} DH`, color: 'bg-rose-50 text-rose-600' },
    { label: 'TOTAL BÉNÉFICES', value: `${totalBenefices.toLocaleString()} DH`, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'TOTAL PAIEMENTS', value: `${totalPaiements.toLocaleString()} DH`, color: 'bg-amber-50 text-amber-600' },
    { label: 'NOMBRE TRAJETS', value: nombreTrajets.toString(), color: 'bg-slate-50 text-slate-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Suivi Transactions Chauffeurs</h2>
        </div>
        <div className="flex flex-wrap gap-2 sm:space-x-3 sm:gap-0">
          <button className="flex items-center px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button 
            onClick={onAdd}
            className="flex items-center px-3 py-2 text-xs sm:text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle Transaction
          </button>
        </div>
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Recherche</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Chauffeur</label>
            <select 
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              value={selectedDriver}
              onChange={(e) => setSelectedDriver(e.target.value)}
            >
              <option>Tous les chauffeurs</option>
              {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Client</label>
            <select 
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
            >
              <option>Tous les clients</option>
              {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-500">Période</label>
            <div className="flex items-center space-x-2">
              <input
                type="date"
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <span className="text-slate-400">à</span>
              <input
                type="date"
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className={cn("p-3 sm:p-4 rounded-xl border border-slate-100", stat.color)}>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider opacity-80">{stat.label}</p>
              <p className="text-lg sm:text-xl font-black mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 ? (
          <EmptyState 
            message="Gérez les revenus et les frais de vos chauffeurs. Ajoutez votre première transaction pour commencer le suivi."
            onAdd={onAdd}
            icon={Truck}
          />
        ) : (
          <div className="border border-slate-200 rounded-lg overflow-x-auto no-scrollbar">
          <div className="min-w-[1200px]">
            <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Chauffeur</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Client</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Désignation</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Vente</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Paiement</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Frais</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Encaissement</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Bénéfice</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-600">{tx.date}</td>
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">{tx.chauffeur}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{tx.client}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{tx.designation}</td>
                  <td className="px-4 py-3 text-sm font-bold text-slate-900">{tx.vente.toLocaleString()} DH</td>
                  <td className="px-4 py-3 text-sm text-emerald-600 font-bold">{tx.paiement.toLocaleString()} DH</td>
                  <td className="px-4 py-3 text-sm text-rose-600 font-bold">{tx.frais.toLocaleString()} DH</td>
                  <td className="px-4 py-3 text-sm text-indigo-600 font-bold">{tx.encaissement.toLocaleString()} DH</td>
                  <td className="px-4 py-3 text-sm text-emerald-700 font-bold">{tx.benefice.toLocaleString()} DH</td>
                  <td className="px-4 py-3 text-center relative">
                    <button 
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setActiveMenu(activeMenu?.id === tx.id ? null : { id: tx.id, x: rect.right, y: rect.bottom });
                      }}
                      className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {activeMenu?.id === tx.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-[90]" 
                          onClick={() => setActiveMenu(null)}
                        ></div>
                        <div 
                          style={{ 
                            position: 'fixed', 
                            top: activeMenu.y + 4, 
                            left: activeMenu.x - 160,
                            zIndex: 100 
                          }}
                          className="w-40 bg-white rounded-xl shadow-2xl border border-slate-100 py-2"
                        >
                          <button 
                            onClick={() => {
                              onEdit(tx);
                              setActiveMenu(null);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center mr-3">
                              <Edit className="w-4 h-4 text-indigo-600" />
                            </div>
                            Modifier
                          </button>
                          <button 
                            onClick={() => {
                              onDelete(tx);
                              setActiveMenu(null);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 flex items-center transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center mr-3">
                              <Trash2 className="w-4 h-4 text-rose-600" />
                            </div>
                            Supprimer
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </div>
</div>
);
};

const DriverTransactionModal = ({ onClose, onSave, drivers, clients, initialData }: { onClose: () => void, onSave: (tx: any) => void, drivers: any[], clients: any[], initialData?: any }) => {
  const [formData, setFormData] = useState(initialData || {
    date: new Date().toISOString().split('T')[0],
    chauffeur: '',
    client: '',
    designation: '',
    vente: '',
    paiement: '',
    frais: '',
    encaissement: '',
  });

  const vente = parseFloat(formData.vente) || 0;
  const paiement = parseFloat(formData.paiement) || 0;
  const frais = parseFloat(formData.frais) || 0;
  const encaissementVal = parseFloat(formData.encaissement) || 0;
  const benefice = vente - frais;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: initialData?.id || Date.now(),
      vente,
      paiement,
      frais,
      encaissement: encaissementVal,
      benefice
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-hidden flex flex-col"
      >
        <div className="px-4 sm:px-8 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            {initialData ? 'Modifier la Transaction Chauffeur' : 'Nouvelle Transaction Chauffeur'}
          </h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 sm:px-8 py-5 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</label>
              <input 
                type="date" 
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Chauffeur</label>
              <select 
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.chauffeur}
                onChange={(e) => setFormData({...formData, chauffeur: e.target.value})}
              >
                <option value="">Sélectionner un chauffeur</option>
                {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Client (Destination)</label>
              <select 
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
              >
                <option value="">Sélectionner un client</option>
                {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Désignation</label>
            <input 
              type="text" 
              required
              placeholder="Nature de la marchandise"
              className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              value={formData.designation}
              onChange={(e) => setFormData({...formData, designation: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Vente</label>
              <input 
                type="number" 
                required
                placeholder="0"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.vente}
                onChange={(e) => setFormData({...formData, vente: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Paiement Reçu</label>
              <input 
                type="number" 
                required
                placeholder="0"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.paiement}
                onChange={(e) => setFormData({...formData, paiement: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Frais</label>
              <input 
                type="number" 
                required
                placeholder="0"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.frais}
                onChange={(e) => setFormData({...formData, frais: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Encaissement</label>
              <input 
                type="number" 
                required
                placeholder="0"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                value={formData.encaissement}
                onChange={(e) => setFormData({...formData, encaissement: e.target.value})}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 shrink-0">
            <div className="w-full sm:flex-1 bg-emerald-50 border border-emerald-100 rounded-xl px-4 sm:px-6 py-3 flex items-center justify-between">
              <span className="text-[10px] sm:text-sm font-bold text-emerald-800 uppercase tracking-tight">Bénéfice Net</span>
              <div className="text-lg sm:text-xl font-black text-emerald-600 font-mono">
                {benefice.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} <span className="text-xs font-bold">DH</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
              <button 
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
              >
                Annuler
              </button>
              <button 
                type="submit"
                className="px-10 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-95 uppercase tracking-wider"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const ClientModal = ({ onClose, onSave, initialData }: { onClose: () => void, onSave: (client: any) => void, initialData?: any }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    contact: '',
    status: 'Actif',
    revenue: '0 DH',
    lastTrip: 'Nouveau'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: initialData?.id || Date.now() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="px-4 sm:px-8 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            {initialData ? 'Modifier le Client' : 'Ajouter un Nouveau Client'}
          </h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 sm:px-8 py-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nom de l'entreprise</label>
              <input 
                type="text" 
                required
                placeholder="Ex: Entreprise ABC"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact Principal</label>
              <input 
                type="text" 
                required
                placeholder="Nom du contact"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</label>
              <select 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Chiffre d'affaires Initial</label>
              <input 
                type="text" 
                placeholder="0 DH"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.revenue}
                onChange={(e) => setFormData({...formData, revenue: e.target.value})}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 shrink-0">
            <button 
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
            >
              Annuler
            </button>
            <button 
              type="submit"
              className="w-full sm:w-auto px-10 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-95 uppercase tracking-wider"
            >
              Enregistrer le Client
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const DriverModal = ({ onClose, onSave, initialData }: { onClose: () => void, onSave: (driver: any) => void, initialData?: any }) => {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    license: '',
    status: 'Disponible',
    vehicle: '',
    rating: 5.0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: initialData?.id || Date.now() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="px-4 sm:px-8 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            {initialData ? 'Modifier le Chauffeur' : 'Ajouter un Nouveau Chauffeur'}
          </h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 sm:px-8 py-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nom Complet</label>
              <input 
                type="text" 
                required
                placeholder="Ex: Yassine Mansouri"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Type de Permis</label>
              <input 
                type="text" 
                required
                placeholder="Ex: B/C/D"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.license}
                onChange={(e) => setFormData({...formData, license: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Véhicule Assigné</label>
              <input 
                type="text" 
                required
                placeholder="Ex: Volvo FH16"
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={formData.vehicle}
                onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut Initial</label>
              <select 
                className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="Disponible">Disponible</option>
                <option value="En route">En route</option>
                <option value="Repos">Repos</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 shrink-0">
            <button 
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider"
            >
              Annuler
            </button>
            <button 
              type="submit"
              className="w-full sm:w-auto px-10 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-95 uppercase tracking-wider"
            >
              Enregistrer le Chauffeur
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ElementType;
  color: 'indigo' | 'emerald' | 'rose' | 'amber' | 'sky';
  trendDown?: boolean;
}

function StatCard({ title, value, trend, icon: Icon, color, trendDown }: StatCardProps) {
  const iconBgClasses = {
    indigo: "bg-indigo-600",
    emerald: "bg-emerald-600",
    rose: "bg-rose-600",
    amber: "bg-amber-600",
    sky: "bg-sky-600",
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden">
      {/* Decorative background shape */}
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:scale-110 transition-transform duration-500",
        iconBgClasses[color]
      )}></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div className={cn("p-3 rounded-2xl shadow-lg", iconBgClasses[color])}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={cn(
          "px-2 py-1 rounded-lg text-[10px] font-bold flex items-center",
          trendDown ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
        )}>
          {trendDown ? "↘" : "↗"} {trend}
        </div>
      </div>
      
      <div className="mt-6 relative z-10">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
      </div>
    </div>
  );
}

function TrackingView({ title, data, type }: { title: string; data: any[]; type: 'clients' | 'drivers' }) {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">Suivi en temps réel de votre activité</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4 mr-2" />
            Filtrer
          </button>
          <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs sm:text-sm font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-colors">
            Exporter Rapport
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                {type === 'clients' ? 'Client' : 'Chauffeur'}
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                {type === 'clients' ? 'Contact' : 'Véhicule'}
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                {type === 'clients' ? 'Chiffre d\'affaires' : 'Note'}
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Dernière activité</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                      {type === 'clients' ? <User className="w-5 h-5 text-slate-400" /> : <Truck className="w-5 h-5 text-slate-400" />}
                    </div>
                    <span className="font-bold text-slate-900">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {type === 'clients' ? item.contact : item.vehicle}
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                    item.status === 'Actif' || item.status === 'En route' || item.status === 'Disponible' 
                      ? "bg-emerald-50 text-emerald-600" 
                      : "bg-slate-100 text-slate-500"
                  )}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900">
                  {type === 'clients' ? item.revenue : `${item.rating} / 5`}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {type === 'clients' ? item.lastTrip : 'Aujourd\'hui'}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const DeleteConfirmationModal = ({ onClose, onConfirm, title }: { onClose: () => void, onConfirm: () => void, title: string }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="w-8 h-8 text-rose-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Confirmer la suppression</h3>
          <p className="text-slate-500">Êtes-vous sûr de vouloir supprimer <span className="font-bold text-slate-900">{title}</span> ? Cette action est irréversible.</p>
        </div>
        <div className="px-8 py-6 bg-slate-50 flex items-center justify-center space-x-4">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors uppercase tracking-wider"
          >
            Annuler
          </button>
          <button 
            onClick={onConfirm}
            className="px-8 py-2.5 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-all shadow-lg shadow-rose-200 active:scale-95 uppercase tracking-wider"
          >
            Supprimer
          </button>
        </div>
      </motion.div>
    </div>
  );
};

function DataView({ title, data, type, onAdd, onEdit, onDelete }: { title: string; data: any[]; type: 'clients' | 'drivers'; onAdd: () => void, onEdit: (item: any) => void, onDelete: (item: any) => void }) {
  const [activeMenu, setActiveMenu] = useState<{ id: number, x: number, y: number } | null>(null);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">Gérez votre base de données</p>
        </div>
        <button 
          onClick={onAdd}
          className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-2xl text-xs sm:text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all hover:-translate-y-1"
        >
          + Ajouter {type === 'clients' ? 'un Client' : 'un Chauffeur'}
        </button>
      </div>

      {data.length === 0 ? (
        <EmptyState 
          message={`Commencez par ajouter votre premier ${type === 'clients' ? 'client' : 'chauffeur'} pour gérer votre base de données.`}
          onAdd={onAdd}
          icon={type === 'clients' ? User : Truck}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative">
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                  {type === 'clients' ? <User className="w-7 h-7 text-slate-400 group-hover:text-indigo-600" /> : <Truck className="w-7 h-7 text-slate-400 group-hover:text-indigo-600" />}
                </div>
                <div className="relative">
                  <button 
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setActiveMenu(activeMenu?.id === item.id ? null : { id: item.id, x: rect.right, y: rect.bottom });
                    }}
                    className="p-2 text-slate-300 hover:text-slate-600 transition-colors"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>

                  {activeMenu?.id === item.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-[90]" 
                        onClick={() => setActiveMenu(null)}
                      ></div>
                      <div 
                        style={{ 
                          position: 'fixed', 
                          top: activeMenu.y + 8, 
                          left: activeMenu.x - 144,
                          zIndex: 100 
                        }}
                        className="w-36 bg-white rounded-xl shadow-2xl border border-slate-100 py-1 overflow-hidden"
                      >
                        <button 
                          onClick={() => {
                            onEdit(item);
                            setActiveMenu(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center transition-colors"
                        >
                          <Edit className="w-4 h-4 mr-2 text-indigo-500" />
                          Modifier
                        </button>
                        <button 
                          onClick={() => {
                            onDelete(item);
                            setActiveMenu(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center transition-colors"
                        >
                          <Trash2 className="w-4 h-4 mr-2 text-rose-500" />
                          Supprimer
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
              <h4 className="text-lg font-bold text-slate-900">{item.name}</h4>
              <p className="text-sm text-slate-500 mt-1">
                {type === 'clients' ? item.contact : `Permis: ${item.license}`}
              </p>
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {type === 'clients' ? 'Chiffre d\'affaires' : 'Véhicule'}
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-1">
                    {type === 'clients' ? item.revenue : item.vehicle}
                  </span>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                  item.status === 'Actif' || item.status === 'En route' || item.status === 'Disponible' 
                    ? "bg-emerald-50 text-emerald-600" 
                    : "bg-slate-100 text-slate-500"
                )}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SettingsView() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Paramètres</h2>
        <p className="text-slate-500 mt-1">Configurez votre application TransportPro</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        <div className="p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Informations Générales</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nom de l'entreprise</label>
              <input type="text" defaultValue="TransportPro Manager" className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email de contact</label>
              <input type="email" defaultValue="contact@transportpro.ma" className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Préférences Système</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">Notifications Push</p>
                <p className="text-sm text-slate-500">Recevoir des alertes pour les nouveaux trajets</p>
              </div>
              <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">Rapports Automatiques</p>
                <p className="text-sm text-slate-500">Générer un rapport financier chaque semaine</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 flex justify-end">
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all">
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </div>
  );
}
