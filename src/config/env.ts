import 'dotenv/config'
import {z} from 'zod'

const envSchema = z.object({
    NODE_ENV:z
    .enum(["development", "production", "test"])
    .default("development"),


    PORT: z.coerce.number().int().positive().default(5000),

    DB_HOST: z.string().min(1),
    DB_PORT: z.coerce.number().int().positive(),
    DB_NAME: z.string().min(1),
    DB_USER: z.string().min(1),
    DB_PASSWORD: z.string().min(1),


    JWT_SECRET:z.string().min(23),
    JWT_EXPIRES_IN: z.string().default("15m"),

    
});

const parsedEnv = envSchema.safeParse(process.env)

if(!parsedEnv.success){
    console.error("Invalid environment configuration:");
    console.error(z.prettifyError(parsedEnv.error));

    process.exit(1);
}

export const env = parsedEnv.data;

