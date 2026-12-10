import 'server-only';
import { MongoClient } from 'mongodb';
let clientPromise;
export async function db() { const uri = process.env.MONGODB_URI; if (!uri)
    throw new Error('MONGODB_URI not configured'); if (!clientPromise) {
    clientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch(e => { clientPromise = undefined; throw e; });
} return (await clientPromise).db(process.env.MONGODB_DB || 'dhamu_interiors'); }
