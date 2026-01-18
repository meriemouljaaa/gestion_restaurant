import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const AddCategoryModal = ({ open, onClose, editCategory = null }) => {
  const [formData, setFormData] = useState({
    nomFr: editCategory?.nomFr || '',
    nomAr: editCategory?.nomAr || '',
    descriptionFr: editCategory?.descriptionFr || '',
    descriptionAr: editCategory?.descriptionAr || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Category data:', formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-popover text-popover-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-popover-foreground">
            {editCategory ? 'Modifier' : 'Ajouter'} une catégorie
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* French Name */}
          <div className="space-y-2">
            <Label htmlFor="nomFr" className="text-popover-foreground">
              Nom de la catégorie (Français) *
            </Label>
            <Input
              id="nomFr"
              value={formData.nomFr}
              onChange={(e) => setFormData({ ...formData, nomFr: e.target.value })}
              placeholder="Pizzas"
              className="bg-background text-foreground border-border"
              required
            />
          </div>

      {/* Arabic Name */}
      <div className="space-y-2">
            <Label htmlFor="nomAr" className="text-popover-foreground">
              اسم الفئة (العربية) *
            </Label>
            <Input
              id="nomAr"
              value={formData.nomAr}
              onChange={(e) => setFormData({ ...formData, nomAr: e.target.value })}
              placeholder="بيتزا"
              className="bg-background text-foreground border-border text-right"
              dir="rtl"
              required
            />
          </div>

          {/* French Description */}
          <div className="space-y-2">
            <Label htmlFor="descriptionFr" className="text-popover-foreground">
              Description (Français) *
            </Label>
            <Textarea
              id="descriptionFr"
              value={formData.descriptionFr}
              onChange={(e) => setFormData({ ...formData, descriptionFr: e.target.value })}
              placeholder="Nos délicieuses pizzas italiennes"
              className="bg-background text-foreground border-border min-h-[80px]"
              required
            />
          </div>

          {/* Arabic Description */}
          <div className="space-y-2">
            <Label htmlFor="descriptionAr" className="text-popover-foreground">
              الوصف (العربية) *
            </Label>
            <Textarea
              id="descriptionAr"
              value={formData.descriptionAr}
              onChange={(e) => setFormData({ ...formData, descriptionAr: e.target.value })}
              placeholder="بيتزا إيطالية لذيذة"
              className="bg-background text-foreground border-border min-h-[80px] text-right"
              dir="rtl"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="bg-transparent text-foreground border-border hover:bg-accent hover:text-accent-foreground"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {editCategory ? 'Modifier' : 'Ajouter'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCategoryModal;
