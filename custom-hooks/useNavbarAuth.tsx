'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useNavbarAuth() {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        const getSession = async () => {
            const { data: { session } } = await supabase.auth.getSession()

            if (isMounted) {
                setIsAuthenticated(!!session)
                setLoading(false)
            }
        }

        getSession()

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((_event, session) => {
                setIsAuthenticated(!!session)
            })

        return () => {
            isMounted = false
            subscription.unsubscribe()
        }
    }, [])

    return { isAuthenticated, loading }
}
