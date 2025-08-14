"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, User, signInWithEmailAndPassword, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { barbers } from '@/lib/data';

// Custom user type to allow for non-firebase user objects
type CustomUser = {
    displayName: string | null;
    // Add other user properties here as needed from Firebase User to align types
    email?: string | null;
    photoURL?: string | null;
    uid: string;
};

interface AuthContextType {
    user: (User | CustomUser) | null;
    loading: boolean;
    login: (email: string, pass: string) => Promise<any>;
    loginWithBarberName: (name: string, pass: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | CustomUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        try {
            const storedBarber = sessionStorage.getItem('barberUser');
            if (storedBarber) {
                setUser(JSON.parse(storedBarber));
                setLoading(false);
                return;
            }
        } catch (error) {
            console.error("Failed to parse barberUser from sessionStorage", error);
            sessionStorage.removeItem('barberUser'); // Clear corrupted data
        }

        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                 setUser(firebaseUser);
            } else {
                 setUser(null);
            }
            setLoading(false);
        });

        // If no firebase user and no session storage, finish loading
        if(!auth.currentUser) {
            setLoading(false);
        }

        return () => unsubscribe();
    }, []);

    const login = (email: string, pass: string) => {
        return signInWithEmailAndPassword(auth, email, pass);
    };

    const loginWithBarberName = async (name: string, pass: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            const barber = barbers.find(b => b.name.toLowerCase() === name.toLowerCase());

            if (barber && pass === '123') {
                const customUser: CustomUser = {
                    uid: barber.id,
                    displayName: barber.name,
                };
                sessionStorage.setItem('barberUser', JSON.stringify(customUser));
                setUser(customUser);
                resolve();
            } else {
                reject(new Error('Nome do barbeiro ou senha inválidos.'));
            }
        });
    };

    const logout = async () => {
        sessionStorage.removeItem('barberUser');
        try {
            await firebaseSignOut(auth);
        } catch (error) {
            console.error("Error signing out from Firebase", error);
        }
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        loginWithBarberName,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
