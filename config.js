
/**
 * 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃
 * ᴄᴇɴᴛʀᴀʟ ᴄᴏɴꜰɪɢᴜʀᴀᴛɪᴏɴ
 * © 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ
 */

import dotenv from 'dotenv';

dotenv.config();

const config = {
    // ᴍᴏɴɢᴏᴅʙ ᴄᴏɴꜰɪɢᴜʀᴀᴛɪᴏɴ
    MONGODB_URL: process.env.MONGODB_URL || 'mongodb+srv://jawadmd:irfanmd@cluster0.cqcxhti.mongodb.net/?appName=Cluster0',

    DB_NAME: process.env.DB_NAME || 'jawadmd-x0',

    // ᴅᴀᴛᴀʙᴀꜱᴇ ᴄᴏʟʟᴇᴄᴛɪᴏɴꜱ
    COLLECTIONS: {
        SESSIONS: 'whatsapp_sessions',
        NUMBERS: 'active_numbers',
        CONFIGS: 'bot_configs'
    },

    // ʙᴏᴛ ꜱᴇᴛᴛɪɴɢꜱ
    AUTO_VIEW_STATUS: 'true',
    AUTO_RECORDING: 'false',
    AUTO_REACT: 'false',
    AUTO_TYPING: 'false',
    ALWAYS_ONLINE: 'false',

    VERSION: '1.0.0 вᴇᴛᴀ',
    DESCRIPTION: '© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ',

    ANTI_DELETE_PATH: 'inbox',
    ANTI_DELETE: 'false',
    ANTI_EDIT_PATH: 'inbox',
    ANTI_EDIT: 'false',

    STICKER_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
    ANTI_LINK: 'true',

    WELCOME: 'false',
    GOODBYE: 'false',

    WELCOME_MESSAGE:
        '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
        '┃ ᴡᴇʟᴄᴏᴍᴇ, @user! ✨\n' +
        '┃ ᴇɴᴊᴏʏ ʏᴏᴜʀ ꜱᴛᴀʏ.\n' +
        '╰━━━━━━━━━━━━━━╯',

    GOODBYE_MESSAGE:
        '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
        '┃ ɢᴏᴏᴅʙʏᴇ, @user! 👋\n' +
        '┃ ʏᴏᴜ ᴡɪʟʟ ʙᴇ ᴍɪꜱꜱᴇᴅ.\n' +
        '╰━━━━━━━━━━━━━━╯',

    ADMIN_ACTION: 'false',
    MODE: 'public',
    PREFIX: '.',
    ANTI_CALL: 'false',

    REJECT_MSG:
        '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
        '┃ ᴄᴀʟʟ ʀᴇᴊᴇᴄᴛᴇᴅ ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ 📵\n' +
        '╰━━━━━━━━━━━━━━╯',

    READ_MESSAGE: 'false',
    AUTO_STATUS_SEEN: 'true',
    OWNER_REACT: 'false',

    // ᴏᴡɴᴇʀ ʀᴇᴀᴄᴛɪᴏɴꜱ
    OWNER_EMOJIS: [
        '❤️', '🧡', '💛', '💚', '🩵', '💙', '💜', '🩷',
        '🤎', '🖤', '🩶', '🤍', '❤️‍🔥', '❤️‍🩹', '❣️',
        '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'
    ],

    // ʀᴇᴀᴄᴛɪᴏɴ ᴇᴍᴏᴊɪꜱ
    REACT_EMOJIS: [
        '❤️','🔥','👏','😮','😢','👍','🎉','🙏','😍','😊','🥰','💕','🤩','✨','😎','🥳','🙌',
        '💖','💗','💓','💞','💘','💝','💟','❣️','♥️','❤️‍🔥','❤️‍🩹',
        '🧡','💛','💚','🩵','💙','💜','🩷','🤍','🤎','🖤','🩶',
        '🌹','🌺','🌸','💐','🌷','🪷','🌻','🌼',
        '⭐','🌟','💫','✨','⚡','☀️','🌈','☄️',
        '👑','💎','🏆','🥇','🎖️','🏅',
        '🎁','🎀','🧸','🍫','🍭','🍬',
        '🦋','🕊️','🦢','🦚','🦜','🐬','🐳','🐠',
        '🍓','🍒','🍑','🍍','🥭','🍉','🍇',
        '🎵','🎶','🎤','🎧','🎸','🎹',
        '🚀','🛸','🌍','🌎','🌏','🌙','⭐',
        '💯','✔️','✅','☑️','💥','💫','🫶','🤝','💪',
        '🏖️','🌊','⛱️','🏝️','🌅','🌄',
        '🎇','🎆','🎊','🎈','🎂','🍰','🧁',
        '💌','📩','📨','💍','💐','🪄',
        '🔮','🪙','💠','🔷','🔹','🔸','🔶',
        '🕯️','🪔','🏵️','🎗️','🌠','🌌',
        '🫰','🤲','🙌','🙏','💐','💝',
        '♾️','☘️','🍀','🌿','🌱','🌴','🎋',
        '🧿','🪬','💎','👑','🏰','🗝️'
    ],

    // ʙᴏᴛ ɪᴅᴇɴᴛɪᴛʏ
    BOT_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
    OWNER_NAME: '𝐀ⱶ֟ؖ۬꧊ᴍᴇᴅ',
    OWNER_NUMBER: '923368414082',
    DEV: '923368414082',

    IK_IMAGE_PATH: './lib/alexa.jpg',
    BOT_IMAGE: 'https://files.catbox.moe/x2f099.jpg',

    // ꜱʏꜱᴛᴇᴍ ꜱᴇᴛᴛɪɴɢꜱ
    MAX_RETRIES: 3,
    OTP_EXPIRY: 300000,
    BANNED: [],

    SUDO: [
        '923368414082@s.whatsapp.net'
    ],

    // ᴅᴇꜰᴀᴜʟᴛ ᴜꜱᴇʀ ꜱᴇᴛᴛɪɴɢꜱ
    DEFAULT_SETTINGS: {
        AUTO_VIEW_STATUS: 'true',
        AUTO_STATUS_SEEN: 'true',
        READ_MESSAGE: 'false',

        AUTO_RECORDING: 'false',
        AUTO_REACT: 'false',
        AUTO_TYPING: 'false',
        ALWAYS_ONLINE: 'false',
        OWNER_REACT: 'false',

        ANTI_DELETE: 'false',
        ANTI_DELETE_PATH: 'inbox',
        ANTI_EDIT: 'false',
        ANTI_EDIT_PATH: 'inbox',
        ANTI_CALL: 'false',
        ANTI_LINK: 'true',

        WELCOME: 'false',
        GOODBYE: 'false',
        ADMIN_ACTION: 'false',

        WELCOME_MESSAGE:
            '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
            '┃ ᴡᴇʟᴄᴏᴍᴇ, @user! ✨\n' +
            '┃ ᴇɴᴊᴏʏ ʏᴏᴜʀ ꜱᴛᴀʏ.\n' +
            '╰━━━━━━━━━━━━━━╯',

        GOODBYE_MESSAGE:
            '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
            '┃ ɢᴏᴏᴅʙʏᴇ, @user! 👋\n' +
            '┃ ʏᴏᴜ ᴡɪʟʟ ʙᴇ ᴍɪꜱꜱᴇᴅ.\n' +
            '╰━━━━━━━━━━━━━━╯',

        REJECT_MSG:
            '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
            '┃ ᴄᴀʟʟ ʀᴇᴊᴇᴄᴛᴇᴅ ᴀᴜᴛᴏᴍᴀᴛɪᴄᴀʟʟʏ 📵\n' +
            '╰━━━━━━━━━━━━━━╯',

        VERSION: '1.0.0 Bᴇᴛᴀ',
        OWNER_NAME: '𝐀ⱶ֟ؖ۬꧊ᴍᴇᴅ',
        OWNER_NUMBER: '923368414082',
        DEV: '923368414082',
        DESCRIPTION: '© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ',
        STICKER_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
        MODE: 'public',
        PREFIX: '.',
        BOT_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
        BOT_IMAGE: 'https://files.catbox.moe/x2f099.jpg',

        REACT_EMOJIS: [
            '😂', '❤️', '🔥', '👏', '😮', '😢', '🤣', '👍',
            '🎉', '🤔', '🙏', '😍', '😊', '🥰', '💕', '🤩',
            '✨', '😎', '🥳', '🙌'
        ],

        OWNER_EMOJIS: ['❤️', '🔥', '👑', '⭐', '💎'],

        BANNED: [],
        SUDO: [
            '923368414082@s.whatsapp.net'
        ]
    }
};

export default config;
 
