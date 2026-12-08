chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "highlight") {
    document.body.style.backgroundColor = "yellow";
  }
});
