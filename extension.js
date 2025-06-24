let emojiList

function renderEmojis(emojies) {
	emojiList.innerHTML = ''
	emojies.forEach((emoji) => {
		const span = document.createElement('span')
		span.className = 'emoji'
		span.textContent = emoji
		span.addEventListener('click', () => {
			insertEmojiAtCursor(emoji)
		})
		emojiList.appendChild(span)
	})
}

function insertEmojiAtCursor(emoji) {
	chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		chrome.scripting.executeScript({
			target: { tabId: tabs[0].id },
			func: insertEmoji,
			args: [emoji]
		})
	})
}

function insertEmoji(emoji) {
	const active = document.activeElement
	if (!active) return

	if (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT') {
		const start = active.selectionStart || 0
		const end = active.selectionEnd || 0
		const value = active.value || ''
		active.value = value.substring(0, start) + emoji + value.substring(end)
		active.selectionStart = active.selectionEnd = start + emoji.length
		active.focus()
	} else if (active.isContentEditable) {
		const sel = window.getSelection()
		if (!sel || sel.rangeCount === 0) return
		const range = sel.getRangeAt(0)
		range.deleteContents()
		range.insertNode(document.createTextNode(emoji))
		range.collapse(false)
		sel.removeAllRanges()
		sel.addRange(range)
	}
}

window.addEventListener('DOMContentLoaded', () => {
	emojiList = document.getElementById('emojiList')
	new EmotionDetector()
})
