import { createColorPicker, createComponents, createLabel, createMenuActionItem, createModal, createOverflowGroup, createOverflowMenu, createRow, CustomItents } from "#package";
import { Client, GuildMember, MenuActionItemStyle, RouteBases } from "discord.js";

const client = new Client({
    intents: CustomItents.All
});

client.on("clientReady", (c) => {
    console.log("ready!", c.user.username);

    c.application.commands.set([
        {
            name: "test",
            description: "test",
        }
    ]);
});

const menuIds = {
    Section: 1,
    SectionText: 2,
    SectionThumb: 3,
    Row: 4,
    RowButton: 5,
    Gallery: 6,
    Separator: 7,
    File: 8,
    Text: 9,
} as const;

client.on("interactionCreate", async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const actionFac = (customId: string) => createMenuActionItem({
        label: customId, customId, emoji: "🧪"
    });

    const omenutest = createOverflowMenu(
        createOverflowGroup(
            "Group 01",
            actionFac("group 01 - item 01"),
            actionFac("group 01 - item 02"),
            actionFac("group 01 - item 03"),
            actionFac("group 01 - item 04"),
        ),
        createOverflowGroup(
            "Group 02",
            actionFac("group 02 - item 01"),
            actionFac("group 02 - item 02"),
            actionFac("group 02 - item 03"),
            createMenuActionItem({
                label: "Clique no link",
                url: RouteBases.api,
                style: MenuActionItemStyle.Link
            })
        )
    )

    const omenu = createOverflowMenu(
        createOverflowGroup("Mensagem",
            createMenuActionItem({
                customId: `/messages/delete/${interaction.id}`,
                label: "Excluir mensagem",
                description: "Remove a mensagem do canal",
                emoji: "🗑️"
            }),
            createMenuActionItem({
                customId: `/messages/spam/${interaction.id}`,
                label: "Marcar como spam",
                description: "Exclui e denuncia para o discord",
                emoji: "🚫"
            }),
            createMenuActionItem({
                customId: `/messages/ignore/${interaction.id}`,
                label: "Ignorar denúncia",
                description: "Manter a mensagem como está",
                emoji: "✅"
            }),
        ),
        createOverflowGroup("Membro",
            createMenuActionItem({
                customId: `/members/timeout/${interaction.user.id}`,
                label: "Castigo de 10 minutos",
                description: "Aplica um castigo temporário ao membro",
                emoji: "⏳",
                style: MenuActionItemStyle.Danger
            }),
            createMenuActionItem({
                customId: `/members/kick/${interaction.user.id}`,
                label: "Expulsar membro",
                description: "Remove o membro do servidor",
                emoji: "👢",
                style: MenuActionItemStyle.Danger
            }),
            createMenuActionItem({
                customId: `/members/ban/${interaction.user.id}`,
                label: "Banir membro",
                description: "Remove o membro permanentemente do servidor",
                emoji: "⭕",
                style: MenuActionItemStyle.Danger
            }),
        ),
        createOverflowGroup("Contexto",
            createMenuActionItem({
                url: RouteBases.api,
                label: "Ver mensagem",
                emoji: "🔗"
            }),
        ),
    )

    const member = interaction.member as GuildMember;

    await interaction.reply({
        flags: ["Ephemeral", "IsComponentsV2"],
        components: createComponents(
            createRow(omenutest)
            // createCollapsible(
            //     createCollapsibleItem({
            //             label: "test",
            //             description: "test123",
            //         },
            //         createRow(
            //             new ButtonBuilder({
            //                 customId: "test1234",
            //                 label: "test",
            //                 style: ButtonStyle.Success
            //             }),
            //             omenu
            //         )
            //     ),
            //     createCollapsibleItem(
            //         "Outra sessão",
            //         createRow(
            //             new ButtonBuilder({
            //                 customId: "12",
            //                 label: "Clique",
            //                 style: ButtonStyle.Secondary
            //             }),
            //         )
            //     ),
            //     createCollapsibleItem(
            //         "Outra sessão",
            //         "description ".repeat(3), true,
            //         createThumbArea(
            //             "test 143",
            //             createThumbnail(
            //                 member.displayAvatarURL(),
            //                 ThumbnailSize.Small
            //             ),
            //         ),
            //         createThumbArea(
            //             "test 143",
            //             createThumbnail(
            //                 member.displayAvatarURL(),
            //                 ThumbnailSize.Medium
            //             ),
            //         ),
            //         createThumbArea(
            //             "test 143",
            //             createThumbnail(
            //                 member.displayAvatarURL(),
            //                 ThumbnailSize.Large
            //             ),
            //         )
            //     ),
            // ),
            // createRow(
            //     new ButtonBuilder({
            //         customId: "test123",
            //         label: "test",
            //         style: ButtonStyle.Danger
            //     }),
            // )
        )
    })
});

client.on("interactionCreate", async interaction => {
    if (!interaction.isMenuActionItem()) return;
    
    await interaction.showModal(createModal(
        "mymodal",
        "My modal",
        createLabel(
            "test",
            "test123",
            createColorPicker("color")
        )
    ))
})

client.login(process.env.BOT_TOKEN);

