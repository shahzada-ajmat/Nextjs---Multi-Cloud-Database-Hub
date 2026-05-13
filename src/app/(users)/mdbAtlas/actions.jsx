'use server';

import connectDB from '@/lib/mongoDB_Atlas/mongoDBAtlas';
import User from '@/models/mongoDB_Model/mongoDBModel';
import { revalidatePath } from 'next/cache';

export async function handleUserAction(prevState, formData) {
    await connectDB();
    
    const phoneInput = formData.get('phone');

    // Enforce strictly numbers rule
    if (isNaN(phoneInput) || phoneInput.trim() === "") {
        return { error: "Phone number must contain only numbers." };
    }

    try {
        await User.create({
            name: formData.get('name'),
            email: formData.get('email'),
            phone: Number(phoneInput) 
        });

        revalidatePath('/mdbAtlas');
        return { success: true, error: null };
    } catch (error) {
        // MongoDB Duplicate Key Error Code
        if (error.code === 11000) {
            return { error: "This email is already in our system. Please use a different one." };
        }
        return { error: "An unexpected error occurred. Please try again." };
    }
}