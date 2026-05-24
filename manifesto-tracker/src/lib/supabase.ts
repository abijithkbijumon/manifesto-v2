import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create a proxy that throws a helpful error at runtime instead of crashing during the build
const createMissingClientProxy = () => {
  const handler: ProxyHandler<object> = {
    get() {
      return () => {
        throw new Error(
          `Supabase configuration error: NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables are missing. Please add them in your Vercel Project Settings > Environment Variables.`
        );
      };
    }
  };
  return new Proxy({}, handler) as ReturnType<typeof createClient>;
};

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMissingClientProxy();


