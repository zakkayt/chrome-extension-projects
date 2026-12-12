async function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ highlightColor: "#ffff00" }, resolve);
  });
}
