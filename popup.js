// GenTabs Extension - Popup Script

// Configuration
const PRODUCTION_URL = 'https://gentabs.pro';
const DEVELOPMENT_URL = 'http://localhost:3000';

// Auto-detect which URL to use based on current tabs
async function getAppUrl() {
  return new Promise((resolve) => {
    // Check ALL tabs to see if any localhost page is open
    chrome.tabs.query({}, (tabs) => {
      // Look for localhost tabs
      const hasLocalhostTab = tabs.some(tab => {
        if (!tab.url) return false;
        try {
          const url = new URL(tab.url);
          return url.hostname === 'localhost' || url.hostname === '127.0.0.1';
        } catch (e) {
          return false;
        }
      });

      if (hasLocalhostTab) {
        console.log('[GenTabs Extension] Localhost detected, using development environment');
        resolve(DEVELOPMENT_URL + '/app?autoImport=true');
      } else {
        console.log('[GenTabs Extension] No localhost found, using production environment');
        resolve(PRODUCTION_URL + '/app?autoImport=true');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const statusDiv = document.getElementById('status');
  const tabInfoDiv = document.getElementById('tabInfo');
  const tabCountDiv = document.getElementById('tabCount');
  const openWebsiteBtn = document.getElementById('openWebsite');

  // Get tab count
  chrome.tabs.query({}, (tabs) => {
    const validTabs = tabs.filter(tab => tab.url && !tab.url.startsWith('chrome://'));

    statusDiv.className = 'status connected';
    statusDiv.innerHTML = '<span class="status-icon">✅</span><span class="status-text">Extension ready - ' + validTabs.length + ' tabs detected</span>';

    tabInfoDiv.style.display = 'block';
    tabCountDiv.textContent = validTabs.length;
  });

  // Open GenTabs website and auto-import tabs
  openWebsiteBtn.addEventListener('click', async () => {
    // Get all tabs
    chrome.tabs.query({}, async (allTabs) => {
      const formattedTabs = allTabs
        .filter(tab => tab.url && !tab.url.startsWith('chrome://'))
        .map(tab => ({
          id: tab.id.toString(),
          title: tab.title,
          url: tab.url,
          contentSnippet: `Tab: ${tab.title}`,
          favicon: tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${new URL(tab.url).hostname}`,
          category: 'Uncategorized'
        }));

      // Save to chrome.storage, website will read automatically
      chrome.storage.local.set({
        'gentabs_auto_import': true,
        'gentabs_tabs': formattedTabs,
        'gentabs_timestamp': Date.now()
      }, async () => {
        console.log('[GenTabs Extension] Saved tabs to storage:', formattedTabs.length);
        // Get the appropriate URL based on current environment
        const appUrl = await getAppUrl();
        chrome.tabs.create({ url: appUrl });
      });
    });
  });

  // Check environment and show status
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTab = tabs[0];
    if (currentTab && currentTab.url) {
      try {
        const url = new URL(currentTab.url);
        const isLocalhost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
        const isProduction = url.hostname === 'gentabs.pro' || url.hostname === 'www.gentabs.pro';

        if (isLocalhost) {
          console.log('[GenTabs Extension] Running on localhost');
        } else if (isProduction) {
          console.log('[GenTabs Extension] Running on production');
        }
      } catch (e) {
        // URL might not be parseable (like chrome:// URLs)
        console.log('[GenTabs Extension] Not on a regular webpage');
      }
    }
  });
});
