import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MenuTable from '@/components/menu/MenuTable';
import AddMenuItemModal from '@/components/menu/AddMenuItemModal';
import AddCategoryModal from '@/components/menu/AddCategoryModal';

const MenuManagement = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('plats');

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['plats', 'boissons', 'categories'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (value) => {
    setActiveTab(value);
    setSearchParams({ tab: value });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Gestion du Menu</h1>
          <p className="text-muted-foreground">Gérez vos plats, boissons et catégories</p>
        </div>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-5 h-5 mr-2" strokeWidth={2} />
          Ajouter {activeTab === 'categories' ? 'une catégorie' : 'un élément'}
        </Button>
      </div>

      {/* Menu Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg overflow-hidden shadow-sm">
          <img
            src="src\assets\plat.jpg"
            alt="abstract menu elements composition"
            width="1000"
            height="600"
            loading="lazy"
            className="w-full h-64 object-cover"
          />
        </div>
        <div className="rounded-lg overflow-hidden shadow-sm">
          <img
            src="src\assets\boissons.jpg"
            alt="variety of drinks on bar counter"
            width="900"
            height="500"
            loading="lazy"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="bg-muted text-muted-foreground">
          <TabsTrigger value="plats" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Plats
          </TabsTrigger>
          <TabsTrigger value="boissons" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Boissons
          </TabsTrigger>
          <TabsTrigger value="categories" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Catégories
          </TabsTrigger>
        </TabsList>

        <TabsContent value="plats" className="mt-6">
          <MenuTable type="plats" />
        </TabsContent>

        <TabsContent value="boissons" className="mt-6">
          <MenuTable type="boissons" />
        </TabsContent>

        <TabsContent value="categories" className="mt-6">
          <MenuTable type="categories" />
        </TabsContent>
      </Tabs>

      {activeTab === 'categories' ? (
        <AddCategoryModal
          open={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
        />
      ) : (
        <AddMenuItemModal
          open={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          type={activeTab}
        />
      )}
    </div>
  );
};

export default MenuManagement;