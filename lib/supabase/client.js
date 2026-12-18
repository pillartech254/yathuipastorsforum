import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      global: {
        fetch(input, init = {}) {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 15000);
          return fetch(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(timeout));
        },
      },
    }
  );
}
