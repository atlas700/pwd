<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project Goal

Build a web app that converts PDF files into editable Word documents (`.docx`) using a step-by-step development process.

## Rules for the Agent

- Work on **one feature at a time**.
- Do **not** move to the next task until the current one is finished and verified.
- Mark a checkbox as `[x]` only when the feature is fully working.
- Do not create unrelated code or future features early.
- Keep changes small, safe, and easy to review.
- If a feature depends on another unfinished feature, stop and finish the dependency first.

---

## App Scope

### Core Features

- [x] Project setup
- [x] Database schema
- [ ] PDF upload
- [ ] File validation
- [ ] Conversion queue
- [ ] PDF to DOCX conversion
- [ ] Conversion status tracking
- [ ] DOCX download
- [ ] User authentication
- [ ] User dashboard
- [ ] Cleanup of expired files
- [ ] Error handling
- [ ] Rate limiting
- [ ] Production hardening
