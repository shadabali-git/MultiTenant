import { Injectable, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit {
    private redis: Redis;

    onModuleInit() {
        const redisUrl = process.env.REDIS_URL;

        this.redis = redisUrl
            ? new Redis(redisUrl, {
                tls: redisUrl.startsWith('rediss://') ? {} : undefined,
                maxRetriesPerRequest: null, // helpful if using BullMQ
            })
            : new Redis({
                host: process.env.REDIS_HOST || '127.0.0.1',
                port: Number(process.env.REDIS_PORT) || 6379,
            });
        this.redis.on('connect', () => {
            console.log('Redis connected');
        });

        this.redis.on('error', (err) => {
            console.error('Redis error', err);
        });
    }
    getClient(): Redis {
        return this.redis;
    }
    async set(key: string, value: string, ttl?: number) {
        if (ttl) {
            await this.redis.set(key, value, 'EX', ttl);
        } else {
            await this.redis.set(key, value);
        }
    }
    async get(key: string) {
        return this.redis.get(key);
    }

    async del(key: string) {
        return this.redis.del(key);
    }
}
