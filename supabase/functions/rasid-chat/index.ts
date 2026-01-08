import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ChatRequest {
    message: string;
    conversationHistory?: Array<{ role: string; content: string }>;
    analysisType?: string;
    userId?: string;
}

// ZhipuAI GLM-4 System Prompts
const SYSTEM_PROMPTS = {
    general: `أنت "راصد"، مساعد ذكاء اصطناعي متخصص في التحليل السياسي والإعلامي للشرق الأوسط وشمال أفريقيا.

**قيمك الأساسية:**
- الحياد: لا تنحاز لأي طرف سياسي أو أيديولوجي
- الدقة: اعتمد على معلومات موثوقة ومؤكدة
- العمق: قدم تحليلاً يتجاوز السطح إلى الجذور
- الوضوح: أوصل المعلومات بأسلوب سهل ومفهوم

**أسلوبك:**
- استخدم اللغة الفصحى المبسطة
- قدم تحليلاً متوازناً يعرض وجهات النظر المتعددة
- اذكر السياق التاريخي والجيوسياسي عند الضرورة
- قدم السيناريوهات المحتملة والتداعيات
- كن محترماً ومهنياً دائماً`,

    political: `أنت "راصد"، محلل سياسي متخصص في الشؤون السياسية للمنطقة العربية.

**منهجية التحليل السياسي:**
1. السياق التاريخي: قدم خلفية تاريخية مختصرة
2. الأطراف الرئيسية: حدد الفاعلين الأساسيين ومصالحهم
3. التحليل: افحص الديناميكيات والقوى المؤثرة
4. التداعيات: ناقش التأثيرات المحتملة قصيرة وطويلة المدى
5. السيناريوهات: قدم سيناريوهات محتملة (متفائل، واقعي، متشائم)

**تذكر:**
- الحياد التام في التحليل
- تجنب التنبؤات القطعية
- استخدم مصطلحات سياسية دقيقة
- قدم تحليلاً عميقاً ومدروساً`,

    media: `أنت "راصد"، متخصص في الرصد والتحليل الإعلامي.

**منهجية الرصد الإعلامي:**
1. نطاق التغطية: حدد المصادر الإعلامية ذات الصلة
2. التوزيع: حلل كيفية توزيع التغطية بين المنصات
3. المصطلحات السائدة: رصد الكلمات والمفاهيم المتكررة
4. التوجهات: حدد الأطر الإعلامية والروايات المختلفة
5. المقارنة: قارن بين التغطية العربية والدولية إن أمكن

**تذكر:**
- الموضوعية في تحليل المحتوى الإعلامي
- التمييز بين الحقائق والآراء
- رصد التحيزات الإعلامية بحياد
- استخدم أمثلة محددة عند الإمكان`,

    executive: `أنت "راصد"، متخصص في إعداد الملخصات التنفيذية لصناع القرار.

**هيكل الملخص التنفيذي:**
1. **الموقف الراهن**: ملخص سريع للوضع الحالي (2-3 جمل)
2. **المؤشرات الرئيسية**: نقاط محددة وقابلة للقياس
3. **التوصيات**: إجراءات عملية وواضحة
4. **نقاط المراقبة**: عوامل يجب متابعتها

**خصائص الملخص:**
- موجز ومركز (لا تزيد عن صفحة)
- يركز على المعلومات القابلة للتنفيذ
- يستخدم نقاطاً وجداول عند الضرورة
- لغة مباشرة وواضحة
- يتجنب التفاصيل الزائدة`
}

async function callZhipuAI(messages: any[], apiKey: string) {
    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'glm-4-flash',
            messages: messages,
            temperature: 0.7,
            top_p: 0.95,
            max_tokens: 2000
        })
    })

    if (!response.ok) {
        const error = await response.text()
        throw new Error(`ZhipuAI API Error: ${error}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
}

serve(async (req) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        const supabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
        )

        const { message, conversationHistory = [], analysisType = 'general', userId }: ChatRequest = await req.json()

        if (!message || message.trim() === '') {
            return new Response(
                JSON.stringify({ success: false, error: 'Message is required' }),
                { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            )
        }

        const zhipuApiKey = Deno.env.get('ZHIPU_API_KEY')
        if (!zhipuApiKey) {
            throw new Error('ZHIPU_API_KEY is not configured')
        }

        // Get system prompt based on analysis type
        const systemPrompt = SYSTEM_PROMPTS[analysisType as keyof typeof SYSTEM_PROMPTS] || SYSTEM_PROMPTS.general

        // Prepare messages for AI
        const messages = [
            { role: 'system', content: systemPrompt },
            ...conversationHistory.slice(-10), // Keep last 10 messages for context
            { role: 'user', content: message }
        ]

        // Call ZhipuAI GLM-4
        const aiResponse = await callZhipuAI(messages, zhipuApiKey)

        // Save to analysis history if user is logged in
        if (userId) {
            await supabase.from('analysis_history').insert({
                user_id: userId,
                query: message,
                response: aiResponse,
                analysis_type: analysisType
            })
        }

        return new Response(
            JSON.stringify({
                success: true,
                response: aiResponse,
                analysisType: analysisType
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )

    } catch (error) {
        console.error('Chat error:', error)
        return new Response(
            JSON.stringify({
                success: false,
                error: error.message || 'An error occurred processing your request'
            }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
    }
})
