
import express from 'express';
import fs from 'fs-extra';
import fsSync from 'fs';
import path from 'path';
import { exec } from 'child_process';
import bodyParser from 'body-parser';
import { MongoClient } from 'mongodb';
import axios from 'axios';
import AdmZip from 'adm-zip';
import pino from 'pino';
import cheerio from 'cheerio';
import moment from 'moment-timezone';
import Jimp from 'jimp';
import { Sticker, createSticker, StickerTypes } from 'wa-sticker-formatter';
import webp from 'node-webpmux';
import crypto from 'crypto';
import FormData from 'form-data';
import os from 'os';
import { fileTypeFromBuffer } from 'file-type';
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const __path = process.cwd();

// WhatsApp Baileys imports
import makeWASocket, {
    useMultiFileAuthState,
    DisconnectReason,
    delay,
    getContentType,
    makeCacheableSignalKeyStore,
    jidNormalizedUser,
    isJidBroadcast,
    proto,
    isJidGroup,
    generateWAMessageContent,
    generateWAMessage,
    prepareWAMessageMedia,
    areJidsSameUser,
    downloadContentFromMessage,
    generateForwardMessageContent,
    generateWAMessageFromContent,
    jidDecode,
    fetchLatestBaileysVersion,
    Browsers,
    getAggregateVotesInPollMessage
} from '@whiskeysockets/baileys';

// Import local modules
import lib from './lib/index.js';
const {
    sms,
    downloadMediaMessage,
    saveContact,
    loadMessage,
    getName,
    getChatSummary,
    saveGroupMetadata,
    getGroupMetadata,
    saveMessageCount,
    getInactiveGroupMembers,
    getGroupMembersMessageCount,
    saveMessage,
    getBuffer,
    getGroupAdmins,
    getRandom,
    h2k,
    isUrl,
    Json,
    runtime,
    sleep,
    fetchJson,
    lidToPhone,
    cleanPN,
    DeletedText,
    DeletedMedia,
    getWarning,
    addWarning,
    clearWarning,
    AntiEdit
} = lib;

// Anti-delete module
import antiDeleteModule from './lib/antidel.js';
const { AntiDelete } = antiDeleteModule;

import events from './command.js';

// Import GroupEvents
import GroupEvents from './lib/groupevents.js';

// Import configuration
import config from './config.js';

// ===============================
// GLOBAL ERROR SAFETY NET
// ===============================
process.on('uncaughtException', (err) => {
    console.error('❌ uncaughtException:', err);
});

process.on('unhandledRejection', (err) => {
    console.error('❌ unhandledRejection:', err);
});

// ===============================
// NEWSLETTER ARRAYS
// ===============================
let newsletterJids = [
    "120363410111386394@newsletter"
];

let FollowChannelJids = [
    "120363410111386394@newsletter"
];

// ===============================
// PLUGIN LOADER FROM GITHUB REPO
// ===============================
const repoZipUrl = 'https://github.com/AhmedFluX/ALEXA-PLUGINS/archive/refs/heads/main.zip';
const pluginFolder = path.join(__dirname, 'plugins');

