# Reviewer's checklist (abridged)

Answer each question for the pull request. One wrong answer means it is not merged.

1. Is it small enough to review properly in one sitting, and does it change only what the ticket needs?
2. Does every new table have `tenant_id`, `id` and access rules (row-level security) that stop other Tenants reading **and writing** it?
3. Does the code run as the signed-in user, so the access rules apply?
4. Do the tests sign in as users and prove the refusals (another Tenant is refused; a user without permission is refused), and do they pass?
5. Does every change of state write its event in the same transaction?
6. Does anything update or delete a record that should only ever be added to? (Must be No)
7. Is money stored as `numeric`? (Must be Yes)
8. Do rates, names and branding come from each lender's settings, not typed into the code? (Must be Yes)
9. Is there any secret, key or real customer data? (Must be No)
10. Did all the pipeline checks pass, without being switched off?

Decide: **approve**, **request changes**, or **stop**. Explain why.
