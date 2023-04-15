try {
chrome.tabs.onUpdated.addListener(
  function(tabId, changeInfo, tab) {
    if (changeInfo.url) {
      try {
        chrome.tabs.sendMessage( tabId, {
          message: 'gd-url-change',
          url: changeInfo.url
        })
      } catch (e) {
        console.log(e);
      }
    }
  }
);
} catch (error) {
  console.log(error);
}