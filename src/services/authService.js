import { supabase } from '@/lib/supabase';

export const authService = {
    // 1. Sign Up
    async signUp({ email, password, full_name, role }) {
        try {
            // Validation
            if (!email || !password || !full_name || !role) {
                return { error: { message: 'All fields are required' } };
            }
            if (password.length < 6) {
                return { error: { message: 'Password must be at least 6 characters' } };
            }
            if (!['farmer', 'buyer', 'logistics'].includes(role)) {
                return { error: { message: 'Invalid role selected' } };
            }

            // Create Auth User
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email,
                password,
            });

            if (authError) throw authError;

            if (authData.user) {
                // Create Profile
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert([{
                        id: authData.user.id,
                        email,
                        full_name,
                        role,
                        created_at: new Date().toISOString()
                    }]);

                if (profileError) {
                    // Cleanup if profile creation fails (optional but good practice)
                    console.error("Profile creation failed:", profileError);
                    return { error: profileError };
                }
            }

            return { user: authData.user, error: null };
        } catch (error) {
            console.error('Signup Error:', error);
            return { error };
        }
    },

    // 2. Sign In
    async signIn({ email, password }) {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if (error) throw error;
            return { session: data.session, user: data.user, error: null };
        } catch (error) {
            console.error('Login Error:', error);
            return { error };
        }
    },

    // 3. Sign Out
    async signOut() {
        const { error } = await supabase.auth.signOut();
        return { error };
    },

    // 4. Get Current Session & Profile
    async getCurrentUser() {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.user) return null;

            // Fetch Profile
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();

            if (error) {
                console.warn('Profile fetch error:', error);
                // Return basic user even if profile fails
                return session.user;
            }

            return { ...session.user, ...profile };
        } catch (error) {
            console.error('Get Session Error:', error);
            return null;
        }
    },

    // 5. Update Profile
    async updateProfile(userId, updates) {
        try {
            const { error } = await supabase
                .from('profiles')
                .update(updates)
                .eq('id', userId);

            return { error };
        } catch (error) {
            return { error };
        }
    }
};
