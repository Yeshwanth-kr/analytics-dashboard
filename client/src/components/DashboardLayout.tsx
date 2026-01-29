import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Menu, 
  X,
  Filter,
  BarChart3,
  Globe,
  PieChart,
  LineChart
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export function DashboardLayout({ children, sidebar }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-body">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-lg">InSight</span>
        </div>
        <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] p-0">
            {sidebar}
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[280px] flex-col border-r border-border h-screen sticky top-0 bg-card/30 backdrop-blur-sm overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl tracking-tight">InSight</h1>
              <p className="text-xs text-muted-foreground font-medium">Analytics Dashboard</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
          {sidebar}
        </div>

        <div className="p-4 border-t border-border/50 bg-muted/20">
          <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-muted-foreground group-hover:text-foreground transition-colors">
              <Settings className="w-4 h-4" />
            </div>
            <div className="text-sm">
              <p className="font-medium">Settings</p>
              <p className="text-xs text-muted-foreground">Manage preferences</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        <div className="h-full flex flex-col">
          {/* Top Bar */}
          <header className="h-16 border-b border-border/50 bg-background/50 backdrop-blur-sm px-6 md:px-8 flex items-center justify-between sticky top-0 z-20">
            <h2 className="font-display font-semibold text-lg text-foreground/80">Dashboard Overview</h2>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden sm:block">
                Last updated: <span className="font-medium text-foreground">Just now</span>
              </div>
            </div>
          </header>

          <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
