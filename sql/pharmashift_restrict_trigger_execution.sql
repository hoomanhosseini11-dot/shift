BEGIN;

-- These functions are used as database triggers or are legacy trigger helpers.
-- Their execution privilege is not needed by either browser API role.
REVOKE EXECUTE ON FUNCTION
  public._sub_entries_after_ins(),
  public._sub_entries_guard(),
  public._substitutes_guard(),
  public.notify_push(),
  public.trg_pay_notif(),
  public.trg_shift_notif()
FROM PUBLIC, anon, authenticated;

-- Internal schema already denies browser USAGE. Remove redundant direct privileges too.
REVOKE EXECUTE ON FUNCTION pharmashift_admin.reject_operator_profile() FROM PUBLIC, anon, authenticated;

COMMIT;
