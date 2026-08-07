import React, { useState, useEffect } from 'react';
import { Course, Language } from '../types';
import { translations } from '../data/translations';
import { 
  ShieldCheck, Lock, X, Download, Trash2, CheckCircle2, UserCheck, 
  PhoneCall, BookOpen, LogOut, Search, Filter, RefreshCw, Clock, ArrowLeft
} from 'lucide-react';
import { fetchLeads, updateLeadStatus, deleteLeadFromSupabase, SupabaseLead } from '../lib/supabase';

interface AdminDashboardProps {
  lang: Language;
  onClose?: () => void;
  isStandaloneRoute?: boolean;
  onOpenBrandModal?: () => void;
  courses?: Course[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  onClose,
  isStandaloneRoute = false,
  onOpenBrandModal,
  courses = []
}) => {
  const t = translations[lang];

  // Check login route or auth token
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('feda_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState(false);

  // Leads & Filters State
  const [leads, setLeads] = useState<SupabaseLead[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<number | string | null>(null);

  // Load leads from Supabase on mount or authentication
  const loadSupabaseLeads = async () => {
    setLoading(true);
    const data = await fetchLeads();
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadSupabaseLeads();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin123' || passcode === 'feda2026') {
      setIsAuthenticated(true);
      setPassError(false);
      localStorage.setItem('feda_admin_auth', 'true');
    } else {
      setPassError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('feda_admin_auth');
    if (isStandaloneRoute) {
      window.location.href = '/admin/login';
    }
  };

  const handleStatusChange = async (id: number | string, newStatus: string) => {
    setUpdatingId(id);
    const res = await updateLeadStatus(id, newStatus);
    if (res.success) {
      setLeads((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
    }
    setUpdatingId(null);
  };

  const handleDelete = async (id: number | string) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce prospect ?')) return;
    const res = await deleteLeadFromSupabase(id);
    if (res.success) {
      setLeads((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Filtered Leads
  const filteredLeads = leads.filter((lead) => {
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      (lead.full_name || '').toLowerCase().includes(query) ||
      (lead.phone || '').toLowerCase().includes(query) ||
      (lead.course || '').toLowerCase().includes(query) ||
      (lead.email || '').toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === 'all' ? true : (lead.status || 'pending').toLowerCase() === statusFilter.toLowerCase();

    return matchesQuery && matchesStatus;
  });

  // Quick Stats
  const totalLeads = leads.length;
  const pendingLeads = leads.filter((l) => (l.status || 'pending') === 'pending').length;
  const contactedLeads = leads.filter((l) => l.status === 'contacted').length;
  const enrolledLeads = leads.filter((l) => l.status === 'enrolled').length;

  const handleExportCSV = () => {
    const header = "ID,Nom Complet,Téléphone,Email,Formation,Niveau,Horaire,Statut,Message,Date\n";
    const rows = filteredLeads
      .map(
        (l) =>
          `"${l.id || ''}","${(l.full_name || '').replace(/"/g, '""')}","${l.phone || ''}","${l.email || ''}","${(l.course || '').replace(/"/g, '""')}","${l.level || ''}","${l.schedule || ''}","${l.status || 'pending'}","${(l.message || '').replace(/"/g, '""')}","${l.created_at || ''}"`
      )
      .join("\n");
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `feda_supabase_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`w-full bg-white dark:bg-[#0F172A] rounded-2xl ${isStandaloneRoute ? 'min-h-screen p-6 md:p-12' : 'p-6 md:p-8'} transition-colors`}>
      
      {/* Standalone Header Back Link */}
      {isStandaloneRoute && (
        <div className="mb-6 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#D90429] font-bold text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au site principal</span>
          </a>
          <span className="text-xs font-mono text-slate-400">
            FEDA Centre / Admin Supabase
          </span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D90429] text-white flex items-center justify-center font-bold shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {t.admin_title} (Supabase Database)
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Espace Administrateur Sécurisé FEDA Centre Berrechid
            </span>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {!isAuthenticated ? (
        /* Login Passcode Screen */
        <div className="max-w-md mx-auto py-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-[#D90429] flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
            Connexion Administrateur / تسجيل الدخول
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Veuillez saisir votre mot de passe pour accéder aux demandes Supabase.
          </p>
          
          <form onSubmit={handleLogin} className="space-y-3 pt-2">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Mot de passe (admin123)"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm text-center font-mono focus:ring-2 focus:ring-[#D90429] focus:outline-none"
            />
            {passError && (
              <p className="text-xs font-bold text-rose-500">
                Mot de passe incorrect. (Par défaut: admin123)
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#D90429] hover:bg-[#b00320] text-white font-extrabold text-sm shadow-md transition-all"
            >
              Accéder à la Leadeboard
            </button>
          </form>
        </div>
      ) : (
        /* Authenticated Dashboard */
        <div className="space-y-6">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">
                  Total Leads
                </span>
                <span className="block text-2xl font-black text-slate-900 dark:text-white">
                  {totalLeads}
                </span>
              </div>
              <UserCheck className="w-8 h-8 text-[#D90429]" />
            </div>

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase">
                  En Attente (Pending)
                </span>
                <span className="block text-2xl font-black text-amber-900 dark:text-amber-200">
                  {pendingLeads}
                </span>
              </div>
              <Clock className="w-8 h-8 text-[#F4B400]" />
            </div>

            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-blue-800 dark:text-blue-300 uppercase">
                  Contactés (Contacted)
                </span>
                <span className="block text-2xl font-black text-blue-900 dark:text-blue-200">
                  {contactedLeads}
                </span>
              </div>
              <PhoneCall className="w-8 h-8 text-blue-500" />
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                  Inscrits (Enrolled)
                </span>
                <span className="block text-2xl font-black text-emerald-900 dark:text-emerald-200">
                  {enrolledLeads}
                </span>
              </div>
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
          </div>

          {/* Controls Bar: Search & Status Filter & Refresh & Export */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 rtl:right-3 rtl:left-auto pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par nom, téléphone, email ou formation..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-[#D90429] focus:outline-none"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Filter className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-8 pr-6 py-2 rounded-xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold focus:ring-2 focus:ring-[#D90429] focus:outline-none appearance-none"
                >
                  <option value="all">Tous les Statuts ({leads.length})</option>
                  <option value="pending">En attente (Pending)</option>
                  <option value="contacted">Contacté (Contacted)</option>
                  <option value="enrolled">Inscrit (Enrolled)</option>
                  <option value="cancelled">Annulé (Cancelled)</option>
                </select>
              </div>

              {/* Refresh Button */}
              <button
                type="button"
                onClick={loadSupabaseLeads}
                disabled={loading}
                className="p-2 rounded-xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#D90429] transition-colors"
                title="Actualiser les données"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>

              {/* Export CSV */}
              <button
                type="button"
                onClick={handleExportCSV}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Exporter (CSV)</span>
              </button>

              {/* Brand Identity / Charte */}
              {onOpenBrandModal && (
                <button
                  type="button"
                  onClick={onOpenBrandModal}
                  className="hidden xl:flex px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-300 transition-colors items-center gap-1.5 border border-slate-300 dark:border-slate-700"
                  title="Documentation Charte Graphique"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D90429]" />
                  <span>Charte</span>
                </button>
              )}

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-rose-500 transition-colors"
                title="Déconnexion"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#0F172A] shadow-sm">
            {loading ? (
              <div className="p-12 text-center text-xs font-semibold text-slate-500 flex flex-col items-center gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-[#D90429]" />
                <span>Chargement des données depuis Supabase...</span>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-500">
                {searchQuery || statusFilter !== 'all'
                  ? 'Aucun résultat ne correspond à votre recherche.'
                  : 'Aucune demande enregistrée pour le moment.'}
              </div>
            ) : (
              <table className="w-full text-left rtl:text-right text-xs">
                <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 uppercase tracking-wider font-bold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-3.5"># ID</th>
                    <th className="p-3.5">Nom d'étudiant</th>
                    <th className="p-3.5">Téléphone</th>
                    <th className="p-3.5">Formation</th>
                    <th className="p-3.5">Niveau / Horaire</th>
                    <th className="p-3.5">Statut</th>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5 text-right rtl:text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredLeads.map((lead) => {
                    const currentStatus = (lead.status || 'pending').toLowerCase();
                    return (
                      <tr key={lead.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-3.5 font-mono text-slate-400 font-bold">
                          #{lead.id}
                        </td>
                        <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                          {lead.full_name}
                          {lead.email && (
                            <span className="block font-normal text-[10px] text-slate-500 dark:text-slate-400">
                              {lead.email}
                            </span>
                          )}
                          {lead.message && (
                            <span className="block font-normal text-[10px] italic text-slate-400 max-w-xs truncate" title={lead.message}>
                              "{lead.message}"
                            </span>
                          )}
                        </td>
                        <td className="p-3.5 font-mono text-emerald-600 dark:text-emerald-400 font-bold whitespace-nowrap">
                          <a href={`tel:${lead.phone}`} className="hover:underline">
                            {lead.phone}
                          </a>
                        </td>
                        <td className="p-3.5 text-[#D90429] font-semibold max-w-xs">
                          {lead.course || 'Inquiry'}
                        </td>
                        <td className="p-3.5 text-slate-600 dark:text-slate-300 text-[11px]">
                          <div>{lead.level || '-'}</div>
                          <div className="text-slate-400 font-normal">{lead.schedule || '-'}</div>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          <select
                            value={currentStatus}
                            disabled={updatingId === lead.id}
                            onChange={(e) => handleStatusChange(lead.id!, e.target.value)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                              currentStatus === 'enrolled'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                                : currentStatus === 'contacted'
                                ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'
                                : currentStatus === 'cancelled'
                                ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                                : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
                            }`}
                          >
                            <option value="pending">⏳ En Attente</option>
                            <option value="contacted">📞 Contacté</option>
                            <option value="enrolled">✅ Inscrit</option>
                            <option value="cancelled">❌ Annulé</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-slate-400 text-[11px] whitespace-nowrap">
                          {lead.created_at ? new Date(lead.created_at).toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'fr-FR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) : '-'}
                        </td>
                        <td className="p-3.5 text-right rtl:text-left whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleDelete(lead.id!)}
                            className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors"
                            title="Supprimer ce prospect"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
