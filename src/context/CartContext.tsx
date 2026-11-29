import { createContext, useContext, useReducer, useCallback, useEffect } from 'react'

export type CartItem = {
  productId: string
  name: string
  category: string
  price: number
  size: string
  colour: string
  image: string
  quantity: number
}

type CartState = {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD'; payload: CartItem }
  | { type: 'REMOVE'; payload: { productId: string; size: string; colour: string } }
  | { type: 'SET_QUANTITY'; payload: { productId: string; size: string; colour: string; quantity: number } }
  | { type: 'CLEAR' }

const STORAGE_KEY = 'des-retail-cart'

const initialState: CartState = { items: [] }

function loadCart(): CartState {
  if (typeof window === 'undefined') return initialState
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState
    return JSON.parse(raw)
  } catch {
    return initialState
  }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existingIndex = state.items.findIndex(
        (i) =>
          i.productId === action.payload.productId &&
          i.size === action.payload.size &&
          i.colour === action.payload.colour
      )
      if (existingIndex !== -1) {
        const next = [...state.items]
        next[existingIndex].quantity += action.payload.quantity
        return { items: next }
      }
      return { items: [...state.items, action.payload] }
    }
    case 'REMOVE': {
      return {
        items: state.items.filter(
          (i) =>
            i.productId !== action.payload.productId ||
            i.size !== action.payload.size ||
            i.colour !== action.payload.colour
        ),
      }
    }
    case 'SET_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (i) =>
              i.productId !== action.payload.productId ||
              i.size !== action.payload.size ||
              i.colour !== action.payload.colour
          ),
        }
      }
      return {
        items: state.items.map((i) =>
          i.productId === action.payload.productId &&
          i.size === action.payload.size &&
          i.colour === action.payload.colour
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      }
    }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

interface CartContextProps {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (productId: string, size: string, colour: string) => void
  setQuantity: (productId: string, size: string, colour: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
}

const CartContext = createContext<CartContextProps | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, loadCart())

  // Persist to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const addItem = useCallback(
    (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
      dispatch({
        type: 'ADD',
        payload: { ...item, quantity: item.quantity ?? 1 },
      })
    },
    []
  )

  const removeItem = useCallback(
    (productId: string, size: string, colour: string) => {
      dispatch({ type: 'REMOVE', payload: { productId, size, colour } })
    },
    []
  )

  const setQuantity = useCallback(
    (productId: string, size: string, colour: string, quantity: number) => {
      dispatch({ type: 'SET_QUANTITY', payload: { productId, size, colour, quantity } })
    },
    []
  )

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const value: CartContextProps = {
    items: state.items,
    addItem,
    removeItem,
    setQuantity,
    clearCart,
    itemCount,
    subtotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
