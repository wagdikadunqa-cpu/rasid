import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://wjsxezukoucsrbyskrqy.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImFlMWZhNjgxLTMzNmEtNDY4Mi04NjcwLTdjN2MzODVkZDhhOSJ9.eyJwcm9qZWN0SWQiOiJ3anN4ZXp1a291Y3NyYnlza3JxeSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY3ODEyMjY2LCJleHAiOjIwODMxNzIyNjYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.X9nKk9dj9AhFP7N-l2Z5yBHmC4yBGTL0OwKy1GielnE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };