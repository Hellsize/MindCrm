// Этот код вставляется в script.google.com, НЕ в GitHub.
// Настройки проекта → Свойства скрипта: BOT_TOKEN и CHAT_ID
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const d = JSON.parse(e.postData.contents);
  const cut = (v, n) => String(v || "").slice(0, n);
  const text = "Новая заявка\n\n" + cut(d.items, 300) +
    "\n\nИмя: " + cut(d.name, 80) +
    "\nКонтакт: " + cut(d.contact, 120) +
    "\nПожелания: " + (cut(d.comment, 1000) || "нет");
  const res = UrlFetchApp.fetch(
    "https://api.telegram.org/bot" + props.getProperty("BOT_TOKEN") + "/sendMessage",
    { method: "post", muteHttpExceptions: true,
      payload: { chat_id: props.getProperty("CHAT_ID"), text: text } });
  return ContentService.createTextOutput(JSON.stringify({ ok: res.getResponseCode() === 200 }))
    .setMimeType(ContentService.MimeType.JSON);
}
