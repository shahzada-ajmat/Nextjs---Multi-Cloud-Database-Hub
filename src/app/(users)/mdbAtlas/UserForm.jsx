'use client';

import { useActionState } from 'react';
import { handleUserAction } from './actions';

export default function UserForm() {
  const [state, formAction, isPending] = useActionState(handleUserAction, { error: null });

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="bg-stone-50 border-b border-stone-200 p-4">
        <h2 className="text-lg font-semibold text-stone-800">Add New Entry</h2>
        <p className="text-xs text-stone-500 uppercase tracking-wider">nextTableOn Collection</p>
      </div>

      <form action={formAction} className="p-6 flex flex-col gap-5">
        
        {/* Simple Error Message Display */}
        {state?.error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {state.error}
          </div>
        )}

        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-stone-700 ml-1">Full Name</label>
          <input 
            name="name" 
            placeholder="e.g. Shahzada Ajmat"
            required 
            className="w-full px-4 py-2 bg-stone-50 border border-stone-300 rounded-lg outline-none focus:ring-2 focus:ring-stone-400" 
          />
        </div>

        {/* Email Address */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-stone-700 ml-1">Email Address</label>
          <input 
            name="email" 
            type="email" 
            placeholder="ajmat@example.com"
            required 
            className="w-full px-4 py-2 bg-stone-50 border border-stone-300 rounded-lg outline-none focus:ring-2 focus:ring-stone-400" 
          />
        </div>

        {/* Phone Number */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-stone-700 ml-1">Phone Number</label>
          <input 
            name="phone" 
            type="number" 
            placeholder="9876543210"
            required 
            className="w-full px-4 py-2 bg-stone-50 border border-stone-300 rounded-lg outline-none focus:ring-2 focus:ring-stone-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" 
          />
          <p className="text-[10px] text-stone-400 ml-1 italic">* Numbers only</p>
        </div>

        {/* Submit Button */}
        <button 
          disabled={isPending}
          className="mt-2 w-full bg-[#4b3621] hover:bg-[#352617] disabled:bg-stone-400 text-stone-50 font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          {isPending ? 'Saving...' : 'Save to Inventory'}
        </button>
      </form>
    </div>
  );
}