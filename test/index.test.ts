import { exports } from "cloudflare:workers";
import { expect, it } from "vitest";

it("responds with Hello World!", async () => {
    const res = await exports.default.fetch("https://example.com");
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("Hello World!");
});
