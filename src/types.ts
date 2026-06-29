import { z } from "zod";

export type ProductImagesType = {
  frontView: string;
  sideView: string;
  backView: string;
};

export type ProductType = {
  id: number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: [string, ...string[]];
  images: ProductImagesType;
  category?: {
    name: string;
    slug: string;
  };
};

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "Name is required!"),

  email: z.string().email("Invalid email address"),

  phone: z
    .string()
    .min(10, "Phone number must be 10 digits!")
    .max(10, "Phone number must be 10 digits!")
    .regex(/^\d+$/, "Phone number must contain only numbers!"),

  address: z.string().min(1, "Address is required!"),

  city: z.string().min(1, "City is required!"),

  state: z.string().min(1, "State is required!"),

  pincode: z
    .string()
    .length(6, "Pincode must be 6 digits!")
    .regex(/^\d+$/, "Pincode must contain only numbers!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const PaymentFormSchema = z.object({
  paymentMethod: z.enum(["upi", "card", "cod"], {
    message: "Please select a payment method!",
  }),

  cardHolderName: z.string().min(1, "Card holder name is required!"),

  cardNumber: z
    .string()
    .length(16, "Card number must be 16 digits!")
    .regex(/^\d+$/, "Card number must contain only numbers!"),

  expiryMonth: z.string().min(1, "Expiry month is required!"),

  expiryYear: z.string().min(1, "Expiry year is required!"),

  cvv: z
    .string()
    .min(3, "CVV must be 3 digits!")
    .max(4, "CVV must be 4 digits!")
    .regex(/^\d+$/, "CVV must contain only numbers!"),
});

export type PaymentFormInputs = z.infer<typeof PaymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
