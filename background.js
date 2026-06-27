// Notion Sync Agent
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "sync_notion") {
    const { token, dbId, title, url, summary } = message.payload;
    
    fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        parent: { database_id: dbId },
        properties: {
          Name: { title: [{ text: { content: title } }] },
          URL: { url: url }
        },
        children: [
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [{ text: { content: summary } }]
            }
          }
        ]
      })
    })
    .then(res => res.json())
    .then(data => sendResponse({ success: true, id: data.id }))
    .catch(err => sendResponse({ success: false, error: err.message }));
    
    return true; // Keep message channel open
  }
});
