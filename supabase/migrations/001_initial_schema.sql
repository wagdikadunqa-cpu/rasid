-- Rasid Platform Database Schema
-- Initial Migration: Create all tables and policies
-- Version: 001
-- Created: 2026-01-08

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: users
-- Description: User accounts and profiles
-- ============================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT,
    email_verified BOOLEAN DEFAULT FALSE,
    preferred_language TEXT DEFAULT 'ar' CHECK (preferred_language IN ('ar', 'en')),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLE: user_sessions
-- Description: Active user sessions for authentication
-- ============================================
CREATE TABLE IF NOT EXISTS public.user_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLE: analysis_history
-- Description: Chat analysis history per user
-- ============================================
CREATE TABLE IF NOT EXISTS public.analysis_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    query TEXT NOT NULL,
    response TEXT NOT NULL,
    analysis_type TEXT DEFAULT 'general' CHECK (analysis_type IN ('general', 'political', 'media', 'executive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLE: bookmarked_reports
-- Description: User bookmarked reports
-- ============================================
CREATE TABLE IF NOT EXISTS public.bookmarked_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    report_title TEXT NOT NULL,
    report_content TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TABLE: system_config
-- Description: System-wide configuration
-- ============================================
CREATE TABLE IF NOT EXISTS public.system_config (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES for Performance
-- ============================================

-- User indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON public.users(created_at DESC);

-- Session indexes
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON public.user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON public.user_sessions(token);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON public.user_sessions(expires_at);

-- Analysis history indexes
CREATE INDEX IF NOT EXISTS idx_analysis_user_id ON public.analysis_history(user_id);
CREATE INDEX IF NOT EXISTS idx_analysis_created_at ON public.analysis_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analysis_type ON public.analysis_history(analysis_type);

-- Bookmarked reports indexes
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON public.bookmarked_reports(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_created_at ON public.bookmarked_reports(created_at DESC);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analysis_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarked_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_config ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (id = current_setting('app.current_user_id', TRUE)::UUID);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (id = current_setting('app.current_user_id', TRUE)::UUID);

-- Sessions table policies
CREATE POLICY "Users can view own sessions" ON public.user_sessions
    FOR SELECT USING (user_id = current_setting('app.current_user_id', TRUE)::UUID);

CREATE POLICY "Users can delete own sessions" ON public.user_sessions
    FOR DELETE USING (user_id = current_setting('app.current_user_id', TRUE)::UUID);

-- Analysis history policies
CREATE POLICY "Users can view own analysis history" ON public.analysis_history
    FOR SELECT USING (user_id = current_setting('app.current_user_id', TRUE)::UUID OR user_id IS NULL);

CREATE POLICY "Users can insert own analysis" ON public.analysis_history
    FOR INSERT WITH CHECK (user_id = current_setting('app.current_user_id', TRUE)::UUID OR user_id IS NULL);

CREATE POLICY "Users can delete own analysis" ON public.analysis_history
    FOR DELETE USING (user_id = current_setting('app.current_user_id', TRUE)::UUID);

-- Bookmarked reports policies
CREATE POLICY "Users can view own bookmarks" ON public.bookmarked_reports
    FOR SELECT USING (user_id = current_setting('app.current_user_id', TRUE)::UUID);

CREATE POLICY "Users can insert own bookmarks" ON public.bookmarked_reports
    FOR INSERT WITH CHECK (user_id = current_setting('app.current_user_id', TRUE)::UUID);

CREATE POLICY "Users can delete own bookmarks" ON public.bookmarked_reports
    FOR DELETE USING (user_id = current_setting('app.current_user_id', TRUE)::UUID);

-- System config policies (read-only for all)
CREATE POLICY "Anyone can read system config" ON public.system_config
    FOR SELECT USING (TRUE);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- TRIGGERS
-- ============================================

-- Trigger for users table
DROP TRIGGER IF EXISTS update_users_updated_at ON public.users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for system_config table
DROP TRIGGER IF EXISTS update_system_config_updated_at ON public.system_config;
CREATE TRIGGER update_system_config_updated_at
    BEFORE UPDATE ON public.system_config
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- INITIAL DATA
-- ============================================

-- Insert default system configuration
INSERT INTO public.system_config (key, value, description) VALUES
    ('app_name', 'Rasid Analysis Assistant', 'Application name'),
    ('default_language', 'ar', 'Default language (ar or en)'),
    ('max_analysis_history', '100', 'Maximum analysis history items per user'),
    ('rate_limit_requests', '10', 'Rate limit: requests per window'),
    ('rate_limit_window', '60', 'Rate limit: window in seconds')
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE public.users IS 'User accounts and profiles';
COMMENT ON TABLE public.user_sessions IS 'Active user authentication sessions';
COMMENT ON TABLE public.analysis_history IS 'History of analysis requests and responses';
COMMENT ON TABLE public.bookmarked_reports IS 'User bookmarked reports and analyses';
COMMENT ON TABLE public.system_config IS 'System-wide configuration settings';
