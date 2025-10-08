// import { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { addToCart } from '@/store/cartSlice';
// import { RootState } from '@/store/store';
// import { plants } from '@/data/plants';
// import Header from '@/components/Header';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { toast } from 'sonner';

// // const Products = () => {
// //   const dispatch = useDispatch();
// //   const addedItems = useSelector((state: RootState) => state.cart.addedItems);
  
// //   const categories = ['Indoor', 'Succulent', 'Flowering'];

// //   const handleAddToCart = (plant: typeof plants[0]) => {
// //     dispatch(addToCart(plant));
// //     toast.success(`${plant.name} added to cart!`);
// //   };

// //   return (
// //     <>
// //       <Header />
// //       <main className="min-h-screen py-12 px-4">
// //         <div className="container mx-auto">
// //           <div className="text-center mb-12">
// //             <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Plants</h1>
// //             <p className="text-muted-foreground text-lg">
// //               Discover our handpicked selection of beautiful houseplants
// //             </p>
// //           </div>

// //           {categories.map(category => {
// //             const categoryPlants = plants.filter(plant => plant.category === category);
            
// //             return (
// //               <div key={category} className="mb-12">
// //                 <h2 className="text-3xl font-bold mb-6 text-primary">{category} Plants</h2>
// //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //                   {categoryPlants.map(plant => (
// //                     <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
// //                       <CardHeader className="p-0">
// //                         <img 
// //                           src={plant.image} 
// //                           alt={plant.name}
// //                           className="w-full h-64 object-cover"
// //                         />
// //                       </CardHeader>
// //                       <CardContent className="p-6">
// //                         <CardTitle className="text-xl mb-2">{plant.name}</CardTitle>
// //                         <p className="text-2xl font-bold text-primary">${plant.price.toFixed(2)}</p>
// //                       </CardContent>
// //                       <CardFooter className="p-6 pt-0">
// //                         <Button 
// //                           onClick={() => handleAddToCart(plant)}
// //                           disabled={addedItems.includes(plant.id)}
// //                           className="w-full"
// //                         >
// //                           {addedItems.includes(plant.id) ? 'Added to Cart' : 'Add to Cart'}
// //                         </Button>
// //                       </CardFooter>
// //                     </Card>
// //                   ))}
// //                 </div>
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </main>
// //     </>
// //   );
// // };

// export default Products;
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '@/store/cartSlice'; // CHANGE: Use addItem instead of addToCart
import { RootState } from '@/store/store';
import { plants } from '@/data/plants';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const Products = () => {
  const dispatch = useDispatch();
  const addedItems = useSelector((state: RootState) => state.cart.addedItems);
  
  const categories = ['Indoor', 'Succulent', 'Flowering'];

  const handleAddToCart = (plant: typeof plants[0]) => {
    dispatch(addItem(plant)); // CHANGE: Use addItem instead of addToCart
    toast.success(`${plant.name} added to cart!`);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Plants</h1>
            <p className="text-muted-foreground text-lg">
              Discover our handpicked selection of beautiful houseplants
            </p>
          </div>

          {categories.map(category => {
            const categoryPlants = plants.filter(plant => plant.category === category);
            
            return (
              <div key={category} className="mb-12">
                <h2 className="text-3xl font-bold mb-6 text-primary">{category} Plants</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryPlants.map(plant => (
                    <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <CardHeader className="p-0">
                        <img 
                          src={plant.image} 
                          alt={plant.name}
                          className="w-full h-64 object-cover"
                        />
                      </CardHeader>
                      <CardContent className="p-6">
                        <CardTitle className="text-xl mb-2">{plant.name}</CardTitle>
                        <p className="text-2xl font-bold text-primary">${plant.price.toFixed(2)}</p>
                      </CardContent>
                      <CardFooter className="p-6 pt-0">
                        <Button 
                          onClick={() => handleAddToCart(plant)}
                          disabled={addedItems.includes(plant.id)} // ✅ Button disables after click
                          className="w-full"
                        >
                          {addedItems.includes(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default Products;
