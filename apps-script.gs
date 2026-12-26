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
  const api = "https://api.telegram.org/bot" + props.getProperty("BOT_TOKEN") + "/";
  const chat = props.getProperty("CHAT_ID");
  const send = (method, payload) => UrlFetchApp.fetch(api + method,
    { method: "post", muteHttpExceptions: true, payload: payload }).getResponseCode() === 200;

  const ok = send("sendMessage", { chat_id: chat, text: text });
  let filesOk = true;
  if (ok) (d.files || []).slice(0, 3).forEach(f => {
    const blob = Utilities.newBlob(Utilities.base64Decode(f.data), f.type, cut(f.name, 100));
    if (!send("sendDocument", { chat_id: chat, document: blob, caption: "К заявке от " + cut(d.name, 80) })) filesOk = false;
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, filesOk: filesOk }))
    .setMimeType(ContentService.MimeType.JSON);
}
