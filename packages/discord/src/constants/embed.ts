/**
 * Embed limits
 * @see https://discordjs.guide/legacy/popular-topics/embeds#embed-limits
 */
export enum EmbedLimit {
    All=6000,
    AuthorName=256,
    Title=256,
    Description=4096,
    Fields=25,
    FieldName=256,
    FieldValue=1024,
    FooterText=2048,
    URL=2048
}