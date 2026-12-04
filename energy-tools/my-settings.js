/* MY SETTINGS - edit this file with any text editor (Notepad is fine). Every page reads it when it opens.
   Saved changes apply the next time you open or reload a page. Lines starting with // are comments. */
window.MY_SETTINGS = {
  // Unit system: "si" (metric) or "us" (US customary). Each page also has a Units switch.
  system: "si",

  // Currency symbol or code shown in cost units, for example "$", "€", "£" or "USD".
  currency: "$",

  // Your typical values per formula. Use the page name without .html, then the input names.
  // Easiest way: on a page, set your values and click "Copy settings line", then paste the line below.
  // Values are always in the SI units shown in the Variables table (m, m/s, °C, kW, kWh ...).
  defaults: {
    // "pv-daily-energy": { P: 8, H: 5.6, PR: 0.82 },
    // "wind-aep": { c: 7.8, k: 2.1, Prated: 3000 },
  },

  // Your turbine power curve as [wind speed m/s, power kW] pairs. Used on the wind AEP and capacity factor pages
  // (tick "Use my power curve" there). Remove the // at the start of the next lines to activate.
  // powerCurve: [[3, 20], [4, 150], [5, 310], [6, 560], [7, 900], [8, 1300], [9, 1660], [10, 1890], [11, 1980], [12, 2000], [25, 2000]],
};
