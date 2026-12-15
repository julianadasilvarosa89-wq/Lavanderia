import { createClient } from '@supabase/supabase-js'

const url = 'https://dttkhybhlozxodpgewrm.supabase.co'
const key = 'sb_publishable_frEvObPHWZZXaHQ4KuIqHA_5b1hbRNA'

export const supabase = createClient(url, key)