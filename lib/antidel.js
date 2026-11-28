
import { isJidGroup } from '@whiskeysockets/baileys';
import { loadMessage } from './store.js';
import config from '../config.js';

const DeletedText = async (
    conn,
    mek,
    jid,
    deleteInfo,
    isGroup,
    update,
    userConfig
) => {
    try {
        if (!conn || !mek || !jid) return;

        const messageContent =
            mek.message?.conversation ||
            mek.message?.extendedTextMessage?.text ||
            'Unknown content';

        const mentionedJid = [];

        if (isGroup && mek.key?.participant) {
            mentionedJid.push(mek.key.participant);
        } else if (!isGroup && mek.key?.remoteJid) {
            mentionedJid.push(mek.key.remoteJid);
        }

        // Send information card
        if (deleteInfo) {
            try {
                await conn.sendMessage(
                    jid,
                    {
                        text: deleteInfo,
                        contextInfo: {
                            mentionedJid: mentionedJid.length
                                ? mentionedJid
                                : undefined
                        }
                    },
                    { quoted: mek }
                ).catch(e => {
                    if (
                        e.message?.includes('rate-overlimit') ||
                        e.message?.includes('429')
                    ) return;
                });
            } catch (e) {
                // Silent fail
            }
        }

        // Send deleted message content
        if (messageContent) {
            try {
                await conn.sendMessage(
                    jid,
                    {
                        text: messageContent,
                        contextInfo: {
                            mentionedJid: mentionedJid.length
                                ? mentionedJid
                                : undefined
                        }
                    },
                    { quoted: mek }
                ).catch(e => {
                    if (
                        e.message?.includes('rate-overlimit') ||
                        e.message?.includes('429')
                    ) return;
                });
            } catch (e) {
                // Silent fail
            }
        }
    } catch (error) {
        // Silent fail - no logs
    }
};

const DeletedMedia = async (
    conn,
    mek,
    jid,
    deleteInfo,
    userConfig
) => {
    try {
        if (!conn || !mek || !jid || !mek.message) return;

        const antideletedmek = structuredClone(mek.message);

        if (!antideletedmek) return;

        const messageType = Object.keys(antideletedmek)[0];

        if (!messageType) return;

        // Send information card
        if (deleteInfo) {
            try {
                await conn.sendMessage(
                    jid,
                    {
                        text: deleteInfo,
                        contextInfo: {
                            mentionedJid: mek.sender
                                ? [mek.sender]
                                : undefined
                        }
                    },
                    { quoted: mek }
                ).catch(e => {
                    if (
                        e.message?.includes('rate-overlimit') ||
                        e.message?.includes('429')
                    ) return;
                });
            } catch (e) {
                // Silent fail
            }
        }

        // Send deleted media
        const mediaTypes = [
            'imageMessage',
            'videoMessage',
            'audioMessage',
            'documentMessage',
            'stickerMessage'
        ];

        if (mediaTypes.includes(messageType)) {
            try {
                await conn.relayMessage(
                    jid,
                    antideletedmek,
                    {}
                ).catch(e => {
                    if (
                        e.message?.includes('rate-overlimit') ||
                        e.message?.includes('429')
                    ) return;
                });
            } catch (e) {
                // Silent fail
            }
        }
    } catch (error) {
        // Silent fail - no logs
    }
};

const AntiDelete = async (conn, updates) => {
    try {
        // Instant validation
        if (!conn || !updates || !Array.isArray(updates)) return;

        // Get user configuration
        const userConfig = conn.userConfig || {
            ...config.DEFAULT_SETTINGS
        };

        // Check Anti-Delete setting
        if (
            !userConfig.ANTI_DELETE ||
            userConfig.ANTI_DELETE !== 'true'
        ) return;

        for (const update of updates) {
            try {
                if (!update?.key?.id) continue;

                if (
                    !update.update ||
                    update.update.message !== null
                ) continue;

                const store = await loadMessage(
                    update.key.id
                ).catch(() => null);

                if (!store?.message || !store?.jid) continue;

                const mek = store.message;
                const isGroup = isJidGroup(store.jid);

                // Determine destination
                let jid;

                if (userConfig.ANTI_DELETE_PATH === 'inbox') {
                    jid = conn.user?.id
                        ? conn.user.id.split(':')[0] +
                          '@s.whatsapp.net'
                        : null;

                    if (!jid) continue;
                } else {
                    jid = isGroup
                        ? store.jid
                        : (update.key?.remoteJid || store.jid);

                    if (!jid) continue;
                }

                // Get sender number
                let senderNumber = 'Unknown';

                if (isGroup && mek.key?.participant) {
                    senderNumber = mek.key.participant.split('@')[0];
                } else if (!isGroup && mek.key?.remoteJid) {
                    senderNumber = mek.key.remoteJid.split('@')[0];
                }

                // Royal Diamond alert pattern
                const deleteInfo =
                    `*╭━━〔 𝐀𝐋𝐄𝐗𝐀-𝐌𝐃 〕━━╮*\n` +
                    `┃ ⚠️ ᴅᴇʟᴇᴛᴇᴅ ᴍᴇssᴀɢᴇ ᴀʟᴇʀᴛ!\n` +
                    `┃ 👤 sᴇɴᴅᴇʀ: @${senderNumber}\n` +
                    `┃ 🗑️ ᴀᴄᴛɪᴏɴ: ᴍᴇssᴀɢᴇ ᴅᴇʟᴇᴛᴇᴅ\n` +
                    `┃ 📩 ᴄᴏɴᴛᴇɴᴛ ɪs ʙᴇʟᴏᴡ.\n` +
                    `╰━━━━━━━━━━╯`;

                // Check message type
                const hasText =
                    mek.message?.conversation ||
                    mek.message?.extendedTextMessage?.text;

                if (hasText) {
                    await DeletedText(
                        conn,
                        mek,
                        jid,
                        deleteInfo,
                        isGroup,
                        update,
                        userConfig
                    );
                } else {
                    const messageKeys = Object.keys(
                        mek.message || {}
                    );

                    const mediaTypes = [
                        'imageMessage',
                        'videoMessage',
                        'audioMessage',
                        'documentMessage',
                        'stickerMessage'
                    ];

                    const isMedia = messageKeys.some(
                        key => mediaTypes.includes(key)
                    );

                    if (isMedia) {
                        await DeletedMedia(
                            conn,
                            mek,
                            jid,
                            deleteInfo,
                            userConfig
                        );
                    }
                }
            } catch (error) {
                // Silent fail on individual update errors
                continue;
            }
        }
    } catch (error) {
        // Silent fail - no logs
    }
};

export {
    DeletedText,
    DeletedMedia,
    AntiDelete
};

export default {
    DeletedText,
    DeletedMedia,
    AntiDelete
};
