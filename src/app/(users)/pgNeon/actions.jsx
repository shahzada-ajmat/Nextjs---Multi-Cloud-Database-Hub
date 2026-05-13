'use server';

import { revalidatePath } from 'next/cache';
import UserNeon from '@/models/pg_Model/pgModel';
import sequelizeNeon from '@/lib/pg_Neon/pgNeon';

export async function handleNeonAction(prevState, formData) {
    // Safely syncs the table structure without wiping your data
    await sequelizeNeon.sync({ alter: true });
    
    const phoneInput = formData.get('phone');

    // Strict number validation
    if (isNaN(phoneInput) || phoneInput.trim() === "") {
        return { error: "Phone number must contain only numbers." };
    }

    try {
        await UserNeon.create({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: Number(phoneInput) 
        });

        revalidatePath('/pgNeon');
        return { success: true, error: null };
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return { error: "This email is already in our Neon database." };
        }
        console.error("Neon Error:", error);
        return { error: "An unexpected error occurred. Please try again." };
    }
}