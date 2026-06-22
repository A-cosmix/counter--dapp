const blockedSites = ["youtube.com", "instagram.com"];

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url) return;

  if (blockedSites.some(site => tab.url.includes(site))) {
    chrome.tabs.update(tabId, {
      url: "https://www.google.com"
    });
  }
});