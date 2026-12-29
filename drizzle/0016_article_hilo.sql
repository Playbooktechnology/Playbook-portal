-- IF NOT EXISTS, same pattern as 0010-0015: safe to apply ahead of the
-- deploy. One nullable column on articles for El Radar (docs/radar.md):
-- the id of the hilo (docs/radar-hilos-propuesta.md, data/hilos.json) the
-- note belongs to, or null. Nothing is renamed or dropped; existing rows
-- stay NULL and keep rendering exactly as before.
ALTER TABLE "articles" ADD COLUMN IF NOT EXISTS "hilo" text;
