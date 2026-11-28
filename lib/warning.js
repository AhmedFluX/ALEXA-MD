
// lib/warning.js - ALEXA-MD Warning System

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ESM __dirname support
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to warnings.json in lib directory
const warningsPath = path.join(__dirname, 'warnings.json');

// Ensure warnings file exists
if (!fs.existsSync(warningsPath)) {
    fs.writeFileSync(warningsPath, JSON.stringify([]));
}

// Auto clear all warnings every 10 minutes (600000 ms)
setInterval(() => {
    try {
        fs.writeFileSync(warningsPath, JSON.stringify([]));
        console.log(
            '╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮\n' +
            '┃ ⚠️ ᴀʟʟ ᴡᴀʀɴɪɴɢs ᴄʟᴇᴀʀᴇᴅ\n' +
            '┃ ᴀᴜᴛᴏ ᴄʟᴇᴀʀ ɪɴᴛᴇʀᴠᴀʟ: 10 ᴍɪɴᴜᴛᴇs\n' +
            '╰━━━━━━━━━━━━━━╯\n' +
            '© 𝐏oᴡᴇʀᴇᴅ 𝐁ʏ 𝐀нᴍᴇᴅ'
        );
    } catch (error) {
        console.error('⚠️ ᴇʀʀᴏʀ ᴀᴜᴛᴏ-ᴄʟᴇᴀʀɪɴɢ ᴡᴀʀɴɪɴɢs:', error);
    }
}, 600000); // 10 minutes in milliseconds


// ===== LINK WARNINGS =====

function getLinkWarnings() {
    try {
        const data = fs.readFileSync(warningsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('ᴇʀʀᴏʀ ʀᴇᴀᴅɪɴɢ ᴡᴀʀɴɪɴɢs.ᴊsᴏɴ:', error);
        return [];
    }
}

function saveLinkWarnings(warningsArray) {
    try {
        fs.writeFileSync(warningsPath, JSON.stringify(warningsArray, null, 2));
        return true;
    } catch (error) {
        console.error('ᴇʀʀᴏʀ ᴡʀɪᴛɪɴɢ ᴡᴀʀɴɪɴɢs.ᴊsᴏɴ:', error);
        return false;
    }
}

function getLinkWarningCount(senderNumber) {
    try {
        const warnings = getLinkWarnings();

        for (let item of warnings) {
            if (item.startsWith(senderNumber + '-')) {
                return parseInt(item.split('-')[1]) || 1;
            }
        }

        return 0;
    } catch (error) {
        console.error('ᴇʀʀᴏʀ ɢᴇᴛᴛɪɴɢ ᴡᴀʀɴɪɴɢ ᴄᴏᴜɴᴛ:', error);
        return 0;
    }
}

function addLinkWarning(senderNumber) {
    try {
        let warnings = getLinkWarnings();
        let found = false;
        let newWarnings = [];
        let newCount = 1;

        for (let item of warnings) {
            if (item.startsWith(senderNumber + '-')) {
                let currentCount = parseInt(item.split('-')[1]) || 1;
                newCount = currentCount + 1;
                newWarnings.push(`${senderNumber}-${newCount}`);
                found = true;
            } else {
                newWarnings.push(item);
            }
        }

        if (!found) {
            newWarnings.push(`${senderNumber}-1`);
        }

        saveLinkWarnings(newWarnings);
        return newCount;
    } catch (error) {
        console.error('ᴇʀʀᴏʀ ᴀᴅᴅɪɴɢ ᴡᴀʀɴɪɴɢ:', error);
        return 1;
    }
}

function removeLinkWarning(senderNumber) {
    try {
        let warnings = getLinkWarnings();
        let newWarnings = warnings.filter(
            item => !item.startsWith(senderNumber + '-')
        );

        saveLinkWarnings(newWarnings);
        return true;
    } catch (error) {
        console.error('ᴇʀʀᴏʀ ʀᴇᴍᴏᴠɪɴɢ ᴡᴀʀɴɪɴɢ:', error);
        return false;
    }
}


// ===== GENERIC WARNING FUNCTIONS =====

function getWarning(senderNumber) {
    return getLinkWarningCount(senderNumber);
}

function addWarning(senderNumber) {
    return addLinkWarning(senderNumber);
}

function clearWarning(senderNumber) {
    return removeLinkWarning(senderNumber);
}


// ===== ESM EXPORTS =====

export {
    getWarning,
    addWarning,
    clearWarning
};

export default {
    getWarning,
    addWarning,
    clearWarning
};
