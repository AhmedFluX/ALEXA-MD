
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import ffmpegInstaller from '@ffmpeg-installer/ffmpeg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ffmpegPath = ffmpegInstaller.path;

class UniversalConverter {
    constructor() {
        this.tempDir = path.join(__dirname, '../temp');
        this.ensureTempDir();

        this.logFile = path.join(__dirname, '../logs/converter.log');
        this.setupLogging();
    }

    ensureTempDir() {
        if (!fs.existsSync(this.tempDir)) {
            fs.mkdirSync(this.tempDir, { recursive: true });
        }
    }

    setupLogging() {
        if (!fs.existsSync(path.dirname(this.logFile))) {
            fs.mkdirSync(path.dirname(this.logFile), { recursive: true });
        }
    }

    async logError(error) {
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ERROR: ${error.stack || error}\n`;

        fs.appendFileSync(this.logFile, logMessage);
    }

    async cleanFile(file) {
        if (file && fs.existsSync(file)) {
            try {
                await fs.promises.unlink(file);
            } catch (cleanError) {
                await this.logError(cleanError);
            }
        }
    }

    async convert(buffer, args, ext, ext2) {
        const timestamp = Date.now();
        const inputPath = path.join(this.tempDir, `${timestamp}.${ext}`);
        const outputPath = path.join(this.tempDir, `${timestamp}.${ext2}`);

        try {
            await fs.promises.writeFile(inputPath, buffer);

            return new Promise((resolve, reject) => {
                const ffmpeg = spawn(
                    ffmpegPath,
                    [
                        '-y',
                        '-i', inputPath,
                        ...args,
                        outputPath
                    ],
                    { timeout: 900000 }
                );

                let errorOutput = '';

                ffmpeg.stderr.on('data', (data) => {
                    const errorData = data.toString();
                    errorOutput += errorData;
                    console.error('FFmpeg Error:', errorData);
                });

                ffmpeg.on('close', async (code) => {
                    await this.cleanFile(inputPath);

                    if (code !== 0) {
                        await this.logError(
                            new Error(
                                `FFmpeg process exited with code ${code}\n${errorOutput}`
                            )
                        );

                        await this.cleanFile(outputPath);

                        return reject(
                            new Error(
                                `Conversion failed (code ${code}). Check logs for details.`
                            )
                        );
                    }

                    try {
                        const result = await fs.promises.readFile(outputPath);
                        await this.cleanFile(outputPath);
                        resolve(result);
                    } catch (readError) {
                        await this.logError(readError);
                        reject(new Error('Failed to read converted file'));
                    }
                });

                ffmpeg.on('error', async (err) => {
                    await this.logError(err);
                    reject(new Error('FFmpeg process failed to start'));
                });
            });
        } catch (err) {
            await this.logError(err);
            await this.cleanFile(inputPath);
            await this.cleanFile(outputPath);
            throw err;
        }
    }

    // Convert sticker to image (WebP to PNG)
    async stickerToImage(stickerBuffer) {
        return this.convert(
            stickerBuffer,
            [
                '-vf', 'scale=512:512:flags=lanczos',
                '-frames:v', '1'
            ],
            'webp',
            'png'
        );
    }

    // Convert to MP3 (lowest quality)
    toAudio(buffer, ext) {
        return this.convert(
            buffer,
            [
                '-vn',
                '-ac', '1',
                '-ar', '22050',
                '-b:a', '64k',
                '-acodec', 'libmp3lame',
                '-f', 'mp3'
            ],
            ext,
            'mp3'
        );
    }

    // Convert to PTT (voice message - optimized for voice)
    toPTT(buffer, ext) {
        return this.convert(
            buffer,
            [
                '-vn',
                '-c:a', 'libopus',
                '-b:a', '24k',
                '-ac', '1',
                '-ar', '16000',
                '-vbr', 'on',
                '-compression_level', '10',
                '-application', 'voip',
                '-f', 'ogg'
            ],
            ext,
            'ogg'
        );
    }
}

const universalConverter = new UniversalConverter();

export default universalConverter;
