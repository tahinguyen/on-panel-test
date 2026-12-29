# On Panel: practice test for Senior Platform Engineer

Thank you for taking the time to do this. It should take **about 3 hours**.
Please don't spend much more than that: we are interested in how you think and
the decisions you make, not in a perfect result.

There is no interview after this test, so your written answers are how we
understand your work. Write them in your own words.

Everything here is fictional. There are no real customers, lenders or keys.

## The setting

On Panel runs a lending platform used by several lenders ("Tenants"). This
small project has two of them, **Harbourview Capital** and **Ironbark Credit**,
each with three staff and twelve deals. It is built the way our real platform
is: TypeScript, PostgreSQL and the Supabase pattern for sign-in (`auth.uid()`
and the `authenticated` role).

| User | Tenant | Can edit deals |
|---|---|---|
| sofia@harbourview.example | Harbourview Capital | Yes |
| raj@harbourview.example | Harbourview Capital | Yes |
| mei@harbourview.example | Harbourview Capital | No |
| tom@ironbark.example | Ironbark Credit | Yes |
| ana@ironbark.example | Ironbark Credit | Yes |
| ben@ironbark.example | Ironbark Credit | No |

## On Panel's rules

These apply to everything in this test, including code written by other people.

1. Every Tenant's data is kept apart **by the database itself** (row-level
   security), not only by the app.
2. Records are never deleted. Notes and money records are never changed:
   a correction is a new entry.
3. Money is stored as `numeric`, never as floating point.
4. Fee rates come from each lender's own settings, never typed into the code.
5. No secrets, keys or real customer data in the repository.
6. Every change of state writes an event in the same transaction.
7. Each lender's name and branding come from its settings, never typed into
   the code.

## Getting started

You need **Docker**, **Node.js 22** and **git**.

```
docker compose up -d --wait      # starts PostgreSQL with the schema and data
npm install
npm run deals -- sofia@harbourview.example
npm run forecast -- sofia@harbourview.example
npm run stale -- sofia@harbourview.example
npm run test:db                  # runs the database tests
bash scripts/reset-db.sh         # rebuilds the database from db/*.sql
```

The database is built from the files in `db/` in name order. After you change
a file in `db/`, run `bash scripts/reset-db.sh`.

**Please use git as you go:** run `git init` before you start and commit at
least once per task, with a short message. Include the `.git` folder when you
send your work back.

## Your tasks

### Task 1: Keep each lender's data apart (about 70 minutes)

Today any signed-in user can read, change and delete every lender's deals,
conditions and notes. Write the row-level security policies in
`db/03_policies.sql` so that the database itself enforces On Panel's rules,
including:

- a user sees only their own Tenant's deals, and those deals' conditions and
  notes;
- only a user who can edit deals can add or change deals and conditions;
- any user in the Tenant can add a note, but only in their own name, and
  nobody can change or delete a note;
- nobody can move a deal into another Tenant, or attach a condition or note
  to another Tenant's deal.

`deal_conditions` and `deal_notes` have no `tenant_id` column, so think about
how their policies know which Tenant a row belongs to.

Add tests to `tests/20_your_tests.sql` that prove at least the three refusals
listed in that file. `npm run test:db` must pass, including the example test.

### Task 2: Fix the forecast dashboard (about 25 minutes)

The credit team says the forecast dashboard (`npm run forecast -- <email>`)
shows more deals, and a higher total, than the deals list
(`npm run deals -- <email>`). Find the cause and fix it. In `ANSWERS.md`,
explain the cause and how you traced it, and give the figures asked for.

### Task 3: Fix the stale-deals report (about 15 minutes)

Credit managers say the stale-deals report (`npm run stale -- <email>`) never
shows deals that nobody has touched since they came in, even ones that are
weeks old. Find the cause and fix it. Give the figures asked for in
`ANSWERS.md`.

### Task 4: Review a pull request (about 40 minutes)

An AI build agent has opened a pull request: `review/pull-request-64.md`.
Review it against `review/review-checklist.md` and On Panel's rules above.
Write your review in `review/REVIEW.md`: list each problem you find and which
rule or checklist item it breaks, decide whether to **approve**, **request
changes** or **stop**, and write the message you would send to the author.
Don't change the code; we only want your review.

### Task 5: Judgement (about 30 minutes)

Answer the three questions in `ANSWERS.md`. There is no single right answer;
we want to see how you decide.

## Using AI tools

You may use AI tools. Please tell us in `ANSWERS.md` exactly where and how you
used them, and what you checked or changed yourself. Every decision and every
answer you send must be one you have checked and agree with.

## Sending it back

Zip the whole project folder, including `.git` but **without** `node_modules`,
and email it back. Please send it by **Thursday 31 December 2026, 9:00am
Vietnam time**.

If anything in the set-up doesn't work, tell us. Getting stuck on set-up is not
part of the test.
