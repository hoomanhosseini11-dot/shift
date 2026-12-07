# PharmaShift — Docker load test (local only)

**Never use the production or cloud staging URL or production credentials.** Restore a synthetic local Supabase instance first, apply the same migrations as the release, and provision independent synthetic pharmacist accounts and personal pharmacies. The script enforces a local HTTP destination and requires explicit write mode approval.

PowerShell (from repository root):
```powershell
$env:PS_LOCAL_URL = "http://host.docker.internal:54321"
$env:PS_ANON_KEY = "<local anon key>"
$env:PS_TEST_USERS_JSON = Get-Content .\local-test-users.json -Raw
docker run --rm -e PS_LOCAL_URL -e PS_ANON_KEY -e PS_TEST_USERS_JSON -v "${PWD}/tests/load:/scripts:ro" grafana/k6 run /scripts/local-k6.js
```

Fixture JSON array: [{"email":"synthetic@example.test","password":"local-only","pharmacyId":"local-personal-pharmacy-uuid"}]. Keep the real fixture file outside Git. Start with several distinct accounts; the read test ramps 5 / 20 / 50 VUs and checks profile, membership and calendar endpoints. Login runs once in setup. Proposed baseline: p95 < 1000 ms, request failures < 1%, check pass > 99%. Adjust thresholds after measuring on the actual laptop.

For concurrent create/idempotency: use a clean local snapshot with 10 distinct synthetic accounts, each with a different personal pharmacy, no conflicting shifts; set PS_MODE=write and PS_ALLOW_TEST_WRITES=YES then add both env flags to docker run. The test submits two identical create requests concurrently per user, expects both to succeed and return the same series ID. Restore the disposable local snapshot between write runs. Inspect SQL to confirm 30 future occurrences per series and no financial rows. No destructive cleanup in the script.

Report actual VUs, p50/p95/p99, error rate, throughput, DB CPU/memory, and any conflicts. Local load test does not prove production capacity or real-device render performance.
