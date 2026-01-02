// GenTabs Extension - Background Service Worker

// Listen for messages from website (via externally_connectable)
chrome.runtime.onMessageExternal.addListener(
  (request, sender, sendResponse) => {
    console.log('[GenTabs Extension] Received message:', request);

    if (request.action === 'getTabs') {
      // Get all tabs
      chrome.tabs.query({}, (tabs) => {
        const formattedTabs = tabs
          .filter(tab => tab.url && !tab.url.startsWith('chrome://'))
          .map(tab => ({
            id: tab.id.toString(),
            title: tab.title,
            url: tab.url,
            contentSnippet: `Tab: ${tab.title}`,
            favicon: tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${new URL(tab.url).hostname}`,
            category: 'Uncategorized'
          }));

        console.log(`[GenTabs Extension] Returning ${formattedTabs.length} tabs`);
        sendResponse({ tabs: formattedTabs });
      });

      // Return true for async response
      return true;
    }

    if (request.action === 'getCurrentTab') {
      // Get current active tab
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          const tab = tabs[0];
          const formattedTab = {
            id: tab.id.toString(),
            title: tab.title,
            url: tab.url,
            contentSnippet: `Tab: ${tab.title}`,
            favicon: tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${new URL(tab.url).hostname}`,
            category: 'Uncategorized'
          };
          sendResponse({ tab: formattedTab });
        }
      });
      return true;
    }

    if (request.action === 'ping') {
      // Heartbeat check, verify extension is installed
      sendResponse({ status: 'ok', version: chrome.runtime.getManifest().version });
      return true;
    }

    if (request.action === 'jumpToTab') {
      // Jump to tab by ID
      const tabId = request.tabId;
      if (tabId) {
        chrome.tabs.get(tabId, (tab) => {
          if (chrome.runtime.lastError) {
            console.error('[GenTabs Extension] Tab not found:', tabId, chrome.runtime.lastError);
            sendResponse({ success: false, error: 'Tab not found' });
          } else {
            // Activate and focus on the tab
            chrome.tabs.update(tabId, { active: true }, () => {
              // Switch to the window containing the tab
              chrome.windows.update(tab.windowId, { focused: true }, () => {
                console.log(`[GenTabs Extension] Jumped to tab ${tabId}`);
                sendResponse({ success: true });
              });
            });
          }
        });
        return true;
      }
      sendResponse({ success: false, error: 'No tab ID provided' });
    }

    if (request.action === 'jumpToTabByUrl') {
      // Find and jump to tab by URL
      const url = request.url;
      if (url) {
        chrome.tabs.query({ url }, (tabs) => {
          if (tabs && tabs.length > 0) {
            const tab = tabs[0];
            chrome.tabs.update(tab.id, { active: true }, () => {
              chrome.windows.update(tab.windowId, { focused: true }, () => {
                console.log(`[GenTabs Extension] Jumped to URL ${url}`);
                sendResponse({ success: true });
              });
            });
          } else {
            console.log(`[GenTabs Extension] No tab found with URL ${url}`);
            sendResponse({ success: false, error: 'Tab not found' });
          }
        });
        return true;
      }
      sendResponse({ success: false, error: 'No URL provided' });
    }
  }
);

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[GenTabs Extension] Received message from content script:', request);

  if (request.action === 'getTabs') {
    chrome.tabs.query({}, (tabs) => {
      const formattedTabs = tabs
        .filter(tab => tab.url && !tab.url.startsWith('chrome://'))
        .map(tab => ({
          id: tab.id.toString(),
          title: tab.title,
          url: tab.url,
          contentSnippet: `Tab: ${tab.title}`,
          favicon: tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${new URL(tab.url).hostname}`,
          category: 'Uncategorized'
        }));

      sendResponse({ tabs: formattedTabs });
    });
    return true;
  }
});

// Listen for extension icon click events
chrome.action.onClicked.addListener((tab) => {
  console.log('[GenTabs Extension] Extension icon clicked');
  // Can open popup or perform other actions
});

console.log('[GenTabs Extension] Background service worker initialized');
