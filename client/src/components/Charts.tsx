import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
  Cell, 
  Legend, 
  Line, 
  LineChart, 
  Pie, 
  PieChart, 
  ResponsiveContainer, 
  Scatter, 
  ScatterChart, 
  Tooltip, 
  XAxis, 
  YAxis,
  ZAxis
} from "recharts";
import { DataPoint } from "@shared/schema";

interface ChartProps {
  data: DataPoint[];
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--primary))',
];

export function IntensityLikelihoodScatter({ data }: ChartProps) {
  const chartData = data
    .filter(d => d.intensity && d.likelihood && d.relevance)
    .map(d => ({
      x: d.intensity,
      y: d.likelihood,
      z: d.relevance,
      name: d.title || d.topic
    }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
        <XAxis 
          type="number" 
          dataKey="x" 
          name="Intensity" 
          label={{ value: 'Intensity', position: 'bottom', offset: 0, style: { fill: 'hsl(var(--muted-foreground))' } }}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis 
          type="number" 
          dataKey="y" 
          name="Likelihood" 
          label={{ value: 'Likelihood', angle: -90, position: 'insideLeft', style: { fill: 'hsl(var(--muted-foreground))' } }}
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <ZAxis type="number" dataKey="z" range={[50, 400]} name="Relevance" />
        <Tooltip 
          cursor={{ strokeDasharray: '3 3' }} 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--popover))', 
            borderColor: 'hsl(var(--border))', 
            borderRadius: 'var(--radius)',
            color: 'hsl(var(--popover-foreground))',
            boxShadow: 'var(--shadow-lg)'
          }} 
        />
        <Scatter name="Insights" data={chartData} fill="hsl(var(--primary))" fillOpacity={0.6} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export function RelevanceByYear({ data }: ChartProps) {
  const chartData = data
    .filter(d => d.year && d.relevance)
    .reduce((acc, curr) => {
      const year = curr.year!;
      if (!acc[year]) acc[year] = { year, relevance: 0, count: 0 };
      acc[year].relevance += curr.relevance!;
      acc[year].count += 1;
      return acc;
    }, {} as Record<number, { year: number, relevance: number, count: number }>);

  const formattedData = Object.values(chartData)
    .map(d => ({ year: d.year, avgRelevance: Math.round(d.relevance / d.count) }))
    .sort((a, b) => a.year - b.year);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={formattedData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
        <XAxis 
          dataKey="year" 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
          axisLine={false}
          tickLine={false}
        />
        <YAxis 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
          axisLine={false}
          tickLine={false}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--popover))', 
            borderColor: 'hsl(var(--border))', 
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-lg)'
          }}
        />
        <Line 
          type="monotone" 
          dataKey="avgRelevance" 
          stroke="hsl(var(--chart-2))" 
          strokeWidth={3} 
          dot={{ r: 4, fill: 'hsl(var(--chart-2))' }} 
          activeDot={{ r: 6 }} 
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function TopicDistribution({ data }: ChartProps) {
  const topicCounts = data.reduce((acc, curr) => {
    const topic = curr.topic || 'Unknown';
    acc[topic] = (acc[topic] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(topicCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 7);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : ''}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--popover))', 
            borderColor: 'hsl(var(--border))', 
            borderRadius: 'var(--radius)' 
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function RegionBarChart({ data }: ChartProps) {
  const regionCounts = data.reduce((acc, curr) => {
    const region = curr.region || 'Unknown';
    if (region === 'Unknown' || region === '') return acc;
    acc[region] = (acc[region] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(regionCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
        <XAxis type="number" hide />
        <YAxis 
          dataKey="name" 
          type="category" 
          width={100} 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip 
          cursor={{ fill: 'hsl(var(--muted)/0.3)' }}
          contentStyle={{ 
            backgroundColor: 'hsl(var(--popover))', 
            borderColor: 'hsl(var(--border))', 
            borderRadius: 'var(--radius)' 
          }}
        />
        <Bar dataKey="value" fill="hsl(var(--chart-4))" radius={[0, 4, 4, 0]} barSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
}
