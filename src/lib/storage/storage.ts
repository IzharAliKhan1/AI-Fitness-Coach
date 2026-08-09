import fs from 'fs';
import path from 'path';

export interface StorageProvider {
  uploadFile(base64Data: string, filename: string): Promise<string>;
}

class LocalStorageProvider implements StorageProvider {
  private uploadDir: string;

  constructor() {
    this.uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFile(base64Data: string, filename: string): Promise<string> {
    const cleanBase64 = base64Data.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    const safeFilename = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const filePath = path.join(this.uploadDir, safeFilename);

    await fs.promises.writeFile(filePath, buffer);
    return `/uploads/${safeFilename}`;
  }
}

export const storageProvider = new LocalStorageProvider();
