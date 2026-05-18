require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  SlashCommandBuilder,
  REST,
  Routes
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const commands = [
  new SlashCommandBuilder()
    .setName('vouch')
    .setDescription('Kirim vouch')
    .addStringOption(option =>
      option.setName('seller')
        .setDescription('Seller')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('buyer')
        .setDescription('Buyer')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('nominal')
        .setDescription('Nominal transaksi')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('handledby')
        .setDescription('Handled by')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('rating')
        .setDescription('Rating 1-5')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('komentar')
        .setDescription('Komentar')
        .setRequired(true)
    )
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Register slash command...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log('Slash command ready');
  } catch (error) {
    console.error(error);
  }
})();

client.once('ready', () => {
  console.log(`${client.user.tag} online`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'vouch') {

    const seller = interaction.options.getString('seller');
    const buyer = interaction.options.getString('buyer');
    const nominal = interaction.options.getString('nominal');
    const handledby = interaction.options.getString('handledby');
    const rating = interaction.options.getInteger('rating');
    const komentar = interaction.options.getString('komentar');

    const stars = '⭐'.repeat(rating);

    const embed = new EmbedBuilder()
      .setColor('#57F287')
      .setTitle('✅ VOUCH RECEIVED ✅')
      .addFields(
        {
          name: 'Nominal',
          value: nominal,
          inline: false
        },
        {
          name: 'Seller',
          value: seller,
          inline: false
        },
        {
          name: 'Buyer',
          value: buyer,
          inline: false
        },
        {
          name: 'Handled by',
          value: handledby,
          inline: false
        },
        {
          name: 'Rating',
          value: stars,
          inline: false
        },
        {
          name: 'Komentar',
          value: komentar,
          inline: false
        },
        {
          name: 'Ticket ID',
          value: `${Math.floor(Math.random() * 9999)}`,
          inline: false
        },
        {
          name: 'Source',
          value: 'Official MM Ticket',
          inline: false
        }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
});

client.login(process.env.DISCORD_TOKEN);
