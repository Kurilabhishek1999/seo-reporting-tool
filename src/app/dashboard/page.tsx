"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Search, ExternalLink, Loader2 } from "lucide-react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({ projectName: "", domain: "", clientName: "", primaryColor: "#3525cd" });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchProjects();
    }
  }, [status, router]);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });
      if (res.ok) {
        setShowModal(false);
        setNewProject({ projectName: "", domain: "", clientName: "", primaryColor: "#3525cd" });
        fetchProjects();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading || status === "loading") {
    return <div className="flex h-screen items-center justify-center bg-surface"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="min-h-screen bg-surface p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-on-surface mb-2">Projects</h1>
            <p className="text-on-surface-variant">Manage your SEO reporting clients.</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="px-6 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> New Project
          </button>
        </header>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: any) => (
            <Link key={project._id} href={`/projects/${project._id}`} className="block group">
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient hover:bg-surface-container-low transition-colors duration-300 relative overflow-hidden h-full flex flex-col justify-between">
                <div 
                  className="absolute top-0 left-0 w-1.5 h-full opacity-80" 
                  style={{ backgroundColor: project.primaryColor }}
                />
                <div className="pl-3">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-medium text-on-surface">{project.projectName}</h3>
                    <ExternalLink className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-sm font-medium text-on-surface uppercase tracking-wide mb-1">{project.domain}</p>
                  <p className="text-sm text-on-surface-variant">Client: {project.clientName || 'N/A'}</p>
                </div>
              </div>
            </Link>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full py-16 text-center text-on-surface-variant bg-surface-container-low rounded-2xl">
              No projects yet. Create one to get started.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/20 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl p-8 w-full max-w-md shadow-ambient animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-2xl font-semibold text-on-surface mb-6">Create New Project</h2>
            <form onSubmit={handleCreateProject} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2 uppercase tracking-wide">Project Name</label>
                <input required className="w-full px-4 py-3 rounded-xl bg-surface-container-low focus:bg-surface-container-lowest text-on-surface outline-none focus:ring-2 focus:ring-primary/20" value={newProject.projectName} onChange={e => setNewProject({...newProject, projectName: e.target.value})} placeholder="e.g. Acme Corp SEO" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2 uppercase tracking-wide">Domain</label>
                <input required className="w-full px-4 py-3 rounded-xl bg-surface-container-low focus:bg-surface-container-lowest text-on-surface outline-none focus:ring-2 focus:ring-primary/20" value={newProject.domain} onChange={e => setNewProject({...newProject, domain: e.target.value})} placeholder="acme.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2 uppercase tracking-wide">Client Name</label>
                <input className="w-full px-4 py-3 rounded-xl bg-surface-container-low focus:bg-surface-container-lowest text-on-surface outline-none focus:ring-2 focus:ring-primary/20" value={newProject.clientName} onChange={e => setNewProject({...newProject, clientName: e.target.value})} placeholder="Acme Inc." />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface mb-2 uppercase tracking-wide">Brand Color</label>
                <input type="color" className="w-16 h-12 p-1 rounded cursor-pointer" value={newProject.primaryColor} onChange={e => setNewProject({...newProject, primaryColor: e.target.value})} />
              </div>
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 rounded-xl bg-surface-container-high text-on-surface font-medium hover:bg-outline-variant transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white font-medium hover:opacity-90 transition-opacity">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
