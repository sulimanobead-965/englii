/* Daily lessons for englii.
   The daily scheduled task APPENDS new lessons to the end of EXTRA.lessons (never reorders or deletes:
   lesson links use their position). See AUTOMATION.md for the format. Run `node scripts/validate.js` before pushing. */
const EXTRA = {
  words: {},
  forms: {},
  lessons: []
};
