import fs from "node:fs";
import path from "node:path";
import { getWritableDataDir } from "@/lib/security/crypto";

export interface StoredApplicationRecord {
  tracking_id: string;
  program_id: string;
  category_id: string;
  sub_option_id: string;
  cnic_blind_index: string;
  cnic_last4_hash: string;
  masked_cnic: string;
  masked_phone: string;
  applicant_first_name: string;
  province: string;
  encrypted_payload: string;
  uploaded_files_json: string;
  status: string;
  created_at: string;
  updated_at: string;
  erased_at: string | null;
}

export interface StoredNgoRecord {
  reference_id: string;
  organization_name: string;
  registration_authority: string;
  registration_number: string;
  official_website: string;
  helpline: string;
  head_office_city: string;
  encrypted_contact: string;
  categories_json: string;
  summary: string;
  status: string;
  created_at: string;
}

interface AuditEntry {
  event_type: string;
  severity: "INFO" | "WARN" | "BLOCK";
  actor_hash: string;
  detail: string;
  created_at: string;
}

interface JsonStoreState {
  applications: StoredApplicationRecord[];
  ngo_registrations: StoredNgoRecord[];
  security_audit_logs: AuditEntry[];
}

interface SqliteLikeDb {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): unknown;
    get(...params: unknown[]): unknown;
  };
}

let sqliteDb: SqliteLikeDb | null = null;
let sqliteChecked = false;

function tryInitSqlite(): SqliteLikeDb | null {
  if (sqliteChecked) return sqliteDb;
  sqliteChecked = true;
  try {
    const getBuiltin = (process as unknown as {
      getBuiltinModule?: (id: string) => unknown;
    }).getBuiltinModule;
    const sqliteMod = getBuiltin?.("node:sqlite") as
      | { DatabaseSync?: new (p: string) => SqliteLikeDb }
      | undefined;
    if (!sqliteMod?.DatabaseSync) return null;

    const dbPath = path.join(getWritableDataDir(), "ehsaas.db");
    const db = new sqliteMod.DatabaseSync(dbPath);
    db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;

      CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tracking_id TEXT NOT NULL UNIQUE,
        program_id TEXT NOT NULL,
        category_id TEXT NOT NULL,
        sub_option_id TEXT NOT NULL,
        cnic_blind_index TEXT NOT NULL,
        cnic_last4_hash TEXT NOT NULL,
        masked_cnic TEXT NOT NULL,
        masked_phone TEXT NOT NULL,
        applicant_first_name TEXT NOT NULL,
        province TEXT NOT NULL,
        encrypted_payload TEXT NOT NULL,
        uploaded_files_json TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'RECEIVED_ENCRYPTED',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        erased_at TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_applications_tracking ON applications(tracking_id);
      CREATE INDEX IF NOT EXISTS idx_applications_cnic_idx ON applications(cnic_blind_index);

      CREATE TABLE IF NOT EXISTS ngo_registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_id TEXT NOT NULL UNIQUE,
        organization_name TEXT NOT NULL,
        registration_authority TEXT NOT NULL,
        registration_number TEXT NOT NULL,
        official_website TEXT NOT NULL,
        helpline TEXT NOT NULL,
        head_office_city TEXT NOT NULL,
        encrypted_contact TEXT NOT NULL,
        categories_json TEXT NOT NULL,
        summary TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING_PCP_VERIFICATION',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS security_audit_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_type TEXT NOT NULL,
        severity TEXT NOT NULL,
        actor_hash TEXT NOT NULL,
        detail TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    sqliteDb = db;
    return db;
  } catch {
    return null;
  }
}

function getJsonStorePath(): string {
  return path.join(getWritableDataDir(), "ehsaas-store.json");
}

function readJsonStore(): JsonStoreState {
  const p = getJsonStorePath();
  if (!fs.existsSync(p)) {
    return { applications: [], ngo_registrations: [], security_audit_logs: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(p, "utf8")) as JsonStoreState;
  } catch {
    return { applications: [], ngo_registrations: [], security_audit_logs: [] };
  }
}

function writeJsonStore(state: JsonStoreState): void {
  const p = getJsonStorePath();
  fs.writeFileSync(p, JSON.stringify(state), "utf8");
}

