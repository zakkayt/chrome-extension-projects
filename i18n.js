function t(key) {
  return chrome.i18n.getMessage(key) || key;
}
document.getElementById("title").textContent = t("appTitle");
