Turab Al-Dhahab Automation — Update v1.7.1

Changes:
- Restored the Order History Status / Details area with target progress, best favorable price, worst adverse price, SL trigger, actual exit, slippage, initial/final SL, strategy and exit reason.
- New closed trades now record best/worst price, SL trigger, actual exit and slippage.
- CSV export includes the same detailed fields.
- Refined voice checkbox and risk/strategy radio controls to rounded dark-green controls.
- Kept active-position Edit SL/TG and Save Changes dialog, with improved mobile layout.
- Preserved the existing localStorage keys and existing order history; no migration clears stored records.
- Live Trading remains locked. Other menu items remain Coming Soon.

Important:
Historical fields that were never saved by an earlier build cannot be reconstructed retroactively. Existing stored values are displayed where available; new trades capture the full details.
