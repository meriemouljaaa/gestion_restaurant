import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { gsap } from 'gsap';

const SalesChart = () => {
  const chartRef = useRef(null);

  const data = [
    { name: 'Lun', ventes: 2400 },
    { name: 'Mar', ventes: 1398 },
    { name: 'Mer', ventes: 9800 },
    { name: 'Jeu', ventes: 3908 },
    { name: 'Ven', ventes: 4800 },
    { name: 'Sam', ventes: 3800 },
    { name: 'Dim', ventes: 4300 },
  ];

  useEffect(() => {
    if (chartRef.current) {
      gsap.fromTo(
        chartRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <Card ref={chartRef} className="bg-card text-card-foreground border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-card-foreground">
          Tendances des Ventes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(0, 59%, 48%)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(0, 59%, 48%)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 16%, 86%)" />
            <XAxis dataKey="name" stroke="hsl(210, 10%, 33%)" />
            <YAxis stroke="hsl(210, 10%, 33%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(210, 16%, 86%)',
                borderRadius: '8px',
                color: 'hsl(0, 0%, 10%)',
              }}
            />
            <Line
              type="monotone"
              dataKey="ventes"
              stroke="hsl(0, 59%, 48%)"
              strokeWidth={3}
              fill="url(#colorVentes)"
              animationDuration={1000}
              animationEasing="ease-in-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SalesChart;
