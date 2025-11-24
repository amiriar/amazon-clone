import { Injectable, OnModuleInit } from '@nestjs/common';
import * as MinIO from 'minio';

@Injectable()
export class FileStorageService implements OnModuleInit {
  private client: MinIO.Client;

  async onModuleInit() {
    this.client = new MinIO.Client({
      endPoint: process.env.MINIO_ENDPOINT?.split(':')[0] || 'localhost',
      port: parseInt(process.env.MINIO_ENDPOINT?.split(':')[1] || '9000', 10),
      useSSL: false,
      accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
      secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin123',
    });
  }

  async uploadFile(bucketName: string, objectName: string, buffer: Buffer): Promise<string> {
    const exists = await this.client.bucketExists(bucketName);
    if (!exists) {
      await this.client.makeBucket(bucketName, 'us-east-1');
    }
    await this.client.putObject(bucketName, objectName, buffer);
    return `${process.env.MINIO_ENDPOINT}/${bucketName}/${objectName}`;
  }
}

