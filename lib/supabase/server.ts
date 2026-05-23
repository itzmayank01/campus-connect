import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

const isMock = !process.env.NEXT_PUBLIC_SUPABASE_URL || 
               process.env.NEXT_PUBLIC_SUPABASE_URL.includes("dugdeupscxhnazbhsyur");

export async function createClient(): Promise<any> {
  if (isMock) {
    return createMockServerClient();
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Supabase configuration missing: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set in environment variables"
    );
  }

  const cookieStore = await cookies();

  return createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing sessions.
          }
        },
      },
    }
  );
}

function createMockServerClient(): any {
  return {
    auth: {
      async getUser() {
        const cookieStore = await cookies();
        const sessionCookie = cookieStore.get("cc_session")?.value;
        if (sessionCookie) {
          try {
            const user = JSON.parse(decodeURIComponent(sessionCookie));
            return { data: { user }, error: null };
          } catch {}
        }
        return { data: { user: null }, error: { message: "No session" } };
      },
      async signOut() {
        const cookieStore = await cookies();
        cookieStore.delete("cc_session");
        return { error: null };
      }
    }
  };
}

