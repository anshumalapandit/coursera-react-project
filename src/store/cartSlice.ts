import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Plant {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Plant {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addedItems: number[];
}

const initialState: CartState = {
  items: [],
  addedItems: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Plant>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      if (!state.addedItems.includes(action.payload.id)) {
        state.addedItems.push(action.payload.id);
      }
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.addedItems = state.addedItems.filter(id => id !== action.payload);
    },
  },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
