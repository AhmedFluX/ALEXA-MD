// config.js - Centralized configuration 
import dotenv from 'dotenv';
dotenv.config();

const configValue = {
    // MongoDB Configuration (only this is from process.env)
    MONGODB_URL: process.env.MONGODB_URL || '',
    
    // Fixed Database Name
    DB_NAME: process.env.DB_NAME || 'alexa-md',
    
    // Collections Configuration
    COLLECTIONS: {
        SESSIONS: 'whatsapp_sessions',
        NUMBERS: 'active_numbers',
        CONFIGS: 'bot_configs'
    },
    
    // Bot Configuration
    AUTO_VIEW_STATUS: 'true',
    AUTO_RECORDING: 'false',
    AUTO_REACT: 'false',
    AUTO_TYPING: 'false',
    ALWAYS_ONLINE: 'false',
    VERSION: '1.0.0 Bᴇᴛᴀ',
    DESCRIPTION: '*© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ*',
    ANTI_DELETE_PATH: 'inbox',
    ANTI_DELETE: 'false',
    ANTI_EDIT_PATH: 'inbox',
    ANTI_EDIT: 'false',
    STICKER_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
    ANTI_LINK: 'true',
    WELCOME: 'false',
    GOODBYE: 'false',
    WELCOME_MESSAGE: '*_@user joined the group, welcome! 🎉_*',
    GOODBYE_MESSAGE: '*_@user has left the group, we will miss them! 👋_*',
    ADMIN_ACTION: 'false',
    MODE: 'public',
    PREFIX: '.',
    ANTI_CALL: 'false',
    REJECT_MSG: '*Call Rejected Automatically 📵*',
    READ_MESSAGE: 'false',
    AUTO_STATUS_SEEN: 'true',
    OWNER_REACT: 'false',
    OWNER_EMOJIS: ['❤️', '🧡', '💛', '💚', '🩵', '💙', '💜', '🩷', '🤎', '🖤', '🩶', '🤍', '❤️‍🔥', '❤️‍🩹', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'],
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
] ,
    
    // Bot Identity
    BOT_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
    OWNER_NAME: process.env.OWNER_NAME || '𝐀𝐇𝐌𝐄𝐃',
    OWNER_NUMBER: (process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
    DEV: (process.env.DEV_NUMBER || process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
    IK_IMAGE_PATH: './lib/alexa.jpg',
    BOT_IMAGE: 'https://files.catbox.moe/x2f099.jpg',
    



    // System Configuration
    MAX_RETRIES: 3,
    OTP_EXPIRY: 300000,
        BANNED: [],
        SUDO: (process.env.SUDO_NUMBERS || process.env.OWNER_NUMBER || '').split(',').map(n => n.replace(/\D/g, '')).filter(Boolean).map(n => `${n}@s.whatsapp.net`),
    
    // Default Settings Template
    DEFAULT_SETTINGS: {
        // Status & View Settings
        AUTO_VIEW_STATUS: 'true',
        AUTO_STATUS_SEEN: 'true',
        READ_MESSAGE: 'false',
        
        // Auto Actions
        AUTO_RECORDING: 'false',
        AUTO_REACT: 'false',
        AUTO_TYPING: 'false',
        ALWAYS_ONLINE: 'false',
        OWNER_REACT: 'false',
        
        // Anti Features
        ANTI_DELETE: 'false',
        ANTI_DELETE_PATH: 'inbox',
        ANTI_EDIT: 'false',
        ANTI_EDIT_PATH: 'inbox',
        ANTI_CALL: 'false',
        ANTI_LINK: 'true',
        
        // Group Events
        WELCOME: 'false',
        GOODBYE: 'false',
        ADMIN_ACTION: 'false',
        
        // Message Templates
        WELCOME_MESSAGE: '*_@user joined the group, welcome! 🎉_*',
        GOODBYE_MESSAGE: '*_@user has left the group, we will miss them! 👋_*',
        REJECT_MSG: '*Call Rejected Automatically 📵*',
        // Bot Identity
        VERSION: '1.0.0 Bᴇᴛᴀ',
        OWNER_NAME: process.env.OWNER_NAME || '𝐀𝐇𝐌𝐄𝐃',
        OWNER_NUMBER: (process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
        DEV: (process.env.DEV_NUMBER || process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
        DESCRIPTION: '*© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ*',
        STICKER_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
        MODE: 'public',
        PREFIX: '.',
        BOT_NAME: '𝐀𝐋𝐄𝐗𝐀-𝐌𝐃',
        BOT_IMAGE: 'https://files.catbox.moe/x2f099.jpg',
        
        REACT_EMOJIS: ['😂', '❤️', '🔥', '👏', '😮', '😢', '🤣', '👍', '🎉', '🤔', '🙏', '😍', '😊', '🥰', '💕', '🤩', '✨', '😎', '🥳', '🙌'],
        OWNER_EMOJIS: ['❤️', '🔥', '👑', '⭐', '💎'],
        
        // Lists
        BANNED: [],
        SUDO: (process.env.SUDO_NUMBERS || process.env.OWNER_NUMBER || '').split(',').map(n => n.replace(/\D/g, '')).filter(Boolean).map(n => `${n}@s.whatsapp.net`)
    }
};

export const config = configValue;
export default configValue;

export const MONGODB_URL = configValue.MONGODB_URL;
export const DB_NAME = configValue.DB_NAME;
export const COLLECTIONS = configValue.COLLECTIONS;
export const AUTO_VIEW_STATUS = configValue.AUTO_VIEW_STATUS;
export const AUTO_RECORDING = configValue.AUTO_RECORDING;
export const AUTO_REACT = configValue.AUTO_REACT;
export const AUTO_TYPING = configValue.AUTO_TYPING;
export const ALWAYS_ONLINE = configValue.ALWAYS_ONLINE;
export const VERSION = configValue.VERSION;
export const DESCRIPTION = configValue.DESCRIPTION;
export const ANTI_DELETE_PATH = configValue.ANTI_DELETE_PATH;
export const ANTI_DELETE = configValue.ANTI_DELETE;
export const ANTI_EDIT_PATH = configValue.ANTI_EDIT_PATH;
export const ANTI_EDIT = configValue.ANTI_EDIT;
export const STICKER_NAME = configValue.STICKER_NAME;
export const ANTI_LINK = configValue.ANTI_LINK;
export const WELCOME = configValue.WELCOME;
export const GOODBYE = configValue.GOODBYE;
export const WELCOME_MESSAGE = configValue.WELCOME_MESSAGE;
export const GOODBYE_MESSAGE = configValue.GOODBYE_MESSAGE;
export const ADMIN_ACTION = configValue.ADMIN_ACTION;
export const MODE = configValue.MODE;
export const PREFIX = configValue.PREFIX;
export const ANTI_CALL = configValue.ANTI_CALL;
export const REJECT_MSG = configValue.REJECT_MSG;
export const READ_MESSAGE = configValue.READ_MESSAGE;
export const AUTO_STATUS_SEEN = configValue.AUTO_STATUS_SEEN;
export const OWNER_REACT = configValue.OWNER_REACT;
export const OWNER_EMOJIS = configValue.OWNER_EMOJIS;
export const REACT_EMOJIS = configValue.REACT_EMOJIS;
export const BOT_NAME = configValue.BOT_NAME;
export const OWNER_NAME = configValue.OWNER_NAME;
export const OWNER_NUMBER = configValue.OWNER_NUMBER;
export const DEV = configValue.DEV;
export const IK_IMAGE_PATH = configValue.IK_IMAGE_PATH;
export const BOT_IMAGE = configValue.BOT_IMAGE;
export const MAX_RETRIES = configValue.MAX_RETRIES;
export const OTP_EXPIRY = configValue.OTP_EXPIRY;
export const DEFAULT_SETTINGS = configValue.DEFAULT_SETTINGS;
