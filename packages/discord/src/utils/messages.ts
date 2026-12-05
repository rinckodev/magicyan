import type { Client, Message, MessageManager } from "discord.js";

/**
 * Fetches messages from a channel, even beyond the 100-message API limit.
 *
 * @param manager - The message manager to fetch from (e.g. `channel.messages`).
 * @param limit - Maximum number of messages to fetch. Defaults to `100`.
 * @returns The fetched messages, from newest to oldest.
 *
 * @example
 * ```ts
 * const messages = await fetchMessages(channel.messages, 250);
 * ```
 */
export async function fetchMessages(
    manager: MessageManager,
    limit: number = 100
): Promise<Message[]> {
    const messages: Message[] = [];
    let before: string | undefined;

    if (limit <= 0) return messages;

    while (messages.length < limit) {
        const remaining = limit - messages.length;
        const amount = Math.min(100, remaining);

        const fetched = await manager.fetch({
            limit: amount, ...(before && { before })
        });

        if (fetched.size === 0) break;

        messages.push(...fetched.values());

        before = fetched.last()?.id;

        if (fetched.size < amount) break;
    }
    return messages;
}

const MESSAGE_URL_REGEX =
    /^https?:\/\/(?:(?:ptb|canary)\.)?discord(?:app)?\.com\/channels\/(\d+|@me)\/(\d+)\/(\d+)\/?$/;

/**
 * Fetches a message from a Discord message URL.
 *
 * @param client - The Discord client used to fetch the guild, channel and message.
 * @param url - A message link, such as `https://discord.com/channels/guildId/channelId/messageId`.
 * Links from guilds and DMs (`@me`) are supported.
 * @returns The message, or `null` if the URL is invalid or the message
 * can't be found or accessed. This function never throws.
 *
 * @example
 * ```ts
 * const message = await fetchMessageFromURL(client, url);
 *
 * if (message) console.log(message.content);
 * ```
 */
export async function fetchMessageFromURL(
    client: Client, 
    url: string
): Promise<Message | null> {
    const match = MESSAGE_URL_REGEX.exec(String(url ?? '').trim());
    if (!match) return null;

    const [, guildId, channelId, messageId] = match;

    if (guildId !== '@me') {
        try {
            const guild = await client.guilds.fetch(guildId);

            const channel = await guild.channels
                .fetch(channelId)
                .catch(() => null) ??
                await client.channels
                    .fetch(channelId)
                    .catch(() => null);

            if (
                channel?.isTextBased() && 
                "guild" in channel &&
                channel.guildId === guildId
            ){
                return await channel.messages.fetch(messageId);
            }
        } catch {}
    }
    try {
        const channel = await client.channels.fetch(channelId);

        if (channel && channel?.isDMBased()) {
            return await channel.messages.fetch(messageId);
        }
    } catch {}
    return null;
}