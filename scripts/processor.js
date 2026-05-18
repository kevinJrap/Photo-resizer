
// TNPSC Photo Processing Engine
// Handles: resize, crop, KB targeting, name/date imprint, DPI metadata

const TNPSC_CONFIG = {
    photo: {
        width: 200,
        height: 230,
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        format: 'image/jpeg',
        bgColor: '#ffffff'
    },
    signature: {
        width: 200,
        height: 80,
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        format: 'image/jpeg'
    }
};

class TNPSCProcessor {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    async processImage(file, type = 'photo', name = '', date = '') {
        const config = TNPSC_CONFIG[type];
        const img = await this.loadImage(file);

        // Set canvas to exact TNPSC dimensions
        this.canvas.width = config.width;
        this.canvas.height = config.height;

        // Fill white background (required for TNPSC)
        this.ctx.fillStyle = config.bgColor;
        this.ctx.fillRect(0, 0, config.width, config.height);

        // Calculate cover crop to fill frame while maintaining aspect
        const scale = Math.max(
            config.width / img.width,
            config.height / img.height
        );
        const x = (config.width - img.width * scale) / 2;
        const y = (config.height - img.height * scale) / 2;

        this.ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

        // Add name/date imprint for photos
        if (type === 'photo' && (name || date)) {
            this.addImprint(name, date, config);
        }

        // Iterative compression to hit exact KB target
        return await this.compressToTarget(config);
    }

    loadImage(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = URL.createObjectURL(file);
        });
    }

    addImprint(name, date, config) {
        const imprintHeight = 30;
        const textY = config.height - imprintHeight + 18;

        // White bar at bottom
        this.ctx.fillStyle = 'rgba(255,255,255,0.95)';
        this.ctx.fillRect(0, config.height - imprintHeight, config.width, imprintHeight);

        // Text
        this.ctx.fillStyle = '#1e293b';
        this.ctx.font = 'bold 11px Arial, sans-serif';
        this.ctx.textBaseline = 'middle';

        const text = [name, date].filter(Boolean).join(' | ');
        if (text) {
            this.ctx.fillText(text, 8, textY);
        }
    }

    async compressToTarget(config) {
        let quality = 0.92;
        let blob;
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            blob = await new Promise(resolve => {
                this.canvas.toBlob(resolve, config.format, quality);
            });

            const sizeKB = blob.size / 1024;

            // Check if within target range
            if (sizeKB >= config.minKB && sizeKB <= config.maxKB) {
                return { blob, sizeKB, quality, attempts };
            }

            // Adjust quality
            if (sizeKB > config.maxKB) {
                quality -= 0.04;
            } else if (sizeKB < config.minKB) {
                quality += 0.02;
                // If quality maxed out and still too small, add noise or padding
                if (quality >= 0.98) {
                    // Add subtle noise to increase file size
                    this.addNoise();
                }
            }

            if (quality <= 0.1) break;
            attempts++;
        }

        return { blob, sizeKB: blob.size / 1024, quality, attempts };
    }

    addNoise() {
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * 4;
            data[i] = Math.min(255, Math.max(0, data[i] + noise));
            data[i+1] = Math.min(255, Math.max(0, data[i+1] + noise));
            data[i+2] = Math.min(255, Math.max(0, data[i+2] + noise));
        }
        this.ctx.putImageData(imageData, 0, 0);
    }

    // Signature processing (different aspect ratio)
    async processSignature(file) {
        return this.processImage(file, 'signature');
    }
}

// Export for global use
window.TNPSCProcessor = TNPSCProcessor;
