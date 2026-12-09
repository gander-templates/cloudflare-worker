import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

it("responds on /api/hello", async () => {
    const res = await exports.default.fetch("https://example.com/api/hello");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ hello: "world" });
});
