import { createBrowserClient } from "@supabase/ssr";

const isMock = !process.env.NEXT_PUBLIC_SUPABASE_URL || 
               process.env.NEXT_PUBLIC_SUPABASE_URL.includes("dugdeupscxhnazbhsyur");

export function createClient() {
  if (isMock) {
    return createMockClient();
  }
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
  );
}

function createMockClient(): any {
  return {
    auth: {
      async signInWithPassword({ email, password }: any) {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const data = await res.json();
          if (res.ok && data.user) {
            document.cookie = `cc_session=${encodeURIComponent(JSON.stringify(data.user))}; path=/; max-age=86400; SameSite=Lax`;
            return { data: { user: data.user }, error: null };
          }
          return { data: { user: null }, error: { message: data.error || "Login failed" } };
        } catch (err: any) {
          return { data: { user: null }, error: { message: err.message || "Failed to contact login API" } };
        }
      },
      async signInWithOAuth({ provider, options }: any) {
        // Mock Google OAuth login by logging in with a default user
        return this.signInWithPassword({ email: "sahibpsingh13@gmail.com", password: "mock" });
      },
      async getUser() {
        const match = document.cookie.match(/(^| )cc_session=([^;]+)/);
        if (match) {
          try {
            const user = JSON.parse(decodeURIComponent(match[2]));
            return { data: { user }, error: null };
          } catch {}
        }
        return { data: { user: null }, error: null };
      },
      onAuthStateChange(callback: any) {
        // Retrieve current session and trigger callback
        const match = document.cookie.match(/(^| )cc_session=([^;]+)/);
        let session = null;
        if (match) {
          try {
            const user = JSON.parse(decodeURIComponent(match[2]));
            session = { user };
          } catch {}
        }
        // Run callback asynchronously so it fires after rendering finishes
        setTimeout(() => callback("SIGNED_IN", session), 0);
        return {
          data: {
            subscription: {
              unsubscribe() {}
            }
          }
        };
      },
      async signOut() {
        document.cookie = "cc_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        return { error: null };
      }
    },
    channel(name: string) {
      const ch = {
        on(event: string, filter: any, callback: any) {
          return ch;
        },
        subscribe(callback?: any) {
          if (callback) {
            setTimeout(() => callback("SUBSCRIBED"), 0);
          }
          return ch;
        },
        unsubscribe() {
          return Promise.resolve();
        }
      };
      return ch;
    },
    removeChannel(channel: any) {
      return Promise.resolve();
    }
  };
}

