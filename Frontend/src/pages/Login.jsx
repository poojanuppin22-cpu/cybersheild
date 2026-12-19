import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123");
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    if (password !== "123") {
      setError("Invalid administrator password.");
      return;
    }
    setError("");
    navigate("/dashboard");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-5 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,.26),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(6,182,212,.16),transparent_28%)]" />
      <section className="relative w-full max-w-md rounded-3xl border border-slate-700/70 bg-slate-900/75 p-8 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:p-10">
        <div className="mb-8 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400"><ShieldCheck size={30} /></div><h1 className="text-3xl font-bold tracking-tight">CyberShield AI</h1><p className="mt-2 text-sm text-slate-400">Intelligent network threat detection</p></div>
        <form className="space-y-5" onSubmit={submit}>
          <label className="block text-sm font-medium text-slate-300">Email<input required type="email" defaultValue="admin@cybershield.ai" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500" /></label>
          <label className="block text-sm font-medium text-slate-300">Password<div className="relative mt-2"><LockKeyhole className="absolute left-3 top-3.5 text-slate-500" size={18} /><input required type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-white outline-none transition focus:border-blue-500" /></div></label>
          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-500">Enter security console <ArrowRight size={18} /></button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-500">Demo access enabled for project evaluation</p>
      </section>
    </main>
  );
}

export default Login;
