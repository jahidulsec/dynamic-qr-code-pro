-- Copies every QR link from the legacy `qr_app` database into the `impalaintech` organization.
--
-- Run once against the server that holds both databases (safe to re-run: existing rows are skipped):
--   mysql -h <host> -u <user> -p dynamic_qr_code_pro < scripts/migrate-qr-app.sql
--
-- Works before or after the 20261123010000_qr_code_drop_slug migration: if `qr_code.slug` still
-- exists it is set to the id.
--
-- Mapping:
--   qr_links.id            -> qr_code.id (kept, so printed codes resolve at /qr/<id>)
--   qr_links.name / link   -> name / destination (trimmed; some links had a leading space)
--   qr_links.visited_count -> scanCount (no per-scan history exists, so charts start empty)
--   qr_links.is_trashed    -> deletedAt = updated_at (lands in the trash bin)
--   qr_links.adminId       -> createdById = the organization owner (legacy admins aren't users here)
--   tags / qr_tag          -> qr_tag (by name) / _QrCodeToQrTag

SET @org_slug := 'impalaintech';

SET @org_id := (SELECT id FROM organization WHERE slug = @org_slug);
SET @owner_id := (
  SELECT userId FROM member
  WHERE organizationId = @org_id AND role = 'owner'
  ORDER BY createdAt
  LIMIT 1
);

-- stop before touching anything if the organization or its owner is missing
SELECT
  @org_id AS organization_id,
  @owner_id AS owner_user_id,
  IF(@org_id IS NULL OR @owner_id IS NULL, 'ABORT: organization or owner not found', 'ok') AS preflight;
SET @guard := IF(@org_id IS NULL OR @owner_id IS NULL, (SELECT 1 UNION SELECT 2), 0);

START TRANSACTION;

-- 1. tags (an existing tag with the same name in the org is reused)
INSERT INTO qr_tag (id, organizationId, name, createdAt)
SELECT
  CONCAT('legacy_', t.slug),
  @org_id,
  LEFT(TRIM(t.name), 32),
  COALESCE(t.created_at, NOW(3))
FROM qr_app.tags t
WHERE NOT EXISTS (
  SELECT 1 FROM qr_tag x WHERE x.organizationId = @org_id AND x.name = LEFT(TRIM(t.name), 32)
);

-- 2. QR codes (slug = id while the database still has the pre-drop_slug `slug` column)
SET @has_slug := (
  SELECT COUNT(*) FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'qr_code' AND COLUMN_NAME = 'slug'
);
SET @insert_qr := CONCAT(
  'INSERT INTO qr_code (id, ', IF(@has_slug > 0, 'slug, ', ''),
  'organizationId, createdById, name, type, destination, status, style, expiresAt, scanCount, deletedAt, createdAt, updatedAt) ',
  'SELECT l.id, ', IF(@has_slug > 0, 'l.id, ', ''),
  '@org_id, @owner_id, LEFT(TRIM(l.name), 255), ''WEBSITE'', TRIM(l.link), ''ACTIVE'', NULL, NULL, ',
  'COALESCE(l.visited_count, 0), IF(l.is_trashed = 1, l.updated_at, NULL), l.created_at, l.updated_at ',
  'FROM qr_app.qr_links l ',
  'WHERE NOT EXISTS (SELECT 1 FROM qr_code c WHERE c.id = l.id)'
);
PREPARE insert_qr FROM @insert_qr;
EXECUTE insert_qr;
DEALLOCATE PREPARE insert_qr;

-- 3. tag assignments (duplicates in the legacy table collapse to one)
INSERT INTO _QrCodeToQrTag (A, B)
SELECT DISTINCT qt.qr_id, nt.id
FROM qr_app.qr_tag qt
JOIN qr_app.tags t ON t.slug = qt.tag_slug
JOIN qr_tag nt ON nt.organizationId = @org_id AND nt.name = LEFT(TRIM(t.name), 32)
JOIN qr_code c ON c.id = qt.qr_id AND c.organizationId = @org_id
WHERE NOT EXISTS (SELECT 1 FROM _QrCodeToQrTag j WHERE j.A = qt.qr_id AND j.B = nt.id);

COMMIT;

-- summary
SELECT
  (SELECT COUNT(*) FROM qr_app.qr_links) AS legacy_links,
  (SELECT COUNT(*) FROM qr_code WHERE organizationId = @org_id) AS org_qr_codes,
  (SELECT COUNT(*) FROM qr_code WHERE organizationId = @org_id AND deletedAt IS NOT NULL) AS org_trashed,
  (SELECT COUNT(*) FROM qr_tag WHERE organizationId = @org_id) AS org_tags,
  (SELECT COUNT(*) FROM _QrCodeToQrTag j JOIN qr_code c ON c.id = j.A WHERE c.organizationId = @org_id) AS org_tag_links,
  (SELECT COUNT(*) FROM qr_app.qr_links l LEFT JOIN qr_code c ON c.id = l.id WHERE c.id IS NULL) AS legacy_links_missing;