async function downloadAndLoadPlugins() {
    try {
        console.log('🔄 Loading plugins from server...');

        if (!fsSync.existsSync(pluginFolder)) {
            fsSync.mkdirSync(pluginFolder, { recursive: true });
        }

        const response = await axios.get(repoZipUrl, { responseType: 'arraybuffer' });
        const zip = new AdmZip(Buffer.from(response.data, 'binary'));

        const tempExtractPath = path.join(__dirname, '.temp_plugins');
        if (fsSync.existsSync(tempExtractPath)) {
            await fs.remove(tempExtractPath);
        }
        fsSync.mkdirSync(tempExtractPath, { recursive: true });

        zip.extractAllTo(tempExtractPath, true);

        const extractedFolders = fs.readdirSync(tempExtractPath).filter(f =>
            fs.statSync(path.join(tempExtractPath, f)).isDirectory()
        );

        if (!extractedFolders.length) {
            await fs.remove(tempExtractPath);
            return;
        }

        const extractedRepoPath = path.join(tempExtractPath, extractedFolders[0]);

        // DELETE OLD PLUGINS FOLDER FIRST
        if (fsSync.existsSync(pluginFolder)) {
            console.log('🗑️ Deleting old plugins folder...');
            await fs.remove(pluginFolder);
        }

        // Create fresh plugins folder
        fsSync.mkdirSync(pluginFolder, { recursive: true });

        // Load plugins from plugins folder
        const sourcePluginsPath = path.join(extractedRepoPath, 'plugins');
        if (fsSync.existsSync(sourcePluginsPath)) {
            const newPlugins = fs.readdirSync(sourcePluginsPath);
            let loadedCount = 0;

            for (const plugin of newPlugins) {
                if (plugin.endsWith('.js')) {
                    const sourcePath = path.join(sourcePluginsPath, plugin);
                    const destPath = path.join(pluginFolder, plugin);
                    await fs.copy(sourcePath, destPath);
                    loadedCount++;
                }
            }

            if (loadedCount > 0) {
                console.log(`✅ Loaded ${loadedCount} new plugins`);
            }
        }

        // Load newsletters.js from lib folder
        const sourceLibPath = path.join(extractedRepoPath, 'lib');
        const targetLibPath = path.join(__dirname, 'lib');

        if (fsSync.existsSync(sourceLibPath)) {
            const newslettersFile = path.join(sourceLibPath, 'newsletters.js');
            if (fsSync.existsSync(newslettersFile)) {
                const targetNewslettersPath = path.join(targetLibPath, 'newsletters.js');
                await fs.ensureDir(targetLibPath);
                await fs.copy(newslettersFile, targetNewslettersPath);
                console.log('✅ Loaded newsletters.js from server');
            }
        }

        await fs.remove(tempExtractPath);
        console.log('✅ Plugins and lib files updated successfully');

    } catch (error) {
        console.error('❌ Error loading from server:', error.message);
    }
}

async function loadPlugins() {
    try {
        await downloadAndLoadPlugins();

        // Load newsletters.js if exists
        const newslettersPath = path.join(__dirname, 'lib', 'newsletters.js');
        if (fsSync.existsSync(newslettersPath)) {
            try {
                const loaded = await import(pathToFileURL(newslettersPath).href);

                if (loaded.newsletterJids) {
                    newsletterJids = loaded.newsletterJids;
                }

                if (loaded.FollowChannelJids) {
                    FollowChannelJids = loaded.FollowChannelJids;
                }

                console.log('✅ Newsletters loaded from repo');
            } catch (err) {
                console.error('❌ Error loading newsletters:', err.message);
            }
        }

        // Load plugins
        if (fsSync.existsSync(pluginFolder)) {
            const pluginFiles = fs.readdirSync(pluginFolder).filter(file =>
                file.endsWith('.js') && fs.statSync(path.join(pluginFolder, file)).isFile()
            );

            for (const plugin of pluginFiles) {
                try {
                    await import(pathToFileURL(path.join(pluginFolder, plugin)).href);
                } catch (err) {
                    console.error(`❌ Error loading plugin ${plugin}:`, err.message);
                }
            }
        }
    } catch (err) {
        console.error('[ ❌ ] Error loading', { Error: err.message });
    }
}

// ===============================
// GARBAGE COLLECTION
// ===============================
setInterval(() => {
    if (global.gc) {
        global.gc();
    }
}, 60000);

// ===============================
// TEMP DIRECTORY MANAGEMENT
// ===============================
const tempDir = path.join(os.tmpdir(), "cache-temp");

if (!fsSync.existsSync(tempDir)) {
    fsSync.mkdirSync(tempDir, { recursive: true });
}

const clearTempDir = () => {
    fsSync.readdir(tempDir, (err, files) => {
        if (err) return;

        for (const file of files) {
            fsSync.unlink(path.join(tempDir, file), (err) => {});
        }
    });
};

setInterval(clearTempDir, 5 * 60 * 1000);

// ===============================
// GLOBAL VARIABLES
// ===============================
const activeSockets = new Map();
const socketCreationTime = new Map();
const sessionStartedAt = new Map();
const connectMsgSentFor = new Map();
const reconnectAttempts = new Map();
const userWarnings = new Map();
const SESSION_BASE_PATH = './session';
const otpStore = new Map();
const MAX_ACTIVE_SESSIONS = 50;

