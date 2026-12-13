const MOOD_NAMES = {
	happy: 'שמחה',
	sad: 'עצב',
	angry: 'כעס',
	surprised: 'הפתעה',
	neutral: 'רוגע',
	fearful: 'חשש',
	disgusted: 'סלידה'
}

const DEFAULT_HINT = "לחיצה על אימוג'י מוסיפה אותו לשדה הטקסט שבדף"

let ui
let hintTimer
let isPaused = false

function setStatus(state, text = '') {
	ui.viewfinder.dataset.state = state
	ui.statusText.textContent = text
	if (state !== 'ready') ui.mood.hidden = true
}

function showMood(emotion, confidence) {
	ui.mood.textContent = `${MOOD_NAMES[emotion]} ${Math.round(confidence * 100)}%`
	ui.mood.hidden = false
}

// לא מחליפים את ההצעות כשהמשתמש עומד לבחור אחת מהן
function isHoldingSuggestions() {
	return isPaused || ui.emojiList.matches(':hover, :focus-within')
}

function renderEmojis(emojies) {
	ui.emojiList.innerHTML = ''
	emojies.forEach((emoji) => {
		const button = document.createElement('button')
		button.type = 'button'
		button.className = 'emoji'
		button.textContent = emoji
		button.addEventListener('click', () => {
			insertEmojiAtCursor(emoji)
		})
		ui.emojiList.appendChild(button)
	})
}

function showHint(text) {
	clearTimeout(hintTimer)
	ui.hint.textContent = text
	ui.hint.classList.add('done')
	hintTimer = setTimeout(() => {
		ui.hint.textContent = DEFAULT_HINT
		ui.hint.classList.remove('done')
	}, 2500)
}

async function insertEmojiAtCursor(emoji) {
	try {
		const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
		const [injection] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			func: insertEmoji,
			args: [emoji]
		})
		if (injection.result) {
			showHint(`${emoji} נוסף לטקסט`)
			return
		}
	} catch (error) {
		// דפים שאסור להזריק אליהם קוד, כמו chrome://
		console.warn('Could not insert emoji:', error)
	}

	try {
		await navigator.clipboard.writeText(emoji)
		showHint(`${emoji} הועתק, אפשר להדביק עם Ctrl+V`)
	} catch (error) {
		console.error('Could not copy emoji:', error)
		showHint('לא הצלחנו להוסיף או להעתיק את האימוג\'י')
	}
}

// רצה בתוך הדף עצמו, ולכן חייבת להיות עצמאית
function insertEmoji(emoji) {
	const active = document.activeElement
	if (!active) return false

	if (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT') {
		if (active.readOnly || active.disabled || active.selectionStart === null) return false
		active.focus()
		active.setRangeText(emoji, active.selectionStart, active.selectionEnd, 'end')
		active.dispatchEvent(new Event('input', { bubbles: true }))
		return true
	}

	if (active.isContentEditable) {
		active.focus()
		// insertText מעדכן גם עורכים כמו Gmail, ותומך ב-Ctrl+Z
		return document.execCommand('insertText', false, emoji)
	}

	return false
}

window.addEventListener('DOMContentLoaded', () => {
	const byId = (id) => document.getElementById(id)
	ui = {
		viewfinder: byId('viewfinder'),
		statusText: byId('statusText'),
		permissionButton: byId('permissionButton'),
		pauseButton: byId('pauseButton'),
		mood: byId('mood'),
		emojiList: byId('emojiList'),
		hint: byId('hint')
	}

	ui.pauseButton.addEventListener('click', () => {
		isPaused = !isPaused
		ui.pauseButton.setAttribute('aria-pressed', String(isPaused))
		ui.pauseButton.textContent = isPaused ? 'המשך' : 'הקפאה'
		isPaused ? ui.video.pause() : ui.video.play()
	})
	ui.video = byId('video')

	// חלון popup לא תמיד יכול להציג בקשת הרשאה, ולכן פותחים את אותו מסך בלשונית
	ui.permissionButton.addEventListener('click', () => {
		chrome.tabs.create({ url: chrome.runtime.getURL('popup.html') })
	})

	new EmotionDetector()
})
