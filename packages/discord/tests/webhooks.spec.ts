import { describe, expect, test } from "bun:test";
import { WebhookClient, type WebhookClientData, type WebhookClientOptions } from "discord.js";
import { createWebhookClient } from "#package";

const id = "123456789012345678";
const token = "a".repeat(68);
const url = `https://discord.com/api/webhooks/${id}/${token}`;
const options: WebhookClientOptions = { allowedMentions: { parse: [] } };

describe("createWebhookClient", () => {
    test.each<[string, string]>([
        ["default", url],
        ["with API version", `https://discord.com/api/v10/webhooks/${id}/${token}`],
        ["canary", `https://canary.discord.com/api/webhooks/${id}/${token}`],
        ["ptb", `https://ptb.discord.com/api/webhooks/${id}/${token}`],
    ])("creates a client from a URL (%s)", (_: string, input: string): void => {
        const client: WebhookClient | null = createWebhookClient(input);

        expect(client).toBeInstanceOf(WebhookClient);
        expect(client?.id).toBe(id);
        expect(client?.token).toBe(token);
    });

    test("creates a client from id and token", () => {
        const client: WebhookClient | null = createWebhookClient({ id, token });

        expect(client).toBeInstanceOf(WebhookClient);
        expect(client?.id).toBe(id);
        expect(client?.token).toBe(token);
    });

    test("forwards options with a URL", () => {
        const client: WebhookClient | null = createWebhookClient(url, options);

        expect(client?.options.allowedMentions).toEqual({ parse: [] });
    });

    test("forwards options with id and token", () => {
        const client: WebhookClient | null = createWebhookClient({ id, token }, options);

        expect(client?.options.allowedMentions).toEqual({ parse: [] });
    });

    test.each<[string, string]>([
        ["empty string", ""],
        ["plain text", "not a url"],
        ["wrong domain", `https://example.com/api/webhooks/${id}/${token}`],
        ["missing token", `https://discord.com/api/webhooks/${id}`],
    ])("returns null for an invalid URL (%s)", (_: string, input: string): void => {
        expect(createWebhookClient(input)).toBeNull();
    });

    test("returns null when the constructor throws on null data", () => {
        expect(createWebhookClient(null as unknown as WebhookClientData)).toBeNull();
    });
});