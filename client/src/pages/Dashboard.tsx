import { useState } from 'react';
import { useDataPoints, type DataFilters } from '@/hooks/use-data';
import { DashboardLayout } from '@/components/DashboardLayout';
import { FilterSidebar } from '@/components/FilterSidebar';
import { MetricCard } from '@/components/MetricCard';
import { 
  IntensityLikelihoodScatter, 
  RelevanceByYear, 
  TopicDistribution, 
  RegionBarChart 
} from '@/components/Charts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Activity, 
  Target, 
  Zap, 
  Database, 
  AlertCircle,
  TrendingUp 
} from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const [filters, setFilters] = useState<DataFilters>({});

  const { data: dataPoints, isLoading, isError } = useDataPoints(filters);
  console.log(dataPoints)

  const handleFilterChange = (key: keyof DataFilters, value: string | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleReset = () => setFilters({});

  // Calculations for summary cards
  const summary = dataPoints ? {
    count: dataPoints.length,
    avgIntensity: Math.round(dataPoints.reduce((acc, curr) => acc + (curr.intensity || 0), 0) / (dataPoints.length || 1)),
    avgLikelihood: Math.round(dataPoints.reduce((acc, curr) => acc + (curr.likelihood || 0), 0) / (dataPoints.length || 1)),
    avgRelevance: Math.round(dataPoints.reduce((acc, curr) => acc + (curr.relevance || 0), 0) / (dataPoints.length || 1)),
  } : null;

  if (isError) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-destructive">
        <div className="text-center space-y-4">
          <AlertCircle className="w-12 h-12 mx-auto" />
          <h2 className="text-2xl font-bold">Failed to load data</h2>
          <p className="text-muted-foreground">Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout 
      sidebar={
        <FilterSidebar 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          onReset={handleReset} 
        />
      }
    >
      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)
        ) : (
          <>
            <MetricCard 
              title="Total Records" 
              value={summary!.count} 
              icon={Database}
              description="Filtered data points"
              className="bg-gradient-to-br from-card to-card/50"
            />
            <MetricCard 
              title="Avg Intensity" 
              value={summary!.avgIntensity} 
              icon={Zap}
              trend={{ value: 12, isPositive: true }}
              className="bg-gradient-to-br from-card to-card/50"
            />
            <MetricCard 
              title="Avg Likelihood" 
              value={summary!.avgLikelihood} 
              icon={Target}
              trend={{ value: 5, isPositive: false }}
              className="bg-gradient-to-br from-card to-card/50"
            />
            <MetricCard 
              title="Avg Relevance" 
              value={summary!.avgRelevance} 
              icon={Activity}
              description="Impact score"
              className="bg-gradient-to-br from-card to-card/50"
            />
          </>
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scatter Plot */}
        <Card className="col-span-1 lg:col-span-2 shadow-sm border-border/60 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Intensity vs. Likelihood
            </CardTitle>
            <CardDescription>
              Correlation between impact intensity and likelihood of occurrence. 
              Bubble size represents relevance.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-0">
            {isLoading ? <Skeleton className="h-[350px] w-full" /> : <IntensityLikelihoodScatter data={dataPoints!} />}
          </CardContent>
        </Card>

        {/* Line Chart */}
        <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Relevance Trends</CardTitle>
            <CardDescription>Average relevance score over time</CardDescription>
          </CardHeader>
          <CardContent className="pl-0">
            {isLoading ? <Skeleton className="h-[300px] w-full" /> : <RelevanceByYear data={dataPoints!} />}
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Topic Distribution</CardTitle>
            <CardDescription>Top themes in the filtered dataset</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-[300px] w-full" /> : <TopicDistribution data={dataPoints!} />}
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="col-span-1 lg:col-span-2 shadow-sm border-border/60 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Regional Analysis</CardTitle>
            <CardDescription>Distribution of insights across different regions</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-[300px] w-full" /> : <RegionBarChart data={dataPoints!} />}
          </CardContent>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="shadow-sm border-border/60">
        <CardHeader>
          <CardTitle>Recent Insights</CardTitle>
          <CardDescription>Detailed view of the latest data points</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border/50 overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[300px]">Insight</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead className="text-right">Intensity</TableHead>
                  <TableHead className="text-right">Likelihood</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-10" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-10 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-10 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : dataPoints && dataPoints.length > 0 ? (
                  dataPoints.slice(0, 10).map((point) => (
                    <TableRow key={point.id} className="hover:bg-muted/20">
                      <TableCell className="font-medium truncate max-w-[300px]" title={point.insight || ''}>
                        {point.insight}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal bg-blue-50/50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800">
                          {point.topics}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{point.region}</TableCell>
                      <TableCell>{point.year || point.endYear || '-'}</TableCell>
                      <TableCell className="text-right font-medium text-foreground">{point.intensity}</TableCell>
                      <TableCell className="text-right text-muted-foreground">{point.likelihood}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No results found for current filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
