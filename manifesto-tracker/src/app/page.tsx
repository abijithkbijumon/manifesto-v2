import { Navbar } from "@/components/layout/Navbar";
import { CountdownTimer } from "@/components/dashboard/CountdownTimer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getCategories, getPromises } from "@/lib/api";

export const dynamic = 'force-dynamic';

const CATEGORY_EMOJIS: Record<string, string> = {
  cat_01_flagship: "⭐",
  cat_02_social: "👥",
  cat_03_health: "🏥",
  cat_04_education: "🎓",
  cat_05_industry: "💻",
  cat_06_employment: "💼",
  cat_07_women: "👩",
  cat_08_housing: "🏠",
  cat_09_agriculture: "🌾",
  cat_10_wildlife: "🐘",
  cat_11_fisheries: "⚓",
  cat_12_scst_pwd: "🤝",
  cat_13_governance: "⚖️",
  cat_14_infrastructure: "🛣️",
  cat_15_environment: "♻️",
  cat_16_culture_sports: "🎨",
  cat_17_misc: "🌀"
};

function getCategoryEmoji(categoryId: string | null): string {
  if (!categoryId) return "📝";
  return CATEGORY_EMOJIS[categoryId] || "📝";
}

export default async function Home() {
  const [promises, categories] = await Promise.all([getPromises(), getCategories()]);

  // Calculate statistics
  const totalPromises = promises?.length || 0;
  const fulfilledCount = promises?.filter(p => p.status === 'fulfilled').length || 0;
  const inProgressCount = promises?.filter(p => p.status === 'in progress').length || 0;
  const pendingCount = promises?.filter(p => p.status === 'pending').length || 0;

  // Filter featured promises, fallback to first 6 if none are marked featured
  const featuredPromises = promises?.filter(p => p.featured) || [];
  const displayPromises = featuredPromises.length > 0 ? featuredPromises.slice(0, 6) : (promises || []).slice(0, 6);

  // Map category ID to Category Name
  const categoryMap = new Map((categories || []).map(c => [c.id, c.name]));

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#EBF5FF] rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-5%] w-[40vw] h-[60vw] max-w-[500px] max-h-[800px] bg-[#F0FDF4] rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] left-[10%] w-[60vw] h-[50vw] max-w-[700px] max-h-[600px] bg-[#E0E7FF] rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none -z-10" />
      <Navbar />
      
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Hero Section */}
        <section className="text-center mb-16 space-y-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#0B152A] tracking-tighter drop-shadow-sm">
            Governance Accountability
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
            Tracking the 2026–2031 Kerala UDF Manifesto Implementation
          </p>
          <div className="pt-4 flex justify-center">
            <div className="bg-white/80 backdrop-blur-sm border border-border shadow-sm rounded-full px-6 py-2 text-sm text-muted-foreground flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
              <span><strong>Chief Minister:</strong> V.D. Satheesan</span>
              <span className="hidden sm:inline opacity-50">•</span>
              <span><strong>Term:</strong> 18 May 2026 – 18 May 2031</span>
            </div>
          </div>

          <CountdownTimer />
        </section>

        {/* Statistics Dashboard */}
        <section className="mb-16 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "TOTAL PROMISES", value: totalPromises.toString(), color: "text-primary" },
            { label: "FULFILLED", value: fulfilledCount.toString(), color: "text-green-500" },
            { label: "IN PROGRESS", value: inProgressCount.toString(), color: "text-orange-500" },
            { label: "PENDING", value: pendingCount.toString(), color: "text-slate-800" },
          ].map((stat, idx) => (
            <Card key={idx} className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.03)] rounded-2xl text-center p-6">
              <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">{stat.label}</p>
              <p className={`text-3xl md:text-4xl font-extrabold tracking-tight ${stat.color}`}>{stat.value}</p>
            </Card>
          ))}
        </section>

        {/* Main Content Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          
          {/* Major Promises (Left Column) */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Featured Promises</h2>
              <div className="flex gap-2">
                <Badge variant="secondary" className="rounded-full px-4 py-1.5 bg-blue-50 text-primary hover:bg-blue-100 cursor-pointer border-none shadow-none font-bold">All Categories</Badge>
                <Badge variant="secondary" className="rounded-full px-4 py-1.5 bg-slate-100 text-muted-foreground hover:bg-slate-200 cursor-pointer border-none shadow-none font-bold">Latest</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {displayPromises.map((promise) => {
                const catName = categoryMap.get(promise.categoryId || "") || "Other";
                return (
                  <Card key={promise.id} className="overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white rounded-3xl p-6 flex flex-col hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                      <Badge variant="outline" className={`font-bold text-[10px] tracking-wider px-3 py-1 rounded-full border-none uppercase ${
                        promise.status === 'fulfilled' 
                          ? 'bg-green-100 text-green-700' 
                          : promise.status === 'in progress' 
                            ? 'bg-orange-100 text-orange-700' 
                            : 'bg-slate-100 text-slate-600'
                      }`}>
                        {promise.status || 'pending'}
                      </Badge>
                      <span className="text-xl" title={catName}>
                        {getCategoryEmoji(promise.categoryId)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-tight mb-2 text-foreground">{promise.title}</h3>
                    <p className="text-sm text-muted-foreground font-medium mb-6 flex-1 leading-relaxed line-clamp-3">
                      {promise.description || "No description available."}
                    </p>
                    <div className="mt-auto">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-semibold text-muted-foreground/80 uppercase">{catName}</span>
                        <span className="text-xs font-bold text-primary">{promise.progress || 0}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${promise.status === 'fulfilled' ? 'bg-green-500' : 'bg-primary'}`} 
                          style={{ width: `${promise.progress || 0}%` }} 
                        />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Link href="/promises" className="block w-full">
              <Button variant="outline" className="w-full rounded-full py-6 mt-4 border-primary text-primary hover:bg-blue-50 font-bold text-sm tracking-wide">
                View All {totalPromises} Promises →
              </Button>
            </Link>
          </div>

          {/* Recent Updates (Right Column) */}
          <div className="md:col-span-1">
            <Card className="bg-[#F8FAFC] border-none shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-6 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-8">
                <span className="text-primary font-bold text-xl">⚡</span>
                <h2 className="text-xl font-bold tracking-tight text-foreground">Recent Updates</h2>
              </div>
              
              <div className="space-y-6 flex-1 border-l-2 border-slate-200 ml-3 pl-6 relative">
                {[
                  { date: "MAY 20, 2026", title: "NYAY Scheme Disbursement", desc: "First batch of aid transferred to 1.2M bank accounts.", link: "View Evidence" },
                  { date: "MAY 19, 2026", title: "Agriculture Tech Tender", desc: "Global tenders invited for Smart Irrigation Mission.", link: "" },
                  { date: "MAY 18, 2026", title: "Government Swearing-In", desc: "V.D. Satheesan took oath as Chief Minister.", link: "" },
                ].map((update, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 bg-white border-2 border-slate-300 rounded-full" />
                    <p className="text-[10px] font-bold tracking-wider text-primary mb-1 uppercase">{update.date}</p>
                    <h4 className="text-sm font-bold text-foreground mb-1">{update.title}</h4>
                    <p className="text-xs text-muted-foreground font-medium mb-2 leading-relaxed">{update.desc}</p>
                    {update.link && <a href="#" className="text-xs font-bold text-primary underline underline-offset-2">{update.link}</a>}
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-primary rounded-2xl p-6 text-white text-center shadow-lg shadow-blue-500/20">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="bg-white/20 p-1.5 rounded-full">🛡️</span>
                  <h4 className="font-bold text-lg">Audit Integrity</h4>
                </div>
                <p className="text-xs text-blue-100 font-medium mb-6">Updates verified against public gazette notifications.</p>
                <Button className="w-full bg-white text-primary hover:bg-slate-50 font-bold rounded-full text-xs py-5">
                  Submit Feedback
                </Button>
              </div>
            </Card>
          </div>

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

