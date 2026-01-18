import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsCard = ({ title, value, icon: Icon, trend, trendUp, bgColor }) => {
  const [displayValue, setDisplayValue] = useState('0');
  const cardRef = useRef(null);

  useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    if (!isNaN(numericValue)) {
      let current = 0;
      const increment = numericValue / 30;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current).toString());
        }
      }, 30);
      return () => clearInterval(timer);
    } else {
      setDisplayValue(value);
    }
  }, [value]);

  return (
    <Card
      ref={cardRef}
      className={`${bgColor} border-none shadow-sm hover:shadow-md transition-shadow duration-300`}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-2">{title}</p>
            <h3 className="text-3xl font-bold text-foreground mb-2">{displayValue}</h3>
            <div className="flex items-center space-x-1">
              {trendUp ? (
                <TrendingUp className="w-4 h-4 text-success" strokeWidth={2} />
              ) : (
                <TrendingDown className="w-4 h-4 text-destructive" strokeWidth={2} />
              )}
              <span
                className={`text-sm font-medium ${
                  trendUp ? 'text-success' : 'text-destructive'
                }`}
              >
                {trend}
              </span>
            </div>
          </div>
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;