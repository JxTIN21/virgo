const rateLimitMap = new Map();

export function rateLimit({ limit = 100, windowMs = 60 * 1000 } = {}) {
    return function check(ip) {
        const now = Date.now();
        const windowStart = now - windowMs;

        if (!rateLimitMap.has(ip)) {
            rateLimitMap.set(ip, []);
        }

        const requests = rateLimitMap
          .get(ip)
          .filter((timestamp) => timestamp > windowStart);

        requests.push(now);
        rateLimitMap.set(ip, requests);

        if (requests.length > limit) {
            return { success: false, remaining: 0 };
        }

        return { success: true, remaining: limit - requests.length };
    };
}

// Clean up old entries every 5 minutes to prevent memory leak
setInterval(() => {
    const now = Date.now();
    for (const [ip, timestamps] of rateLimitMap.entries()) {
        const valid = timestamps.filter((t) => now - t < 60 * 1000);
        if (valid.length === 0) rateLimitMap.delete(ip);
        else rateLimitMap.set(ip, valid);
    }
}, 5 * 60 * 1000);