export function insertApplication(record: StoredApplicationRecord): void {
  const db = tryInitSqlite();
  if (db) {
    const stmt = db.prepare(`
      INSERT INTO applications (
        tracking_id, program_id, category_id, sub_option_id,
        cnic_blind_index, cnic_last4_hash, masked_cnic, masked_phone,
        applicant_first_name, province, encrypted_payload, uploaded_files_json,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      record.tracking_id,
      record.program_id,
      record.category_id,
      record.sub_option_id,
      record.cnic_blind_index,
      record.cnic_last4_hash,
      record.masked_cnic,
      record.masked_phone,
      record.applicant_first_name,
      record.province,
      record.encrypted_payload,
      record.uploaded_files_json,
      record.status,
      record.created_at,
      record.updated_at
    );
    return;
  }

  const state = readJsonStore();
  state.applications.push(record);
  writeJsonStore(state);
}

export function findApplicationByTrackingId(
  trackingId: string
): StoredApplicationRecord | undefined {
  const db = tryInitSqlite();
  if (db) {
    const stmt = db.prepare(`
      SELECT tracking_id, program_id, category_id, sub_option_id,
             cnic_blind_index, cnic_last4_hash, masked_cnic, masked_phone,
             applicant_first_name, province, encrypted_payload, uploaded_files_json,
             status, created_at, updated_at, erased_at
      FROM applications
      WHERE tracking_id = ?
    `);
    return stmt.get(trackingId) as StoredApplicationRecord | undefined;
  }

  const state = readJsonStore();
  return state.applications.find((a) => a.tracking_id === trackingId);
}

export function markApplicationErased(trackingId: string, nowIso: string): void {
  const db = tryInitSqlite();
  if (db) {
    const stmt = db.prepare(`
      UPDATE applications
      SET encrypted_payload = 'ERASED_BY_CITIZEN',
          uploaded_files_json = '[]',
          masked_cnic = 'ERASED',
          masked_phone = 'ERASED',
          applicant_first_name = 'ERASED',
          status = 'ERASED',
          erased_at = ?,
          updated_at = ?
      WHERE tracking_id = ?
    `);
    stmt.run(nowIso, nowIso, trackingId);
    return;
  }

  const state = readJsonStore();
  const idx = state.applications.findIndex((a) => a.tracking_id === trackingId);
  if (idx !== -1) {
    state.applications[idx] = {
      ...state.applications[idx],
      encrypted_payload: "ERASED_BY_CITIZEN",
      uploaded_files_json: "[]",
      masked_cnic: "ERASED",
      masked_phone: "ERASED",
      applicant_first_name: "ERASED",
      status: "ERASED",
      erased_at: nowIso,
      updated_at: nowIso,
    };
    writeJsonStore(state);
  }
}

export function insertNgoRegistration(record: StoredNgoRecord): void {
  const db = tryInitSqlite();
  if (db) {
    const stmt = db.prepare(`
      INSERT INTO ngo_registrations (
        reference_id, organization_name, registration_authority, registration_number,
        official_website, helpline, head_office_city, encrypted_contact,
        categories_json, summary, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      record.reference_id,
      record.organization_name,
      record.registration_authority,
      record.registration_number,
      record.official_website,
      record.helpline,
      record.head_office_city,
      record.encrypted_contact,
      record.categories_json,
      record.summary,
      record.status,
      record.created_at
    );
    return;
  }

  const state = readJsonStore();
  state.ngo_registrations.push(record);
  writeJsonStore(state);
}

export function writeAuditLog(
  eventType: string,
  severity: "INFO" | "WARN" | "BLOCK",
  actorHash: string,
  detail: string
): void {
  const now = new Date().toISOString();
  try {
    const db = tryInitSqlite();
    if (db) {
      const stmt = db.prepare(`
        INSERT INTO security_audit_logs (event_type, severity, actor_hash, detail, created_at)
        VALUES (?, ?, ?, ?, ?)
      `);
      stmt.run(eventType, severity, actorHash.slice(0, 24), detail.slice(0, 300), now);
      return;
    }

    const state = readJsonStore();
    state.security_audit_logs.push({
      event_type: eventType,
      severity,
      actor_hash: actorHash.slice(0, 24),
      detail: detail.slice(0, 300),
      created_at: now,
    });
    if (state.security_audit_logs.length > 500) {
      state.security_audit_logs = state.security_audit_logs.slice(-500);
    }
    writeJsonStore(state);
  } catch {
    // Audit logging should never crash user flow
  }
}
