import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store/store';
import { incrementQuantity, decrementQuantity, removeFromCart } from '@/store/cartSlice';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrement = (id: number) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id: number) => {
    dispatch(decrementQuantity(id));
  };

  const handleRemove = (id: number, name: string) => {
    dispatch(removeFromCart(id));
    toast.success(`${name} removed from cart`);
  };

  const handleCheckout = () => {
    toast.info('Coming Soon');
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  return (
    <>
      <Header />
      <main className="min-h-screen py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-xl text-muted-foreground mb-6">Your cart is empty</p>
                <Button onClick={handleContinueShopping}>Continue Shopping</Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-6 p-4 bg-secondary rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Items: {totalItems}</span>
                  <span className="text-2xl font-bold text-primary">
                    Total Cost: ${totalCost.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {cartItems.map(item => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-6">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                          <p className="text-lg text-muted-foreground mb-2">
                            Unit Price: ${item.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="icon"
                                onClick={() => handleDecrement(item.id)}
                                disabled={item.quantity === 1}
                              >
                                <Minus size={16} />
                              </Button>
                              <span className="text-lg font-semibold w-12 text-center">
                                {item.quantity}
                              </span>
                              <Button 
                                variant="outline" 
                                size="icon"
                                onClick={() => handleIncrement(item.id)}
                              >
                                <Plus size={16} />
                              </Button>
                            </div>
                            <Button 
                              variant="destructive" 
                              size="icon"
                              onClick={() => handleRemove(item.id, item.name)}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
                          <p className="text-2xl font-bold text-primary">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1"
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="flex-1"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default Cart;
