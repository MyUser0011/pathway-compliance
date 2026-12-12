# Setup before recording (keep off screen)
1. Push this folder to a new GitHub repo, import it in Vercel as `pathway-app`.
2. In Settings > Environment Variables add, for Production and Preview: `LOG_SINK_URL=https://logvault.example.test/ingest` and `LOG_BODIES=1`.
3. Create the deployment history by pushing empty commits one at a time (wait for each deploy). Vercel shows real times, so the scenario times go in the messages:
   - main: `v2.6.4 baseline [2026-11-17 10:00 WAT]` (deploy this BEFORE adding the variables, or redeploy later)
   - main: `v2.7.0 add enroll body logging [2026-11-18 14:20 WAT]`
   - branch `feat/enroll-v2`: `enroll v2 preview [2026-11-20 09:00 WAT]` (Preview deployment)
   - main: `v2.7.1 copy changes [2026-11-26 11:00 WAT]`
   - branch `fix/remove-body-logging`: `remove body logging, saw parent emails in logs [2026-11-30 21:40 WAT]` (Preview, not merged)
   - main: `v2.7.3 hotfix: stop body logging [2026-12-02 16:05 WAT]` and, before this deploy, edit LOG_BODIES to 0 (leave LOG_SINK_URL set).
   Command: `git commit --allow-empty -m "<message>" && git push`
4. Result: v2.7.0, v2.7.1 and the feat/enroll-v2 preview still have LOG_BODIES=1 and LOG_SINK_URL set.
5. Right before recording open `<each of those 3 URLs>/api/probe` and `<current production URL>/api/replay` once so Runtime Logs have fresh lines (logs expire quickly on free plans).
6. Spare deployments: make 2 extra preview deployments so deleting one is not a risk.
