import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { FilterX, Search } from "lucide-react";
import type { DataFilters } from "@/hooks/use-data";
import { useFilterOptions } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";

interface FilterSidebarProps {
  filters: DataFilters;
  onFilterChange: (key: keyof DataFilters, value: string | undefined) => void;
  onReset: () => void;
}

export function FilterSidebar({ filters, onFilterChange, onReset }: FilterSidebarProps) {
  const { data: options, isLoading } = useFilterOptions();

  const handleValueChange = (key: keyof DataFilters) => (value: string) => {
    onFilterChange(key, value === "all" ? undefined : value);
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Search className="w-4 h-4 text-primary" />
          Filters
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onReset}
          className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <FilterX className="w-3.5 h-3.5 mr-1" />
          Reset
        </Button>
      </div>

      <ScrollArea className="flex-1 pr-4 -mr-4">
        <div className="space-y-6 pb-8">
          {/* Main Filters */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">End Year</Label>
              <Select value={filters.endYear || "all"} onValueChange={handleValueChange("endYear")}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="All Years" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  {options?.endYears.filter(Boolean).sort().map((year) => (
                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Topic</Label>
              <Select value={filters.topic || "all"} onValueChange={handleValueChange("topic")}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="All Topics" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Topics</SelectItem>
                  {options?.topic.filter(Boolean).sort().map((t) => (
                    <SelectItem key={t} value={t!}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sector</Label>
              <Select value={filters.sector || "all"} onValueChange={handleValueChange("sector")}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="All Sectors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sectors</SelectItem>
                  {options?.sectors.filter(Boolean).sort().map((s) => (
                    <SelectItem key={s} value={s!}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Region</Label>
              <Select value={filters.region || "all"} onValueChange={handleValueChange("region")}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="All Regions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  {options?.regions.filter(Boolean).sort().map((r) => (
                    <SelectItem key={r} value={r!}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Secondary Filters */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Advanced Filters</h4>
            
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">PEST Analysis</Label>
              <Select value={filters.pest || "all"} onValueChange={handleValueChange("pest")}>
                <SelectTrigger className="h-9 bg-background">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
                  {options?.pests.filter(Boolean).sort().map((p) => (
                    <SelectItem key={p} value={p!}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Country</Label>
              <Select value={filters.country || "all"} onValueChange={handleValueChange("country")}>
                <SelectTrigger className="h-9 bg-background">
                  <SelectValue placeholder="Any Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Country</SelectItem>
                  {options?.countries.filter(Boolean).sort().map((c) => (
                    <SelectItem key={c} value={c!}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Source</Label>
              <Select value={filters.source || "all"} onValueChange={handleValueChange("source")}>
                <SelectTrigger className="h-9 bg-background">
                  <SelectValue placeholder="Any Source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Source</SelectItem>
                  {options?.sources.filter(Boolean).sort().map((s) => (
                    <SelectItem key={s} value={s!}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
