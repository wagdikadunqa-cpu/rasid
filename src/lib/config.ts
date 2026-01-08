// Application Configuration
export const config = {
    app: {
        name: import.meta.env.VITE_APP_NAME || 'Rasid Analysis Assistant',
        env: import.meta.env.VITE_APP_ENV || 'development',
        url: import.meta.env.VITE_APP_URL || 'http://localhost:5173',
    },

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || '',
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    },

    ai: {
        service: import.meta.env.VITE_AI_SERVICE || 'zhipu',
        zhipu: {
            apiKey: import.meta.env.VITE_ZHIPU_API_KEY || '',
            model: import.meta.env.VITE_ZHIPU_MODEL || 'glm-4-flash',
        },
    },

    rateLimit: {
        requests: parseInt(import.meta.env.VITE_RATE_LIMIT_REQUESTS || '10'),
        window: parseInt(import.meta.env.VITE_RATE_LIMIT_WINDOW || '60'),
    },

    features: {
        enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
        enableErrorTracking: import.meta.env.VITE_ENABLE_ERROR_TRACKING === 'true',
    },
};

// Validate critical configuration
export function validateConfig() {
    const errors: string[] = [];

    if (!config.supabase.url) {
        errors.push('VITE_SUPABASE_URL is not set');
    }

    if (!config.supabase.anonKey) {
        errors.push('VITE_SUPABASE_ANON_KEY is not set');
    }

    if (!config.ai.zhipu.apiKey && config.ai.service === 'zhipu') {
        errors.push('VITE_ZHIPU_API_KEY is not set');
    }

    if (errors.length > 0) {
        console.error('Configuration errors:', errors);
        return false;
    }

    return true;
}

export default config;
