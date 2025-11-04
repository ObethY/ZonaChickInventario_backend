import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { createClient, Client } from '@libsql/client';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private client: Client;

  onModuleInit() {
    this.client = createClient({
      url: process.env.DATABASE_URL!,
      authToken: process.env.DATABASE_AUTH_TOKEN,
    });
    console.log('Conexión Correcta');
  }

  async query(sql: string, params: any[] = []) {
    return this.client.execute({ sql, args: params });
  }

  onModuleDestroy() {
    this.client.close();
  }
}