const globalOwner = [
    "923427582273@s.whatsapp.net",
    "923103448168@s.whatsapp.net"
];

if (!fs.existsSync(SESSION_BASE_PATH)) {
    fs.mkdirSync(SESSION_BASE_PATH, { recursive: true });
}

// ===============================
// MONGODB FUNCTIONS
// ===============================
let db;
let mongoClient;

async function connectMongoDB() {
    try {
        mongoClient = new MongoClient(config.MONGODB_URL);
        await mongoClient.connect();
        db = mongoClient.db(config.DB_NAME);

        console.log('✅ MongoDB Connected Successfully');

        await db.collection(config.COLLECTIONS.SESSIONS).createIndex(
            { number: 1 },
            { unique: true }
        );

        await db.collection(config.COLLECTIONS.NUMBERS).createIndex(
            { number: 1 },
            { unique: true }
        );

        await db.collection(config.COLLECTIONS.CONFIGS).createIndex(
            { number: 1 },
            { unique: true }
        );

        return db;
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error);
        throw error;
    }
}

async function saveSessionToMongoDB(number, sessionData) {
    try {
        const sanitizedNumber = number.replace(/[^0-9]/g, '');

        if (
            !sessionData ||
            typeof sessionData !== 'object' ||
            Object.keys(sessionData).length === 0
        ) {
            return false;
        }

        const session = {
            number: sanitizedNumber,
            sessionData: sessionData,
            lastUpdated: new Date(),
            createdAt: new Date()
        };

        await db.collection(config.COLLECTIONS.SESSIONS).updateOne(
            { number: sanitizedNumber },
            { $set: session },
            { upsert: true }
        );

        return true;
    } catch (error) {
        return false;
    }
}

async function getSessionFromMongoDB(number) {
    try {
        const sanitizedNumber = number.replace(/[^0-9]/g, '');

        const session = await db.collection(config.COLLECTIONS.SESSIONS)
            .findOne({ number: sanitizedNumber });

        if (session && session.sessionData) {
            if (
                session.sessionData &&
                typeof session.sessionData === 'object'
            ) {
                console.log(
                    `✅ Session restored from MongoDB for ${sanitizedNumber}`
                );

                return session.sessionData;
            }
        }

        return null;
    } catch (error) {
        return null;
    }
}

async function deleteSessionFromMongoDB(number) {
    try {
        const sanitizedNumber = number.replace(/[^0-9]/g, '');

        await db.collection(config.COLLECTIONS.SESSIONS)
            .deleteOne({ number: sanitizedNumber });

        return true;
    } catch (error) {
        console.error('❌ Error deleting session from MongoDB:', error);
        throw error;
    }
}

async function deleteConfigFromMongoDB(number) {
    try {
        const sanitizedNumber = number.replace(/[^0-9]/g, '');

        await db.collection(config.COLLECTIONS.CONFIGS)
            .deleteOne({ number: sanitizedNumber });

        return true;
    } catch (error) {
        console.error('❌ Error deleting config from MongoDB:', error);
        throw error;
    }
}

async function saveNumberToMongoDB(number) {
    try {
        const sanitizedNumber = number.replace(/[^0-9]/g, '');

        const numberDoc = {
            number: sanitizedNumber,
            addedAt: new Date(),
            lastActive: new Date()
        };

        await db.collection(config.COLLECTIONS.NUMBERS).updateOne(
            { number: sanitizedNumber },
            { $set: numberDoc },
            { upsert: true }
        );

        return true;
    } catch (error) {
        console.error('❌ Error saving number to MongoDB:', error);
        throw error;
    }
}

async function getAllNumbersFromMongoDB() {
    try {
        const numbers = await db.collection(config.COLLECTIONS.NUMBERS)
            .find({})
            .toArray();

        return numbers.map(n => n.number);
    } catch (error) {
        console.error('❌ Error getting numbers from MongoDB:', error);
        return [];
    }
}

function __INDEX_PART_1_END__() {}
