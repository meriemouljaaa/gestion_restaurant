import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const RecentOrders = () => {
  const orders = [
    {
      id: '#CMD-001',
      client: 'Jean Dupont',
      status: 'EN_PREPARATION',
      montant: '45.50€',
      date: '10/01/2024',
    },
    {
      id: '#CMD-002',
      client: 'Marie Martin',
      status: 'EN_ATTENTE',
      montant: '32.00€',
      date: '10/01/2024',
    },
    {
      id: '#CMD-003',
      client: 'Pierre Durand',
      status: 'TERMINEE',
      montant: '67.80€',
      date: '10/01/2024',
    },
    {
      id: '#CMD-004',
      client: 'Sophie Bernard',
      status: 'EN_PREPARATION',
      montant: '28.50€',
      date: '10/01/2024',
    },
    {
      id: '#CMD-005',
      client: 'Luc Petit',
      status: 'ANNULEE',
      montant: '15.00€',
      date: '10/01/2024',
    },
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      EN_ATTENTE: { label: 'En Attente', className: 'bg-warning text-warning-foreground' },
      EN_PREPARATION: { label: 'En Préparation', className: 'bg-blue-500 text-white' },
      TERMINEE: { label: 'Terminée', className: 'bg-success text-success-foreground' },
      ANNULEE: { label: 'Annulée', className: 'bg-gray-400 text-white' },
    };
    
    const config = statusConfig[status];
    return (
      <Badge className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="bg-card text-card-foreground border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-card-foreground">
          Commandes Récentes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-foreground font-semibold">Commande</TableHead>
                <TableHead className="text-foreground font-semibold">Client</TableHead>
                <TableHead className="text-foreground font-semibold">Statut</TableHead>
                <TableHead className="text-foreground font-semibold">Montant</TableHead>
                <TableHead className="text-foreground font-semibold">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow
                  key={order.id}
                  className="border-border hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                  <TableCell className="text-foreground">{order.client}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-foreground">{order.montant}</TableCell>
                  <TableCell className="text-foreground">{order.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentOrders;
