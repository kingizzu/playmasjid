'use client';

import { useEffect } from 'react';

/**
 * AutoLogout component:
 * Clears the auth session from localStorage on every fresh page load.
 * This ensures no user remains logged in across server restarts / dev sessions.
 */
export default function AutoLogout() {
    useEffect(() => {
        localStorage.removeItem('playmasjid_auth');
    }, []); // runs once on mount (i.e., every fresh browser load)

    return null;
}
