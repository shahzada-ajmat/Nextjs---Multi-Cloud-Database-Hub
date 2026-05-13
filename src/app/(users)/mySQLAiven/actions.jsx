'use server';

import { revalidatePath } from 'next/cache';
import UserAiven from '@/models/mySQL_Model/mySQLModel';
import sequelizeAiven from '@/lib/mySQL_Aiven/mySQLAiven';

export async function handleAivenAction(prevState, formData) {
    // Keep this consistent with the page.jsx sync logic
    await sequelizeAiven.sync({ alter: true });
    
    const phoneInput = formData.get('phone');

    // Server-side guard: Strictly numbers
    if (isNaN(phoneInput) || phoneInput.trim() === "") {
        return { error: "Phone number must contain only numbers." };
    }

    try {
        await UserAiven.create({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: Number(phoneInput) 
        });

        revalidatePath('/mySQLAiven');
        return { success: true, error: null };
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return { error: "This email is already in our Aiven database." };
        }
        return { error: "An unexpected error occurred. Please try again." };
    }
}