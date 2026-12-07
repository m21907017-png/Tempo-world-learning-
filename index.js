import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(cors());
app.use(express.json());

const { SUPABASE_URL, SUPABASE_ANON_KEY, PORT = 3000 } = process.env;
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('PASTE_')
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'Tempo API', supabaseConfigured: Boolean(supabase) });
});

app.get('/api/courses', async (_req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase is not configured yet.' });
  const { data, error } = await supabase.from('courses').select('*').eq('published', true).order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json({ courses: data });
});

app.listen(PORT, () => console.log(`Tempo API running on port ${PORT}`));
