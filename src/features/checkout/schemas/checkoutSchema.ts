import { z } from 'zod';

export const checkoutSchema = z.object({
    fullName: z.string().min(2, { message: 'Full name must be at least 2 characters' }),
    email: z.string().email({ message: 'Please enter a valid email address' }),
    phone: z.string().regex(/^(010|011|012|015)\d{8}$/, { message: 'Please enter a valid Egyptian phone number' }),
    city: z.string().min(2, { message: 'City is required' }),
    address: z.string().min(5, { message: 'Please enter a full address' }),
    promoCode: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
