import { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import AddMenuItemModal from './AddMenuItemModal';
import AddCategoryModal from './AddCategoryModal';

const MenuTable = ({ type }) => {
  const [items, setItems] = useState([
    {
      id: 1,
      nomFr: 'Pizza Margherita',
      nomAr: 'بيتزا مارغريتا',
      categorie: 'Pizzas',
      prix: '12.50€',
      disponible: true,
      descriptionFr: 'Tomate, mozzarella, basilic',
      descriptionAr: 'طماطم، موزاريلا، ريحان',
      image: 'https://placehold.co/100x100',
    },
    {
      id: 2,
      nomFr: 'Pizza 4 Fromages',
      nomAr: 'بيتزا أربعة أجبان',
      categorie: 'Pizzas',
      prix: '14.00€',
      disponible: true,
      descriptionFr: 'Mozzarella, gorgonzola, parmesan, chèvre',
      descriptionAr: 'موزاريلا، جورجونزولا، بارميزان، جبن الماعز',
      image: 'https://placehold.co/100x100',
    },
  ]);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState(null);

  const toggleAvailability = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, disponible: !item.disponible } : item
      )
    );
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setItems(items.filter((item) => item.id !== itemToDelete.id));
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const handleEditClick = (item) => {
    setItemToEdit(item);
    setEditModalOpen(true);
  };

  if (type === 'categories') {
    return (
      <>
        <Card className="bg-card text-card-foreground border-border shadow-sm">
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-foreground font-semibold">Nom (FR)</TableHead>
                    <TableHead className="text-foreground font-semibold">الاسم (AR)</TableHead>
                    <TableHead className="text-foreground font-semibold">Description (FR)</TableHead>
                    <TableHead className="text-foreground font-semibold">الوصف (AR)</TableHead>
                    <TableHead className="text-foreground font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow
                      key={item.id}
                      className="border-border hover:bg-gray-50 transition-colors"
                    >
                     <TableCell className="font-medium text-foreground">{item.nomFr}</TableCell>
                      <TableCell className="text-foreground" dir="rtl">{item.nomAr}</TableCell>
                      <TableCell className="text-foreground max-w-xs truncate">
                        {item.descriptionFr}
                      </TableCell>
                      <TableCell className="text-foreground max-w-xs truncate" dir="rtl">
                        {item.descriptionAr}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditClick(item)}
                            className="text-foreground hover:bg-accent hover:text-accent-foreground"
                          >
                            <Edit className="w-4 h-4" strokeWidth={2} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteClick(item)}
                            className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={2} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <AddCategoryModal
          open={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setItemToEdit(null);
          }}
          editCategory={itemToEdit}
        />
      </>
    );
  }

  return (
    <>
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground font-semibold">Image</TableHead>
                  <TableHead className="text-foreground font-semibold">Nom (FR)</TableHead>
                  <TableHead className="text-foreground font-semibold">الاسم (AR)</TableHead>
                  <TableHead className="text-foreground font-semibold">Catégorie</TableHead>
                  <TableHead className="text-foreground font-semibold">Prix</TableHead>
                  {type === 'boissons' && (
                    <TableHead className="text-foreground font-semibold">Volume</TableHead>
                  )}
                  <TableHead className="text-foreground font-semibold">Disponibilité</TableHead>
                  <TableHead className="text-foreground font-semibold text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow
                    key={item.id}
                    className="border-border hover:bg-gray-50 transition-colors"
                  >
                    <TableCell>
                      <img
                        src={item.image}
                        alt={item.nomFr}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{item.nomFr}</TableCell>
                    <TableCell className="text-foreground" dir="rtl">{item.nomAr}</TableCell>
                    <TableCell className="text-foreground">{item.categorie}</TableCell>
                    <TableCell className="text-foreground">{item.prix}</TableCell>
                    {type === 'boissons' && (
                      <TableCell className="text-foreground">330ml</TableCell>
                    )}
                    <TableCell>
                      <Switch
                        checked={item.disponible}
                        onCheckedChange={() => toggleAvailability(item.id)}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(item)}
                          className="text-foreground hover:bg-accent hover:text-accent-foreground"
                        >
                          <Edit className="w-4 h-4" strokeWidth={2} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteClick(item)}
                          className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={2} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-popover text-popover-foreground">
          <DialogHeader>
            <DialogTitle className="text-popover-foreground">Confirmer la suppression</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Êtes-vous sûr de vouloir supprimer "{itemToDelete?.nomFr}" ? Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <AddMenuItemModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setItemToEdit(null);
        }}
        type={type}
        editItem={itemToEdit}
      />
    </>
  );
};

export default MenuTable;
