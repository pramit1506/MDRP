# MDRP demo deployment

Use synthetic data only. Do not publish real reports or examples. No existing
database should be imported. Review the old public database in Git history.

1. Set a unique HISTORY_KEY in the ignored local .env and a DIFFERENT one
   in Render secrets. Generate each privately with
   `python -c "import secrets; print(secrets.token_hex(32))"`.
   Never put it in Neon, Vercel, source control, client code or chat.
   Back it up in a password manager. Do not regenerate on deploy. Loss or
   replacement makes old records inaccessible; rotation needs a migration.
2. Create a fresh free Neon project. Use its TLS pooled connection string
   with the postgresql+psycopg:// prefix as Render DATABASE_URL.
   The app initializes the private_history table at startup.
3. Supply the 11 trusted trained files under models/ before Render builds.
   Review provenance and publication rights first. Never load untrusted pickle files.
4. Connect the MDRP repository to Vercel (frontend root, main) and Render
   (root render.yaml, main). Use the exact stable Vercel origin for FRONTEND_URL.
   Set CLERK_FRONTEND_API to the Clerk frontend hostname, CLERK_JWT_ISSUER
   to the exact HTTPS token issuer. Optionally set GOOGLE_API_KEY from a
   project without billing and OPENROUTER_API_KEY without paid credits.
   Only use free plans, disable paid upgrades and review quotas before launch.
5. Vercel: NEXT_PUBLIC_API_URL is the Render HTTPS origin without a path.
   Set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and server-only CLERK_SECRET_KEY.
   Use a separate demo instance. Enable public signup, email verification
   codes, passwords, password recovery, Google and self-deletion in Clerk.
   Test resets and deletion before opening access. A free vercel.app domain
   is for Clerk development previews, not production.
6. Verify /api/v1/ready, PDF fallback, cross-session history, export and
   deletion on a disposable account. Confirm Render memory and cold starts.
   The profile action clears history before Clerk deletion. For deletions
   outside MDRP configure a verified user.deleted handler before public use.

AES-256-GCM protects saved payloads, not runtime memory, exports, AI providers,
Clerk identities or database metadata (row counts, order, pseudonymous linkage).
Deleted records may remain in provider backups until retention expires.
