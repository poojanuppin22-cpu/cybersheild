import MainLayout from "../layouts/MainLayout";
import AttackChart from "../components/AttackChart";
import AttackPieChart from "../components/AttackPieChart";

function ThreatAnalysis() { return <MainLayout><div className="mb-8"><p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Analytics</p><h1 className="mt-1 text-3xl font-bold">Threat analysis</h1><p className="mt-2 text-slate-400">Visualize detected signatures and anomalous network activity.</p></div><div className="grid gap-6 xl:grid-cols-2"><AttackChart/><AttackPieChart/></div></MainLayout>; }
export default ThreatAnalysis;
