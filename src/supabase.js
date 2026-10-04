
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qfcduhnbmmmnhnzcqhni.supabase.co'

const supabaseAnonKey =
  'sb_publishable_9WQsosayet2OjL4bz1yzEA_jEHfmNpn'

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)

