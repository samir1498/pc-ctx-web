import type { APIRoute } from 'astro'
import { serveStoreFile } from '../../../../../server/storeFile'

// Pictures are bytes, not KV material; see serveStoreFile.
export const GET: APIRoute = (ctx) => serveStoreFile(ctx, 'media/')
