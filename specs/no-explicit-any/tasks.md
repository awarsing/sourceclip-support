# Tasks: no explicit any

1. [x] `specs/no-explicit-any/spec.md` and this checklist.
2. [x] `app/components/comment/-comment-logic.ts`, `MergedPostCard.vue`,
   `MergedSubPostCard.vue`: comment pages hold `CommentItem`.
3. [x] `app/composables/useWidgetProtocol.ts`: host payloads are `unknown`,
   read with `payloadField`.
4. [x] `app/stores/postDetail.ts`: typed post update response.
5. [x] `server/api/admin/changelogs/index.get.ts`, `server/api/roadmap.get.ts`:
   Drizzle `SQL` conditions.
6. [x] `server/db/hyperdrive.ts`, `server/db/index.ts`, `server/lib/agent/runtime.ts`:
   one typed Hyperdrive binding lookup.
7. [x] `server/lib/agent/runtime.ts`, `chat.ts`, `conversations.ts`,
   `history.ts`: `ConversationItemRow`, `AgentRunRow` and `ConversationRow`.
8. [x] `server/lib/inbox/tick.ts`: claimed `scheduled_task` row type.
9. [x] `server/plugins/access-log.ts`, `server/utils/blob.ts`,
   `server/utils/inbox-reply.ts`, `server/utils/list-cursor.ts`: narrowing
   from `unknown`.
10. [x] Platform guardrail check and `pnpm run quality`.
11. [x] No Worker release; production runs the `sourceclip` branch.
