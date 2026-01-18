import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { gsap } from 'gsap';

const CategoryChart = () => {
  const chartRef = useRef(null);

  const data = [
    { name: 'Pizzas', value: 45 },
    { name: 'Pâtes', value: 25 },
    { name: 'Salades', value: 15 },
    { name: 'Boissons', value: 15 },
  ];

  const COLORS = ['hsl(0, 59%, 48%)', 'hsl(159, 86%, 17%)', 'hsl(38, 92%, 50%)', 'hsl(141, 53%, 48%)'];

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
          Performance par Catégorie
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1000}
              animationEasing="ease-in-out"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(210, 16%, 86%)',
                borderRadius: '8px',
                color: 'hsl(0, 0%, 10%)',
              }}
            />
            <Legend
              wrapperStyle={{
                color: 'hsl(0, 0%, 10%)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default CategoryChart;
