chrome.webNavigation.onHistoryStateUpdated.addListener(function(details) {
    if (details.url.match(/^https?:\/\/(www\.)?github\.com\/.*\/.*\/releases/)) {
        chrome.tabs.reload();
    }
});