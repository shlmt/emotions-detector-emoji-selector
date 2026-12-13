// מתווך בין Gmail לבין המסמך המוסתר שמפעיל את המצלמה
let creating

async function ensureOffscreenDocument() {
	const existing = await chrome.runtime.getContexts({ contextTypes: ['OFFSCREEN_DOCUMENT'] })
	if (existing.length) return

	creating ??= chrome.offscreen
		.createDocument({
			url: 'offscreen.html',
			reasons: ['USER_MEDIA'],
			justification: 'Detect facial expression from the webcam to suggest emojis'
		})
		.finally(() => {
			creating = null
		})
	await creating
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	if (message.target !== 'background') return

	if (message.type === 'openPermissionPage') {
		chrome.tabs.create({ url: chrome.runtime.getURL('popup.html') })
		return
	}

	ensureOffscreenDocument()
		.then(() => chrome.runtime.sendMessage({ target: 'offscreen', type: 'detect' }))
		.then(sendResponse)
		.catch((error) => {
			console.error('Detection failed:', error)
			sendResponse({ error: 'failed' })
		})
	return true // התשובה תגיע בהמשך
})
