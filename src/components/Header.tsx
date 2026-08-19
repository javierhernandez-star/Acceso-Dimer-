import React, { useState } from "react";
import { Shield, Building2, UserCheck, ShieldCheck, ExternalLink, Wifi, Copy, Check, QrCode, X, UserPlus, LogOut } from "lucide-react";
import { getCleanPublicVisitorUrl } from "../lib/utils";
import { Host, UserRole } from "../types";

export interface ActiveUserSession {
  id?: string;
  fullName: string;
  email: string;
  role: UserRole;
  department?: string;
  position?: string;
}

interface HeaderProps {
  currentView: "visitor" | "guard" | "host" | "admin";
  onSelectView: (view: "visitor" | "guard" | "host" | "admin") => void;
  isVisitorOnlyMode?: boolean;
  currentUser: ActiveUserSession;
  hosts: Host[];
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSelectView,
  isVisitorOnlyMode = false,
  currentUser,
  hosts,
  onLogout,
}) => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const internalVisitorUrl = `${window.location.origin}/?mode=visitor#preregister`;

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Determine permitted tabs based strictly on currentUser.role
  const canAccessAdmin = currentUser.role === "ADMIN";
  const canAccessGuard = currentUser.role === "ADMIN" || currentUser.role === "GUARD";
  const canAccessHost = currentUser.role === "ADMIN" || currentUser.role === "HOST";
  const canAccessVisitor = currentUser.role === "ADMIN" || currentUser.role === "VISITOR";

  if (isVisitorOnlyMode) {
    return (
      <header className="bg-slate-900 text-white border-b border-slate-800 shadow-md py-4 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-xl text-white font-black text-xl shadow">
              D
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Pre-registro de Visitantes
              </h1>
              <p className="text-xs text-slate-400">Planta Industrial Dimer — Control de Acceso</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium hidden sm:inline">Portal Oficial Activo</span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="bg-slate-900 text-white border-b border-slate-800 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            {/* Logo & Title */}
            <div className="flex items-center space-x-3 shrink-0">
              <div className="bg-gradient-to-tr from-blue-700 to-indigo-600 p-2 rounded-xl shadow-md text-white">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center space-x-2">
                  <span className="text-base font-bold tracking-tight text-white">
                    Control de Acceso Dimer
                  </span>
                  <span className="hidden xl:inline-flex items-center gap-1 bg-blue-900/50 text-blue-300 text-[10px] px-2 py-0.5 rounded border border-blue-700/50">
                    <Wifi className="w-3 h-3 text-emerald-400 animate-pulse" />
                    Firestore Live
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Pre-registro, Anfitriones y Caseta de Vigilancia
                </p>
              </div>
            </div>

            {/* Role-Aware Navigation Tabs */}
            <nav className="flex items-center space-x-1 sm:space-x-2">
              {canAccessAdmin && (
                <button
                  id="nav-admin-btn"
                  onClick={() => onSelectView("admin")}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    currentView === "admin"
                      ? "bg-blue-600 text-white shadow-md font-bold"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-amber-300" />
                  <span>Admin & Auditoría</span>
                </button>
              )}

              {canAccessGuard && (
                <button
                  id="nav-guard-btn"
                  onClick={() => onSelectView("guard")}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    currentView === "guard"
                      ? "bg-blue-600 text-white shadow-md font-bold"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Shield className="w-4 h-4 text-blue-300" />
                  <span>Caseta</span>
                </button>
              )}

              {canAccessHost && (
                <button
                  id="nav-host-btn"
                  onClick={() => onSelectView("host")}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    currentView === "host"
                      ? "bg-blue-600 text-white shadow-md font-bold"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <UserCheck className="w-4 h-4 text-indigo-300" />
                  <span>Anfitrión</span>
                </button>
              )}

              {canAccessVisitor && (
                <button
                  id="nav-visitor-btn"
                  onClick={() => onSelectView("visitor")}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    currentView === "visitor"
                      ? "bg-blue-600 text-white shadow-md font-bold"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <UserPlus className="w-4 h-4 text-emerald-300" />
                  <span>Pre-registro</span>
                </button>
              )}
            </nav>

            {/* Active User Session & Logout Button */}
            <div className="flex items-center space-x-2">
              <div className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl text-xs flex items-center space-x-2">
                <span className={`w-2 h-2 rounded-full ${
                  currentUser.role === 'ADMIN' ? 'bg-purple-400' :
                  currentUser.role === 'GUARD' ? 'bg-blue-400' :
                  currentUser.role === 'HOST' ? 'bg-emerald-400' : 'bg-slate-400'
                } animate-pulse`}></span>

                <div className="text-left hidden md:block">
                  <p className="font-bold text-[11px] leading-tight text-slate-100 truncate max-w-[130px]">
                    {currentUser.fullName}
                  </p>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    {currentUser.role === 'ADMIN' ? '👑 Admin' :
                     currentUser.role === 'GUARD' ? '🛡️ Guardia' :
                     currentUser.role === 'HOST' ? '👤 Anfitrión' : '👥 Visitante'}
                  </p>
                </div>

                <button
                  onClick={onLogout}
                  className="ml-2 bg-slate-700 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 p-1.5 rounded-lg transition-colors flex items-center gap-1 font-semibold text-[11px]"
                  title="Cerrar sesión e ir a la pantalla de inicio"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                  <span className="hidden lg:inline">Salir</span>
                </button>
              </div>

              {/* Share Public Link Button */}
              <button
                onClick={() => setShowShareModal(true)}
                className="hidden lg:flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-blue-200 border border-slate-700 text-xs px-2.5 py-1.5 rounded-xl font-medium transition-colors"
                title="Obtener enlace público de registro para visitantes"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Share Link Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm text-white">Enlace de Pre-registro de Visitantes</h3>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-slate-800">
              <p className="text-xs text-slate-600">
                Comparta este enlace con visitantes o contratistas para que realicen su pre-registro desde su celular o equipo de cómputo.
              </p>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Enlace Directo:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={internalVisitorUrl}
                    className="flex-1 bg-slate-100 border border-slate-300 rounded-lg text-xs p-2.5 font-mono text-slate-800 select-all"
                  />
                  <button
                    onClick={() => handleCopyLink(internalVisitorUrl)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-2.5 rounded-lg flex items-center gap-1 shadow-sm shrink-0"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? "Copiado" : "Copiar"}</span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                <button
                  onClick={() => {
                    setShowShareModal(false);
                    onSelectView("visitor");
                  }}
                  className="text-blue-600 hover:text-blue-800 font-bold underline"
                >
                  Probar Pre-registro ahora
                </button>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-lg"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
