import { useState } from "react";
import { IpadFrame } from "./components/IpadFrame";
import { VaultShell } from "./components/VaultShell";
import { RepView } from "./components/RepView";
import { MSLView } from "./components/MSLView";

type Role = "rep" | "msl";

export default function App() {
  const [role, setRole] = useState<Role>("rep");

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-6">
      <header className="w-full max-w-6xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-databricks-orange font-semibold">
              Databricks · Life Sciences Commercial
            </div>
            <h1 className="text-2xl font-semibold text-databricks-navy">
              Embedded App + Genie inside Veeva Vault CRM
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              One Databricks lakehouse. One App framework. Two compliantly governed iPad surfaces. Toggle the role —
              the same App rebinds to a different Unity Catalog view.
            </p>
          </div>
          <RoleToggle role={role} setRole={setRole} />
        </div>
      </header>

      <IpadFrame>
        <VaultShell role={role}>{role === "rep" ? <RepView /> : <MSLView />}</VaultShell>
      </IpadFrame>

      <footer className="w-full max-w-6xl mt-6 text-[11px] text-slate-500 flex items-center justify-between">
        <div>
          <span className="font-semibold text-databricks-navy">Compliance envelope:</span> patient-level scoring stays
          in-tenant; rep view is HCP-aggregate, k-anonymity ≥ 11, every Genie query audited in Unity Catalog.
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-databricks-mint rounded-full animate-pulse" />
          <span>Lakehouse connected · {role === "rep" ? "Commercial governed view" : "Medical governed view"}</span>
        </div>
      </footer>
    </div>
  );
}

function RoleToggle({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  return (
    <div className="bg-white rounded-full border border-slate-200 p-1 flex shadow-sm">
      <button
        onClick={() => setRole("rep")}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
          role === "rep" ? "bg-databricks-orange text-white shadow" : "text-slate-500 hover:text-databricks-navy"
        }`}
      >
        Sales Rep
      </button>
      <button
        onClick={() => setRole("msl")}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
          role === "msl" ? "bg-databricks-navy text-white shadow" : "text-slate-500 hover:text-databricks-navy"
        }`}
      >
        MSL
      </button>
    </div>
  );
}
