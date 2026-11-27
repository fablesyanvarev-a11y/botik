const {
  Client,
  GatewayIntentBits
} = require('discord.js');

const {
  joinVoiceChannel,
  VoiceConnectionStatus,
  entersState
} = require('@discordjs/voice');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ВСТАВЬ СВОИ ДАННЫЕ
const TOKEN = 'MTU3NTY5MTI5MDExNTMxMzc4NA.GjfzNi.6fM4nEIUy6H3oXVNJxeBlYnqNZNPH7dDWAOLxk';
const CHANNEL_ID = '1575647761188266136';

client.once('ready', async () => {
  console.log(`Vice AFK запущен: ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    if (!channel || !channel.isVoiceBased()) {
      throw new Error('Голосовой канал не найден!');
    }

    const connection = joinVoiceChannel({
      channelId: channel.id,
      guildId: channel.guild.id,
      adapterCreator: channel.guild.voiceAdapterCreator,
      selfDeaf: true,
      selfMute: true
    });

    await entersState(
      connection,
      VoiceConnectionStatus.Ready,
      30000
    );

    console.log('Vice AFK подключился к голосовому каналу!');
  } catch (error) {
    console.error('Ошибка подключения:', error);
  }
});

client.login(TOKEN);