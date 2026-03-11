'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
    username: string;
    email: string;
    isAdmin: boolean;
}

interface AuthContextType {
    isLoggedIn: boolean;
    user: User | null;
    avatarUrl: string | null;
    login: (userData: User) => void;
    logout: () => void;
    updateAvatar: (url: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    // Auto-logout on every app start: clear auth from localStorage immediately
    if (typeof window !== 'undefined') {
        localStorage.removeItem('playmasjid_auth');
    }

    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);
    const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('playmasjid_avatar') || null;
        }
        return null;
    });

    // Sync state if localStorage changes in other tabs
    useEffect(() => {
        const handleStorageChange = () => {
            const savedAuth = localStorage.getItem('playmasjid_auth');
            if (savedAuth) {
                const authData = JSON.parse(savedAuth);
                setIsLoggedIn(true);
                setUser(authData.user);
            } else {
                setIsLoggedIn(false);
                setUser(null);
            }
            const savedAvatar = localStorage.getItem('playmasjid_avatar');
            setAvatarUrlState(savedAvatar || null);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const login = (userData: User) => {
        setIsLoggedIn(true);
        setUser(userData);
        localStorage.setItem('playmasjid_auth', JSON.stringify({ user: userData }));
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
        localStorage.removeItem('playmasjid_auth');
        // Note: avatar is kept so it persists after re-login
    };

    const updateAvatar = (url: string) => {
        setAvatarUrlState(url);
        localStorage.setItem('playmasjid_avatar', url);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, avatarUrl, login, logout, updateAvatar }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
