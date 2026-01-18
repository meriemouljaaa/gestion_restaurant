import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';

const OrdersManagement = () => {
  const [orders, setOrders] = useState([
    {
      id: '#CMD-001',
      client: 'Jean Dupont',
      adresse: '123 Rue de la Paix, Paris',
      typeLivraison: 'livraison',
      status: 'EN_PREPARATION',
      montant: '45.50€',
      date: '2024-01-10',
      heure: '14:30',
      items: ['Pizza Margherita x2', 'Coca-Cola x1'],
    },
    {
      id: '#CMD-002',
      client: 'Marie Martin',
      adresse: '456 Avenue des Champs, Lyon',
      typeLivraison: 'livraison',
      status: 'EN_ATTENTE',
      montant: '32.00€',
      date: '2024-01-10',
      heure: '14:25',
      items: ['Pâtes Carbonara x1', 'Salade César x1'],
    },
    {
      id: '#CMD-003',
      client: 'Pierre Durand',
      adresse: 'Sur place',
      typeLivraison: 'sur_place',
      status: 'TERMINEE',
      montant: '67.80€',
      date: '2024-01-10',
      heure: '14:15',
      items: ['Pizza 4 Fromages x3', 'Tiramisu x2'],
    },
    {
        id: '#CMD-004',
        client: 'Sophie Bernard',
        adresse: '789 Boulevard Saint-Michel, Marseille',
        typeLivraison: 'livraison',
        status: 'EN_PREPARATION',
        montant: '28.50€',
        date: '2024-01-09',
        heure: '14:10',
        items: ['Salade Niçoise x1', 'Eau minérale x2'],
      },
      {
        id: '#CMD-005',
        client: 'Luc Petit',
        adresse: 'Sur place',
        typeLivraison: 'sur_place',
        status: 'ANNULEE',
        montant: '15.00€',
        date: '2024-01-09',
        heure: '14:05',
        items: ['Pizza Margherita x1'],
      },
    ]);
  
    const [expandedRow, setExpandedRow] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterDate, setFilterDate] = useState('');
  
    const updateOrderStatus = (orderId, newStatus) => {
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    };
  
    const getStatusBadge = (status) => {
      const statusConfig = {
        EN_ATTENTE: { label: 'En Attente', className: 'bg-warning text-warning-foreground' },
        EN_PREPARATION: { label: 'En Préparation', className: 'bg-blue-500 text-white' },
        TERMINEE: { label: 'Terminée', className: 'bg-success text-success-foreground' },
        ANNULEE: { label: 'Annulée', className: 'bg-gray-400 text-white' },
      };
  
      const config = statusConfig[status];
      return <Badge className={config.className}>{config.label}</Badge>;
    };
  
    const filteredOrders = orders.filter((order) => {
      const statusMatch = filterStatus === 'all' || order.status === filterStatus;
      const dateMatch = !filterDate || order.date === filterDate;
      return statusMatch && dateMatch;
    });
    return (
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Gestion des Commandes</h1>
            <p className="text-muted-foreground">Suivez et gérez toutes vos commandes en temps réel</p>
          </div>
    
          {/* Filters */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Filter className="w-5 h-5 text-foreground" strokeWidth={2} />
                <h3 className="text-lg font-semibold text-foreground">Filtres</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="filter-status" className="text-foreground">
                    Statut
                  </Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger id="filter-status" className="bg-background text-foreground border-border">
                      <SelectValue placeholder="Tous les statuts" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover text-popover-foreground">
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="EN_ATTENTE">En Attente</SelectItem>
                      <SelectItem value="EN_PREPARATION">En Préparation</SelectItem>
                      <SelectItem value="TERMINEE">Terminée</SelectItem>
                      <SelectItem value="ANNULEE">Annulée</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="filter-date" className="text-foreground">
                    Date
                  </Label>
                  <Input
                    id="filter-date"
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="bg-background text-foreground border-border"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

           {/* Orders Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground font-semibold w-12"></TableHead>
                  <TableHead className="text-foreground font-semibold">ID Commande</TableHead>
                  <TableHead className="text-foreground font-semibold">Client</TableHead>
                  <TableHead className="text-foreground font-semibold">Adresse</TableHead>
                  <TableHead className="text-foreground font-semibold">Statut</TableHead>
                  <TableHead className="text-foreground font-semibold">Montant</TableHead>
                  <TableHead className="text-foreground font-semibold">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <>
                    <TableRow
                      key={order.id}
                      className="border-border hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() =>
                        setExpandedRow(expandedRow === order.id ? null : order.id)
                      }
                    >
                      <TableCell>
                        {expandedRow === order.id ? (
                          <ChevronUp className="w-4 h-4 text-foreground" strokeWidth={2} />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-foreground" strokeWidth={2} />
                        )}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                      <TableCell className="text-foreground">{order.client}</TableCell>
                      <TableCell className="text-foreground max-w-xs truncate">
                        {order.typeLivraison === 'livraison' ? order.adresse : 'Sur place'}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={order.status}
                          onValueChange={(value) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger
                            className="w-[180px] border-none p-0 h-auto focus:ring-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <SelectValue>{getStatusBadge(order.status)}</SelectValue>
                          </SelectTrigger>
                          <SelectContent className="bg-popover text-popover-foreground">
                            <SelectItem value="EN_ATTENTE">En Attente</SelectItem>
                            <SelectItem value="EN_PREPARATION">En Préparation</SelectItem>
                            <SelectItem value="TERMINEE">Terminée</SelectItem>
                            <SelectItem value="ANNULEE">Annulée</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-foreground font-semibold">{order.montant}</TableCell>
                      <TableCell className="text-foreground">
                        {order.date} à {order.heure}
                      </TableCell>
                    </TableRow>
                    {expandedRow === order.id && (
                      <TableRow className="border-border bg-gray-50">
                        <TableCell colSpan={7} className="p-4">
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-semibold text-foreground mb-2">Détails de la commande:</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">Type de commande</p>
                                  <p className="text-foreground font-medium">
                                    {order.typeLivraison === 'livraison' ? 'Livraison' : 'Sur place'}
                                  </p>
                                </div>
                                {order.typeLivraison === 'livraison' && (
                                  <div>
                                    <p className="text-sm text-muted-foreground">Adresse de livraison</p>
                                    <p className="text-foreground font-medium">{order.adresse}</p>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-foreground mb-2">Articles commandés:</h4>
                              <ul className="list-disc list-inside space-y-1">
                                {order.items.map((item, index) => (
                                  <li key={index} className="text-foreground">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrdersManagement;
