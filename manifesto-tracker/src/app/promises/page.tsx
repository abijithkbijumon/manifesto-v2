import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PromisesView } from "@/components/dashboard/PromisesView";
import { getCategories, getPromises } from "@/lib/api";

export const dynamic = 'force-dynamic';

export default async function PromisesPage() {
  const [promises, categories] = await Promise.all([getPromises(), getCategories()]);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#F8FAFC]">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#EBF5FF] rounded-full mix-blend-multiply filter blur-3xl opacity-75 pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-10%] w-[45vw] h-[55vw] max-w-[500px] max-h-[800px] bg-[#F0FDF4] rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] left-[5%] w-[55vw] h-[45vw] max-w-[700px] max-h-[600px] bg-[#E0E7FF] rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none -z-10" />

      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 relative z-10">
        
        {/* Header section */}
        <section className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-100 rounded-full px-4 py-1.5 text-xs text-primary font-bold shadow-sm">
            ✨ Kerala UDF Manifesto Tracker
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0B152A] tracking-tight">
            Manifesto Promises Directory
          </h1>
          <p className="text-sm md:text-base text-muted-foreground font-medium max-w-2xl leading-relaxed">
            Search, filter, and track all {promises.length} promises listed in the 2026–2031 UDF Manifesto. 
            Select categories below or use keyword searches to find specific governance agendas.
          </p>
        </section>

        {/* Dynamic Filtering Component */}
        <section className="mb-16">
          <PromisesView 
            initialPromises={promises} 
            categories={categories} 
          />
        </section>
      </main>

      <footer className="w-full bg-[#EEF2F6] border-t border-border mt-auto pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-1">
              <h3 className="font-bold text-xl text-foreground mb-4 tracking-tight">UDF Sarkar Promises</h3>
              <p className="text-sm text-muted-foreground font-medium max-w-xs leading-relaxed">
                An independent tracking initiative dedicated to civic accountability and radical transparency.
              </p>
            </div>
            <div className="md:col-span-1">
              <h4 className="font-bold text-xs uppercase tracking-widest text-primary mb-6">Platform</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div className="md:col-span-1">
              <h4 className="font-bold text-xs uppercase tracking-widest text-primary mb-6">Support</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Data Sources</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-300/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs font-medium text-muted-foreground">© 2026-2031 UDF Sarkar Promises. Built for transparency.</p>
            <div className="flex gap-6">
              <a href="#" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
