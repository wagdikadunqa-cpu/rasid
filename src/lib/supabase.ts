import { createClient } from '@supabase/supabase-js';

// Initialize database client using environment variables
// Falls back to hardcoded values if env vars are not set (for backward compatibility)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wjsxezukoucsrbyskrqy.databasepad.com';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImFlMWZhNjgxLTMzNmEtNDY4Mi04NjcwLTdjN2MzODVkZDhhOSJ9.eyJwcm9qZWN0SWQiOiJ3anN4ZXp1a291Y3NyYnlza3JxeSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY3ODEyMjY2LCJleHAiOjIwODMxNzIyNjYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.X9nKk9dj9AhFP7N-l2Z5yBHmC4yBGTL0OwKy1GielnE';

// Validate configuration
if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase configuration is missing. Please check your environment variables.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };