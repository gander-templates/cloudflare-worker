export default {
    async fetch(request, env): Promise<Response> {
        const { pathname } = new URL(request.url);

        if (pathname === "/api/hello") {
            return Response.json({ hello: "world" });
        }

        return env.ASSETS.fetch(request); // fall back to static files
    },
} satisfies ExportedHandler<Env>;
