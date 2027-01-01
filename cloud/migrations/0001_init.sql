-- V-CSDN 账号、知识库与工作流。D1（SQLite）。
CREATE TABLE users (
  id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE, display TEXT NOT NULL,
  salt TEXT NOT NULL, hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', status TEXT NOT NULL DEFAULT 'active', created INTEGER NOT NULL
);
CREATE TABLE sessions (hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, created INTEGER NOT NULL, expires INTEGER NOT NULL, agent TEXT);
CREATE INDEX sessions_user ON sessions(user_id);
CREATE TABLE resets (user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE tokens (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, name TEXT NOT NULL, hash TEXT NOT NULL UNIQUE, prefix TEXT NOT NULL,
  spaces TEXT NOT NULL, draft INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL, expires INTEGER NOT NULL, used INTEGER, calls INTEGER NOT NULL DEFAULT 0, revoked INTEGER
);
CREATE INDEX tokens_user ON tokens(user_id);
CREATE TABLE orgs (id TEXT PRIMARY KEY, name TEXT NOT NULL, created_by TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE members (org_id TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, role TEXT NOT NULL, joined INTEGER NOT NULL, PRIMARY KEY (org_id, user_id));
CREATE INDEX members_user ON members(user_id);
CREATE TABLE invites (hash TEXT PRIMARY KEY, org_id TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE, role TEXT NOT NULL, left_uses INTEGER NOT NULL, expires INTEGER NOT NULL, created_by TEXT NOT NULL, created INTEGER NOT NULL);
-- kind: private / public / org。limited=1 时只有名单内的成员能看到。
CREATE TABLE spaces (id TEXT PRIMARY KEY, kind TEXT NOT NULL, org_id TEXT REFERENCES orgs(id) ON DELETE CASCADE, owner_id TEXT REFERENCES users(id) ON DELETE CASCADE, name TEXT NOT NULL, brief TEXT NOT NULL DEFAULT '', limited INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE INDEX spaces_org ON spaces(org_id);
CREATE INDEX spaces_owner ON spaces(owner_id);
CREATE TABLE space_members (space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, role TEXT NOT NULL, PRIMARY KEY (space_id, user_id));
-- version 是已生效版本（0 表示还没有），pending 是等待审核的版本
CREATE TABLE docs (
  id TEXT PRIMARY KEY, space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE, title TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 0, pending INTEGER NOT NULL DEFAULT 0, last INTEGER NOT NULL DEFAULT 0,
  author_id TEXT, source TEXT NOT NULL DEFAULT '{}', tags TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL, updated INTEGER NOT NULL, deleted INTEGER
);
CREATE INDEX docs_space ON docs(space_id, deleted, updated);
CREATE TABLE versions (doc_id TEXT NOT NULL REFERENCES docs(id) ON DELETE CASCADE, version INTEGER NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL, author_id TEXT, via TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', state TEXT NOT NULL, reviewer_id TEXT, created INTEGER NOT NULL, PRIMARY KEY (doc_id, version));
CREATE TABLE chunks (id INTEGER PRIMARY KEY, doc_id TEXT NOT NULL REFERENCES docs(id) ON DELETE CASCADE, space_id TEXT NOT NULL, version INTEGER NOT NULL, seq INTEGER NOT NULL, heading TEXT NOT NULL, line_from INTEGER NOT NULL, line_to INTEGER NOT NULL, text TEXT NOT NULL);
CREATE INDEX chunks_doc ON chunks(doc_id);
CREATE VIRTUAL TABLE fts USING fts5(grams, tokenize = 'unicode61');
CREATE TABLE flows (id TEXT PRIMARY KEY, org_id TEXT NOT NULL REFERENCES orgs(id) ON DELETE CASCADE, name TEXT NOT NULL, brief TEXT NOT NULL DEFAULT '', def TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1, created_by TEXT NOT NULL, created INTEGER NOT NULL, updated INTEGER NOT NULL, deleted INTEGER);
CREATE INDEX flows_org ON flows(org_id);
CREATE TABLE runs (id TEXT PRIMARY KEY, flow_id TEXT NOT NULL REFERENCES flows(id) ON DELETE CASCADE, org_id TEXT NOT NULL, name TEXT NOT NULL, def TEXT NOT NULL, flow_version INTEGER NOT NULL, ctx TEXT NOT NULL, step INTEGER NOT NULL, status TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, started_by TEXT NOT NULL, created INTEGER NOT NULL, updated INTEGER NOT NULL);
CREATE INDEX runs_org ON runs(org_id, updated);
CREATE TABLE run_log (id INTEGER PRIMARY KEY, run_id TEXT NOT NULL REFERENCES runs(id) ON DELETE CASCADE, step INTEGER NOT NULL, type TEXT NOT NULL, status TEXT NOT NULL, actor TEXT, note TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '{}', ms INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE INDEX run_log_run ON run_log(run_id);
CREATE TABLE audit (id INTEGER PRIMARY KEY, org_id TEXT, space_id TEXT, actor_id TEXT, via TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL);
CREATE INDEX audit_org ON audit(org_id, id);
CREATE INDEX audit_actor ON audit(actor_id, id);
CREATE TABLE limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL);
INSERT INTO spaces (id, kind, name, brief, created) VALUES ('public', 'public', '公共知识库', '任何人可读。登录后可以投稿，站点管理员审核后公开。', 0);
