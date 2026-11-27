import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { admin } from 'better-auth/plugins';
import { dash } from '@better-auth/infra';
import { PrismaService } from 'src/prisma/prisma.service.js';

const isProd = process.env.NODE_ENV === 'production';

const prisma = new PrismaService();

export const auth = betterAuth({
  trustedOrigins: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'http://localhost:5000',
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {
    provider: 'mysql',
  }),

  plugins: [admin(), dash()],

  // Social providers (optional)
  // socialProviders: {
  //   google: {
  //     clientId: process.env.GOOGLE_CLIENT_ID!,
  //     clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  //   },
  //   // Add more as needed
  // },

  // Session configuration
  // session: {
  //   expiresIn: 7 * 24 * 60 * 60, // 7 days
  //   updateAge: 24 * 60 * 60, // Update session age every 24 hours
  //   cookieCache: {
  //     enabled: true,
  //     maxAge: 5 * 60, // Cache for 5 minutes
  //   },
  // },

  // user: {
  //   additionalFields: {
  //     zernioProfileId: {
  //       type: 'string',
  //       required: false,
  //       defaultValue: null,
  //     },
  //   },
  // },

  // Advanced options
  advanced: {
    ipAddress: {
      ipAddressHeaders: ['x-forwarded-for', 'x-real-ip'],
      trustedProxies: ['127.0.0.1', '::1'],
    },
    defaultCookieAttributes: {
      sameSite: isProd ? 'none' : 'lax',
      secure: isProd,
      httpOnly: true,
      path: '/',
    },
    //   // generateId: () => {
    //   //   return `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    //   // },
    // },

    // Rate limiting
    // rateLimit: {
    //   enabled: true,
    //   window: 60, // seconds
    //   max: 100, // requests per window
    // },

    // Account linking
    // accountLinking: {
    //   enabled: true,
    //   trustedProviders: ['google'],
    // },
  },
});
