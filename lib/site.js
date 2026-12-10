import 'server-only';
import { cache } from 'react';
import { db } from './db';
import { defaults, contentSchema } from './content';
export const getContent = cache(async () => { if (!process.env.MONGODB_URI)
    return defaults; try {
    const doc = await (await db()).collection('site').findOne({ key: 'main' });
    if (!doc)
        return defaults;
    const saved=doc.content || {};
        // Migrate only unedited v2 defaults; retain owner customizations.
        const oldDefaults=saved.packages?.length===3 && saved.packages.every((p,i)=>p.name===['Essential','Signature','Bespoke'][i] && p.price==='Custom quote');
        const merged={...defaults,...saved, ...(oldDefaults ? {packages:defaults.packages,packageTitle:defaults.packageTitle,packageCopy:defaults.packageCopy,packageDisclaimer:defaults.packageDisclaimer}:{}), ...(saved.heroMediaLabel==='Illustrative interior preview'&&saved.heroVideo==='/media/hero.mp4'?{heroPoster:defaults.heroPoster,heroMediaLabel:defaults.heroMediaLabel}: {})};
        const parsed = contentSchema.safeParse(merged);
    return parsed.success ? parsed.data : defaults;
}
catch (e) {
    console.error('Content unavailable', e);
    return defaults;
} });
