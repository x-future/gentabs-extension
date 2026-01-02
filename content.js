// GenTabs Extension - Content Script
// Injected into website, acts as bridge between website and extension

console.log('[GenTabs Content Script] Loaded');

// Check if auto-import is needed
function checkAutoImport() {
  const urlParams = new URLSearchParams(window.location.search);
  const shouldAutoImport = urlParams.get('autoImport') === 'true';

  if (shouldAutoImport) {
    console.log('[GenTabs Content Script] Auto-import detected, fetching from storage...');

    // Read data from chrome.storage
    chrome.storage.local.get(
      ['gentabs_auto_import', 'gentabs_tabs', 'gentabs_timestamp'],
      (result) => {
        if (chrome.runtime.lastError) {
          console.error('[GenTabs Content Script] Error reading storage:', chrome.runtime.lastError);
          return;
        }

        if (result.gentabs_auto_import && result.gentabs_tabs && Array.isArray(result.gentabs_tabs)) {
          const timestamp = result.gentabs_timestamp || 0;
          const now = Date.now();
          const age = now - timestamp;

          // Check if data has expired (5 minutes)
          const FIVE_MINUTES = 5 * 60 * 1000;
          if (age > FIVE_MINUTES) {
            console.log('[GenTabs Content Script] Data expired, ignoring');
            chrome.storage.local.remove(['gentabs_auto_import', 'gentabs_tabs', 'gentabs_timestamp']);
            return;
          }

          console.log(`[GenTabs Content Script] Found ${result.gentabs_tabs.length} tabs, sending to page`);

          // Send to webpage via postMessage
          window.postMessage({
            type: 'GENTABS_AUTO_IMPORT_TABS',
            tabs: result.gentabs_tabs
          }, '*');

          // Clear flag
          chrome.storage.local.remove(['gentabs_auto_import']);
        } else {
          console.log('[GenTabs Content Script] No auto-import data found in storage');
        }
      }
    );
  }
}

// Check after page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAutoImport);
} else {
  // Delay execution to ensure webpage listeners are ready
  setTimeout(checkAutoImport, 100);
}

// Listen for messages from website
window.addEventListener('message', (event) => {
  // Security check: only accept same-origin messages
  if (event.source !== window) return;

  if (event.data && event.data.type === 'GENTABS_GET_TABS') {
    console.log('[GenTabs Content Script] Received request for tabs');

    // Forward message to background script
    chrome.runtime.sendMessage(
      { action: 'getTabs' },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error('[GenTabs Content Script] Error:', chrome.runtime.lastError);
          window.postMessage({
            type: 'GENTABS_TABS_RESPONSE',
            error: chrome.runtime.lastError.message
          }, '*');
        } else {
          console.log('[GenTabs Content Script] Got tabs from background:', response?.tabs?.length);
          window.postMessage({
            type: 'GENTABS_TABS_RESPONSE',
            tabs: response.tabs
          }, '*');
        }
      }
    );
  }

  if (event.data && event.data.type === 'GENTABS_PING') {
    // Check if extension is available
    chrome.runtime.sendMessage(
      { action: 'ping' },
      (response) => {
        if (chrome.runtime.lastError) {
          window.postMessage({
            type: 'GENTABS_PING_RESPONSE',
            available: false
          }, '*');
        } else {
          window.postMessage({
            type: 'GENTABS_PING_RESPONSE',
            available: true,
            version: response.version
          }, '*');
        }
      }
    );
  }
});

// Notify website that extension is loaded
window.postMessage({
  type: 'GENTABS_CONTENT_SCRIPT_READY'
}, '*');

console.log('[GenTabs Content Script] Ready to communicate');
