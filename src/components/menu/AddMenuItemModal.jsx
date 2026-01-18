import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Upload } from 'lucide-react';

const AddMenuItemModal = ({ open, onClose, type, editItem = null }) => {
  const [formData, setFormData] = useState({
    nomFr: editItem?.nomFr || '',
    nomAr: editItem?.nomAr || '',
    descriptionFr: editItem?.descriptionFr || '',
    descriptionAr: editItem?.descriptionAr || '',
    categorie: editItem?.categorie || '',
    prix: editItem?.prix || '',
    volume: editItem?.volume || '',
    image: editItem?.image || null,
  });

  const [imagePreview, setImagePreview] = useState(editItem?.image || null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-popover text-popover-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-popover-foreground">
            {editItem ? 'Modifier' : 'Ajouter'} {type === 'plats' ? 'un plat' : 'une boisson'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-popover-foreground">Image</Label>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <label
                  htmlFor="image-upload"
                  className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-full w-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Cliquez pour télécharger</p>
                    </div>
                  )}
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* French Name */}
          <div className="space-y-2">
            <Label htmlFor="nomFr" className="text-popover-foreground">
              Nom (Français) *
            </Label>
            <Input
              id="nomFr"
              value={formData.nomFr}
              onChange={(e) => setFormData({ ...formData, nomFr: e.target.value })}
              placeholder="Pizza Margherita"
              className="bg-background text-foreground border-border"
              required
            />
          </div>

            {/* Arabic Name */}
            <div className="space-y-2">
            <Label htmlFor="nomAr" className="text-popover-foreground">
              الاسم (العربية) *
            </Label>
            <Input
              id="nomAr"
              value={formData.nomAr}
              onChange={(e) => setFormData({ ...formData, nomAr: e.target.value })}
              placeholder="بيتزا مارغريتا"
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
              placeholder="Tomate, mozzarella, basilic"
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
              placeholder="طماطم، موزاريلا، ريحان"
              className="bg-background text-foreground border-border min-h-[80px] text-right"
              dir="rtl"
              required
            />
          </div>

           {/* Category */}
           <div className="space-y-2">
            <Label htmlFor="categorie" className="text-popover-foreground">
              Catégorie *
            </Label>
            <Select
              value={formData.categorie}
              onValueChange={(value) => setFormData({ ...formData, categorie: value })}
            >
              <SelectTrigger className="bg-background text-foreground border-border">
                <SelectValue placeholder="Sélectionner une catégorie" />
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground">
                <SelectItem value="pizzas">Pizzas</SelectItem>
                <SelectItem value="pates">Pâtes</SelectItem>
                <SelectItem value="salades">Salades</SelectItem>
                <SelectItem value="boissons">Boissons</SelectItem>
                <SelectItem value="desserts">Desserts</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="prix" className="text-popover-foreground">
              Prix (€) *
            </Label>
            <Input
              id="prix"
              type="number"
              step="0.01"
              value={formData.prix}
              onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
              placeholder="12.50"
              className="bg-background text-foreground border-border"
              required
            />
          </div>
                {/* Volume (only for drinks) */}
                {type === 'boissons' && (
            <div className="space-y-2">
              <Label htmlFor="volume" className="text-popover-foreground">
                Volume (ml) *
              </Label>
              <Input
                id="volume"
                type="number"
                value={formData.volume}
                onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                placeholder="330"
                className="bg-background text-foreground border-border"
                required
              />
            </div>
          )}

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
              {editItem ? 'Modifier' : 'Ajouter'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddMenuItemModal;
