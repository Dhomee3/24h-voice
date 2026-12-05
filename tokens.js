// status can be "online", "idle", "dnd", or "invisible" or "offline"
export default [
    {
        channelId: "1564545130168582164",
        serverId: "1564542297545244732",
        token: process.env.token1,
        selfDeaf: false,
        autoReconnect: {
            enabled: true,
            delay: 1, // ثواني
            maxRetries: 100,
        },
        presence: {
            status: "idle",
        },
        selfMute: true,
    },
];
