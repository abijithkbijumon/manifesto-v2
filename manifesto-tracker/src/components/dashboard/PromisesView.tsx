"use client";

import React, { useState, useMemo } from "react";
import { 
  Search, 
  X, 
  RotateCcw, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  AlertCircle 
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface PromiseData {
  id: string;
  title: string;
  description?: string;
  categoryId: string | null;
  status: string;
  progress: number;
  featured: boolean;
  priority: string;
}

interface PromisesViewProps {
  initialPromises: PromiseData[];
  categories: Category[];
}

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

export function PromisesView({ initialPromises, categories }: PromisesViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPriority, setSelectedPriority] = useState("all");

  // Calculate status counts based on overall search and category filter (or static overall counts)
  const statusCounts = useMemo(() => {
    return {
      all: initialPromises.length,
      pending: initialPromises.filter(p => p.status === 'pending').length,
      'in progress': initialPromises.filter(p => p.status === 'in progress').length,
      fulfilled: initialPromises.filter(p => p.status === 'fulfilled').length,
    };
  }, [initialPromises]);

  // Calculate promise counts per category (static overall)
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    initialPromises.forEach(p => {
      if (p.categoryId) {
        counts.set(p.categoryId, (counts.get(p.categoryId) || 0) + 1);
      }
    });
    return counts;
  }, [initialPromises]);

  // Map category ID to Category Object
  const categoryMap = useMemo(() => {
    return new Map(categories.map(c => [c.id, c]));
  }, [categories]);

  // Filter logic
  const filteredPromises = useMemo(() => {
    return initialPromises.filter(promise => {
      const matchesSearch = 
        promise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (promise.description || "").toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategoryId === "all" || promise.categoryId === selectedCategoryId;
      
      const matchesStatus = selectedStatus === "all" || promise.status === selectedStatus;
      
      const matchesPriority = selectedPriority === "all" || promise.priority === selectedPriority;

      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    });
  }, [initialPromises, searchTerm, selectedCategoryId, selectedStatus, selectedPriority]);

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategoryId("all");
    setSelectedStatus("all");
    setSelectedPriority("all");
  };

  const hasActiveFilters = searchTerm !== "" || selectedCategoryId !== "all" || selectedStatus !== "all" || selectedPriority !== "all";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      
      {/* Filters Sidebar (Hidden on mobile, beautiful sticky sidebar on desktop) */}
      <div className="lg:col-span-1 space-y-6">
        
        {/* Search Panel */}
        <Card className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-6">
          <h3 className="font-bold text-sm text-[#0B152A] mb-4 flex items-center gap-2">
            <Search className="h-4 w-4 text-primary" />
            Search Promise
          </h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-border/80 rounded-2xl pl-4 pr-10 py-3 text-sm font-medium text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-inner"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground p-0.5 rounded-full hover:bg-slate-200 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Card>

        {/* Category Filter - Mobile Select / Desktop Sidebar list */}
        <Card className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-6">
          <h3 className="font-bold text-sm text-[#0B152A] mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Categories
          </h3>
          
          {/* Mobile Categories Dropdown */}
          <div className="block lg:hidden">
            <select
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              className="w-full bg-slate-50 border border-border/80 rounded-2xl px-4 py-3 text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
            >
              <option value="all">All Categories ({initialPromises.length})</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {CATEGORY_EMOJIS[cat.id] || "📝"} {cat.name} ({categoryCounts.get(cat.id) || 0})
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Categories List */}
          <div className="hidden lg:block max-h-[420px] overflow-y-auto pr-1 space-y-1 scrollbar-thin scrollbar-thumb-slate-200">
            <button
              onClick={() => setSelectedCategoryId("all")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between ${
                selectedCategoryId === "all"
                  ? "bg-primary text-white shadow-md shadow-blue-500/20"
                  : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>📁</span>
                <span>All Categories</span>
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                selectedCategoryId === "all" ? "bg-white/20 text-white" : "bg-slate-100 text-muted-foreground"
              }`}>
                {initialPromises.length}
              </span>
            </button>

            {categories.map(cat => {
              const isSelected = selectedCategoryId === cat.id;
              const count = categoryCounts.get(cat.id) || 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-primary text-white shadow-md shadow-blue-500/20"
                      : "text-muted-foreground hover:bg-slate-50 hover:text-foreground"
                  }`}
                  title={cat.description}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span>{CATEGORY_EMOJIS[cat.id] || "📝"}</span>
                    <span className="truncate">{cat.name}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ml-2 ${
                    isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-muted-foreground"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Priority Filter */}
        <Card className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-6">
          <h3 className="font-bold text-sm text-[#0B152A] mb-4 flex items-center gap-2">
            🛡️ Priority Level
          </h3>
          <div className="flex flex-wrap lg:flex-col gap-2">
            {[
              { id: "all", name: "All Priorities" },
              { id: "high", name: "🔥 High Priority" },
              { id: "medium", name: "⚡ Medium Priority" },
              { id: "low", name: "🟢 Low Priority" }
            ].map(prio => (
              <button
                key={prio.id}
                onClick={() => setSelectedPriority(prio.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-left transition-all ${
                  selectedPriority === prio.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-50 text-muted-foreground hover:bg-slate-100 hover:text-foreground"
                }`}
              >
                {prio.name}
              </button>
            ))}
          </div>
        </Card>

      </div>

      {/* Main Promises List View */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Top Control Bar */}
        <Card className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          
          {/* Status Tab buttons */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-2xl w-fit">
            {[
              { id: "all", label: "All Statuses", count: statusCounts.all, icon: Sparkles },
              { id: "pending", label: "Pending", count: statusCounts.pending, icon: Clock },
              { id: "in progress", label: "In Progress", count: statusCounts['in progress'], icon: AlertCircle },
              { id: "fulfilled", label: "Fulfilled", count: statusCounts.fulfilled, icon: CheckCircle }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = selectedStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedStatus(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold tracking-tight transition-all uppercase ${
                    isActive
                      ? "bg-white text-[#0B152A] shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${
                    isActive 
                      ? tab.id === 'fulfilled' 
                        ? 'text-green-500' 
                        : tab.id === 'in progress' 
                          ? 'text-orange-500' 
                          : 'text-primary'
                      : 'text-muted-foreground/60'
                  }`} />
                  <span>{tab.label}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    isActive ? "bg-slate-100 text-slate-800" : "bg-slate-200/50 text-muted-foreground"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Counts and clear filter button */}
          <div className="flex items-center gap-3 self-end sm:self-center">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              {filteredPromises.length} of {initialPromises.length} matches
            </span>
            {hasActiveFilters && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleResetFilters}
                className="text-primary hover:text-primary-hover font-bold hover:bg-blue-50/50 rounded-full text-xs"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Reset
              </Button>
            )}
          </div>
        </Card>

        {/* Filter Indicators */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-muted-foreground font-semibold">Active filters:</span>
            {searchTerm && (
              <Badge variant="secondary" className="bg-blue-50 text-primary border-none rounded-full py-1 pl-3 pr-1 font-bold flex items-center gap-1">
                Search: &quot;{searchTerm}&quot;
                <button onClick={() => setSearchTerm("")} className="hover:bg-blue-100 p-0.5 rounded-full"><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {selectedCategoryId !== "all" && (
              <Badge variant="secondary" className="bg-blue-50 text-primary border-none rounded-full py-1 pl-3 pr-1 font-bold flex items-center gap-1">
                Category: {categoryMap.get(selectedCategoryId)?.name}
                <button onClick={() => setSelectedCategoryId("all")} className="hover:bg-blue-100 p-0.5 rounded-full"><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {selectedStatus !== "all" && (
              <Badge variant="secondary" className="bg-blue-50 text-primary border-none rounded-full py-1 pl-3 pr-1 font-bold flex items-center gap-1">
                Status: {selectedStatus}
                <button onClick={() => setSelectedStatus("all")} className="hover:bg-blue-100 p-0.5 rounded-full"><X className="h-3 w-3" /></button>
              </Badge>
            )}
            {selectedPriority !== "all" && (
              <Badge variant="secondary" className="bg-blue-50 text-primary border-none rounded-full py-1 pl-3 pr-1 font-bold flex items-center gap-1">
                Priority: {selectedPriority}
                <button onClick={() => setSelectedPriority("all")} className="hover:bg-blue-100 p-0.5 rounded-full"><X className="h-3 w-3" /></button>
              </Badge>
            )}
          </div>
        )}

        {/* Promises Grid */}
        {filteredPromises.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPromises.map((promise) => {
              const cat = categoryMap.get(promise.categoryId || "");
              return (
                <Card 
                  key={promise.id} 
                  className="overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] bg-white rounded-3xl p-6 flex flex-col hover:-translate-y-1 relative"
                >
                  {/* Featured ribbon / dot */}
                  {promise.featured && (
                    <div className="absolute right-0 top-0 bg-yellow-400 text-yellow-950 text-[9px] font-extrabold uppercase px-3 py-1 rounded-bl-2xl tracking-wider flex items-center gap-1 shadow-sm">
                      <Sparkles className="h-2.5 w-2.5" /> Featured
                    </div>
                  )}

                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline" className={`font-bold text-[10px] tracking-wider px-3 py-1 rounded-full border-none uppercase ${
                      promise.status === 'fulfilled' 
                        ? 'bg-green-100 text-green-700' 
                        : promise.status === 'in progress' 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'bg-slate-100 text-slate-600'
                    }`}>
                      {promise.status}
                    </Badge>
                    
                    <div className="flex gap-2">
                      {promise.priority === 'high' && (
                        <Badge variant="secondary" className="bg-red-50 text-red-700 border-none font-bold text-[9px] rounded-full px-2 py-0.5 uppercase">
                          High Priority
                        </Badge>
                      )}
                      <span className="text-xl" title={cat?.name || "Other"}>
                        {getCategoryEmoji(promise.categoryId)}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold leading-tight mb-2 text-foreground pr-10">{promise.title}</h3>
                  <p className="text-xs text-muted-foreground font-medium mb-6 flex-1 leading-relaxed">
                    {promise.description || "No description available for this promise."}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-bold text-muted-foreground/80 uppercase truncate max-w-[200px]" title={cat?.name}>
                        {cat?.name || "Other category"}
                      </span>
                      <span className="text-xs font-bold text-primary">{promise.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${promise.status === 'fulfilled' ? 'bg-green-500' : 'bg-primary'}`} 
                        style={{ width: `${promise.progress}%` }} 
                      />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <Card className="bg-white border-border/40 shadow-[0_4px_20px_rgb(0,0,0,0.02)] rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
            <div className="bg-slate-50 p-4 rounded-full text-muted-foreground/40 mb-4">
              <Search className="h-10 w-10" />
            </div>
            <h4 className="font-extrabold text-[#0B152A] text-lg mb-2">No Matches Found</h4>
            <p className="text-sm text-muted-foreground max-w-sm font-medium mb-6 leading-relaxed">
              We couldn&apos;t find any promises matching your search filters. Try selecting a different category or resetting active parameters.
            </p>
            <Button 
              onClick={handleResetFilters}
              className="bg-primary text-white hover:bg-primary-hover font-bold rounded-full text-xs px-6 py-4 shadow-md shadow-blue-500/10"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-2" />
              Reset Filters
            </Button>
          </Card>
        )}
      </div>

    </div>
  );
}
