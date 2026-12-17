import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

export async function middleware(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = request.nextUrl.pathname;
  const isLogin = path === '/admin/login';

  const goLogin = (params = '') => {
    const u = request.nextUrl.clone();
    u.pathname = '/admin/login';
    u.search = params;
    return NextResponse.redirect(u);
  };

  if (!url || !key) return isLogin ? NextResponse.next() : goLogin('?setup=1');

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(list) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  let isAdmin = false;
  if (user) {
    const { data } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();
    isAdmin = !!data;
  }

  if (isLogin) {
    if (isAdmin) {
      const u = request.nextUrl.clone();
      u.pathname = '/admin';
      u.search = '';
      return NextResponse.redirect(u);
    }
    return response;
  }

  if (!isAdmin) return goLogin(user ? '?denied=1' : '');
  return response;
}

export const config = { matcher: ['/admin/:path*'] };
