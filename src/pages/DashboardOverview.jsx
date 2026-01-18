import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentOrders from "@/components/dashboard/RecentOrders";
import { ShoppingCart, Clock, ChefHat, CheckCircle } from "lucide-react";

const DashboardOverview = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll(".animate-item");
      gsap.fromTo(
        elements,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, []);

  const stats = [
    {
      title: "Total Commandes du Jour",
      value: "42",
      icon: ShoppingCart,
      trend: "+8%",
      trendUp: true,
      bgColor: "bg-red-50",
    },
    {
      title: "Commandes en Attente",
      value: "8",
      icon: Clock,
      trend: "+2",
      trendUp: true,
      bgColor: "bg-orange-50",
    },
    {
      title: "Commandes en Préparation",
      value: "12",
      icon: ChefHat,
      trend: "+5",
      trendUp: true,
      bgColor: "bg-blue-50",
    },
    {
      title: "Commandes Terminées",
      value: "22",
      icon: CheckCircle,
      trend: "+15",
      trendUp: true,
      bgColor: "bg-green-50",
    },
  ];

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="animate-item">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Tableau de Bord
        </h1>
        <p className="text-muted-foreground">
          Bienvenue sur votre dashboard de gestion
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="animate-item">
            <StatsCard {...stat} />
          </div>
        ))}
      </div>

      <div className="animate-item">
        <RecentOrders />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-item">
        <div className="rounded-lg overflow-hidden shadow-sm">
          <img
            src="src\assets\pizza.jpg"
            alt="chef plating italian dish"
            width="1200"
            height="600"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
        </div>
        <div className="rounded-lg overflow-hidden shadow-sm">
          <img
            src="src\assets\iced-coffee.jpg"
            alt="assorted pizzas on wooden table"
            width="1000"
            height="500"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
        </div>
        <div className="rounded-lg overflow-hidden shadow-sm">
          <img
            src="src\assets\pizza-tranche.jpg"
            alt="restaurant staff checking orders"
            width="1000"
            height="600"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
