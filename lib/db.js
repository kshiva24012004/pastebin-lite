let redis;

if (process.env.NODE_ENV === "production") {
  const { Redis } = await import("@upstash/redis");
  redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN
  });
} else {
  const store = new Map();
  redis = {
    get: async (k) => store.get(k),
    set: async (k, v) => store.set(k, v),
    del: async (k) => store.delete(k),
    ping: async () => "PONG"
  };
}

export { redis };
