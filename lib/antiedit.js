
import { isJidGroup } from '@whiskeysockets/baileys';
import { loadMessage } from './store.js';
import config from '../config.js';

// Function to get message content from various message types
const getMessageContent = (msg) => {
    if (!msg) return '';

    // Handle protocol message editedMessage structure
    if (msg.conversation) return msg.conversation;
    if (msg.extendedTextMessage?.text) {
        return msg.extendedTextMessage.text;
    }
    if (msg.imageMessage?.caption) {
        return msg.imageMessage.caption;
    }
    if (msg.videoMessage?.caption) {
        return msg.videoMessage.caption;
    }

    // Handle stored messages
    if (msg.message) {
        if (msg.message.conversation) {
            return msg.message.conversation;
        }
        if (msg.message.extendedTextMessage?.text) {
            return msg.message.extendedTextMessage.text;
        }
        if (msg.message.imageMessage?.caption) {
            return msg.message.imageMessage.caption;
        }
        if (msg.message.videoMessage?.caption) {
            return msg.message.videoMessage.caption;
        }
    }

    return '';
};

const AntiEdit = async (conn, msg) => {
    try {
        if (!conn || !msg?.message?.protocolMessage?.editedMessage) {
            return;
        }

        // Get user configuration
        const userConfig = conn.userConfig || {
            ...config.DEFAULT_SETTINGS
        };

        // Check Anti-Edit setting
        if (userConfig.ANTI_EDIT !== 'true') return;

        const protocolMsg = msg.message.protocolMessage;
        const messageId = protocolMsg.key?.id;

        if (!messageId) return;

        const originalMsg = await loadMessage(messageId);

        // Check original message
        if (!originalMsg || !originalMsg.message) return;

        const originalMessageObj = originalMsg.message;

        // Skip messages sent by bot
        if (originalMessageObj.key?.fromMe) return;

        // Skip if bot is editing
        const editorJid =
            msg.key?.participant || msg.key?.remoteJid;

        const botNumber = conn.user?.id
            ? conn.user.id.split(':')[0] + '@s.whatsapp.net'
            : null;

        if (editorJid === botNumber) return;

        // Get original and edited text
        const originalText = getMessageContent(originalMessageObj);
        const editedText = getMessageContent(
            protocolMsg.editedMessage
        );

        if (!originalText && !editedText) return;

        // Get sender
        const sender =
            originalMessageObj.key?.participant ||
            originalMessageObj.key?.remoteJid;

        if (!sender) return;

        const senderNumber = sender.split('@')[0];
        const isGroup = isJidGroup(originalMsg.jid);

        // Determine destination
        let jid;

        if (isGroup) {
            jid = userConfig.ANTI_EDIT_PATH === 'inbox'
                ? botNumber
                : originalMsg.jid;
        } else {
            jid = userConfig.ANTI_EDIT_PATH === 'inbox'
                ? botNumber
                : originalMsg.jid;
        }

        if (!jid) return;

        // Royal Diamond alert
        const alertInfo =
            `*╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮*\n` +
            `┃ 👤 sᴇɴᴅᴇʀ: @${senderNumber}\n` +
            `┃ ✏️ ᴀᴄᴛɪᴏɴ: ᴍᴇssᴀɢᴇ ᴇᴅɪᴛᴇᴅ\n` +
            `╰━━━━━━━━━━╯`;

        const alertText =
            `*⚠️ ᴇᴅɪᴛᴇᴅ ᴍᴇssᴀɢᴇ ᴀʟᴇʀᴛ!*\n\n` +
            `${alertInfo}\n\n` +
            `*╭━━〔 📄 ᴏʀɪɢɪɴᴀʟ 〕━━╮*\n` +
            `${originalText || '[ᴇᴍᴘᴛʏ]'}\n` +
            `*╰━━━━━━━━━━╯*\n\n` +
            `*╭━━〔 ✏️ ᴇᴅɪᴛᴇᴅ ᴛᴏ 〕━━╮*\n` +
            `${editedText || '[ᴇᴍᴘᴛʏ]'}\n` +
            `*╰━━━━━━━━━━╯`;

        const mentionedJid = [sender];

        if (
            msg.key?.participant &&
            msg.key.participant !== sender
        ) {
            mentionedJid.push(msg.key.participant);
        }

        // Send with rate-limit handling
        try {
            await conn.sendMessage(
                jid,
                {
                    text: alertText,
                    contextInfo: {
                        mentionedJid: mentionedJid.length
                            ? mentionedJid
                            : undefined
                    }
                },
                { quoted: originalMessageObj }
            ).catch(e => {
                if (
                    e.message?.includes('rate-overlimit') ||
                    e.message?.includes('429')
                ) return;
            });
        } catch (error) {
            // Silent fail
        }

    } catch (error) {
        // Silent fail
    }
};

export { AntiEdit };

export default { AntiEdit };
