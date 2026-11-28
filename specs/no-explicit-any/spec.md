# No explicit any

The platform guardrail rule `ts-no-any-core` applies Biome's `noExplicitAny` to
TypeScript under `app/`, `server/`, `shared/` and `packages/`. This repo had 24
findings. The platform gate runs the guardrails on every repo's fast and full
gates, so they are fixed before that gate change lands.

## User Story & Acceptance Criteria

### User Story

As a maintainer, I run the platform guardrail check on this repo and it passes,
with every former `any` replaced by a type that states what the value is.

### Acceptance Criteria

- [ ] `scripts/check-guardrails.mjs` from the platform repo ends with
  `Guardrail check passed`.
- [ ] No `any`, `@ts-ignore`, `biome-ignore` or cast through `unknown` is added.
- [ ] Runtime behavior is unchanged; `pnpm run quality` passes.

## Data Models

No schema change. `server/lib/agent/runtime.ts` declares the row shapes the
agent code already reads from pg:

- `ConversationItemRow`: a `conversation_item` row.
- `AgentRunRow`: an `agent_run` row.

`lockConversation` returns the existing `ConversationRow`.
`server/lib/inbox/tick.ts` declares a claimed `scheduled_task` row: a reply
email (`ReplyEmailTask` with kind `inbox_email`) or a due or deadline task,
whose `item_id` is null.

## Type choices

| Site | Type |
|------|------|
| Comment pages (`-comment-logic.ts`, merged post cards) | `CommentItem[]`, `CursorPaginatedList<CommentItem>` |
| Widget host messages (`useWidgetProtocol.ts`) | `unknown`, read through `payloadField` and narrowed per field |
| Post update response (`stores/postDetail.ts`) | `Pick<PostDetail, 'title' \| 'content' \| 'status' \| 'boardId' \| 'updatedAt'>` |
| Drizzle conditions (admin changelogs, roadmap) | `SQL[]`, `(SQL \| undefined)[]` |
| Hyperdrive binding (`server/db/index.ts`) | `hyperdriveConnectionString()` in `server/db/hyperdrive.ts`, shared with `agent/runtime.ts` |
| Agent and inbox rows | The row types above |
| Error status (`plugins/access-log.ts`) | `'statusCode' in error` narrowing |
| Blob proxy (`utils/blob.ts`) | `Reflect.get` into `unknown` |
| Reply email state (`utils/inbox-reply.ts`) | `Record<string, unknown>` rows, string fields narrowed with `typeof` |
| List cursor sort value (`utils/list-cursor.ts`) | `unknown`; it is only bound as a SQL parameter |

A replayed agent run now throws an explicit error if its trigger item is
missing. The `agent_run.trigger_item_id` foreign key rules that out; before,
the same state failed later with a `TypeError`.

## Release scope

The support Worker in production is built from the `sourceclip` branch (draft
PR #3). `main` is not deployed, and `registry/release-policy.yml` has no entry
for this repo, so this change is not released to the Worker.

## Task Checklist

See [tasks.md](./tasks.md).
