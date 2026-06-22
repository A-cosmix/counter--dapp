const blockedSites = ["youtube.com", "instagram.com", "facebook.com"];

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (!tab.url) return;

  const { focusMode } = await chrome.storage.local.get("focusMode");
  if (!focusMode) return;

  if (blockedSites.some(site => tab.url.includes(site))) {
    chrome.tabs.update(tabId, {
      url: "https://www.google.com/search?q=Focus+Mode+Active"
    });
  }
});