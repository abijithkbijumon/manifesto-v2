"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const TERM_START = new Date("2026-05-18T00:00:00+05:30");
const TERM_END = new Date("2031-05-18T00:00:00+05:30");

export function CountdownTimer() {
  const [mounted, setMounted] = useState(false);
  const [timeData, setTimeData] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    daysInOffice: 0,
    daysRemaining: 0,
  });

  useEffect(() => {
    setMounted(true);

    const updateTimer = () => {
      const now = new Date();
      const totalTermDays = Math.floor((TERM_END.getTime() - TERM_START.getTime()) / (1000 * 60 * 60 * 24));
      
      const daysInOffice = Math.max(0, Math.floor((now.getTime() - TERM_START.getTime()) / (1000 * 60 * 60 * 24)));
      const daysRemaining = Math.max(0, totalTermDays - daysInOffice);

      let diff = TERM_END.getTime() - now.getTime();
      if (diff < 0) diff = 0;

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      
      // Approximation for years and months for display
      const years = Math.floor(days / 365);
      const months = Math.floor((days % 365) / 30);
      const displayDays = Math.floor((days % 365) % 30);

      setTimeData({
        years,
        months,
        days: displayDays,
        hours,
        minutes,
        seconds,
        daysInOffice,
        daysRemaining,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return <div className="h-48 w-full bg-muted animate-pulse rounded-lg"></div>;
  }

  const pad = (num: number) => num.toString().padStart(2, '0');

  return (
    <Card className="w-full max-w-5xl mx-auto border-border/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white mt-12 relative z-10 overflow-hidden rounded-3xl">
      <div className="absolute right-[-5%] top-[10%] text-slate-100 opacity-60 pointer-events-none scale-150">
        <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      
      <CardContent className="p-8 md:p-12">
        <div className="flex flex-col items-center relative z-10">
          <h3 className="font-bold text-[10px] md:text-xs text-primary uppercase tracking-[0.2em] mb-12">
            Time Remaining in Government Term
          </h3>
          
          <div className="flex items-center justify-center gap-1 md:gap-4 w-full max-w-4xl">
            {[
              { label: "YEARS", value: pad(timeData.years) },
              { label: "MONTHS", value: pad(timeData.months) },
              { label: "DAYS", value: pad(timeData.days) },
              { label: "HOURS", value: pad(timeData.hours) },
              { label: "MINUTES", value: pad(timeData.minutes), isBlue: true },
              { label: "SECONDS", value: pad(timeData.seconds), isBlue: true },
            ].map((unit, index, arr) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <span className={`text-4xl md:text-7xl font-bold tracking-tighter ${unit.isBlue ? 'text-primary' : 'text-foreground'}`}>
                    {unit.value}
                  </span>
                  <span className="text-[8px] md:text-[9px] text-muted-foreground font-bold uppercase tracking-widest mt-4">
                    {unit.label}
                  </span>
                </div>
                {index < arr.length - 1 && (
                  <span className="text-3xl md:text-5xl font-light text-border mx-1 md:mx-3 -translate-y-4">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="w-full flex flex-col md:flex-row gap-8 md:gap-16 mt-16 pt-8">
            <div className="flex-1">
              <div className="flex justify-between items-end mb-3">
                <span className="text-[10px] md:text-xs text-muted-foreground font-bold uppercase tracking-wider">Days in Office</span>
                <span className="text-xl md:text-2xl font-bold text-foreground">{timeData.daysInOffice}</span>
              </div>
              <div className="w-full bg-blue-50 rounded-full h-2">
                <div className="bg-primary/20 h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-end mb-3">
                <span className="text-[10px] md:text-xs text-muted-foreground font-bold uppercase tracking-wider">Total Days Remaining</span>
                <span className="text-xl md:text-2xl font-bold text-primary">{timeData.daysRemaining}</span>
              </div>
              <div className="w-full bg-blue-50 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
