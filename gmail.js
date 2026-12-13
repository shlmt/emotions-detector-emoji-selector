// מוסיף לחלון האימוג'י של Gmail שורת הצעות לפי הבעת הפנים

// מזוהה לפי המבנה ולא לפי הטקסט, כדי לעבוד בכל שפת ממשק
const GMAIL_EMOJI_BUTTON = '[role="tabpanel"] button[role="menuitem"][data-emoji]'
const EDITABLE = '[contenteditable="true"], input[name="subjectbox"]'
const POLL_MS = 1500

let lastField
let lastRange
let isBusy = false

// זוכרים איפה היה הסמן לפני שחלון האימוג'י נפתח
document.addEventListener('selectionchange', () => {
	const active = document.activeElement
	if (!active?.matches(EDITABLE)) return
	lastField = active

	const selection = window.getSelection()
	if (active.isContentEditable && selection.rangeCount && active.contains(selection.anchorNode)) {
		lastRange = selection.getRangeAt(0).cloneRange()
	}
})

function insertIntoGmail(emoji) {
	if (!lastField?.isConnected) return false
	lastField.focus()

	if (lastField.isContentEditable && lastRange?.startContainer.isConnected) {
		const selection = window.getSelection()
		selection.removeAllRanges()
		selection.addRange(lastRange)
	}

	return document.execCommand('insertText', false, emoji)
}

function createElement(tag, className, text = '') {
	const element = document.createElement(tag)
	element.className = className
	element.textContent = text
	return element
}

function createRow() {
	const row = createElement('div', 'es-row')
	row.dir = 'rtl'
	row.append(createElement('div', 'es-title', 'לפי הפנים שלך'), createElement('div', 'es-content', 'מפעיל את המצלמה…'))

	// שלא יאבד הסמן בהודעה, ושהלחיצה לא תגיע ל-Gmail
	row.addEventListener('mousedown', (event) => {
		event.preventDefault()
		event.stopPropagation()
	})
	row.addEventListener('click', (event) => event.stopPropagation())

	return row
}

function createButton(className, text, onClick) {
	const button = createElement('button', className, text)
	button.type = 'button'
	button.addEventListener('click', onClick)
	return button
}

function renderRow(row, response) {
	const title = row.querySelector('.es-title')
	const content = row.querySelector('.es-content')
	title.textContent = response.mood ? `לפי הפנים שלך: ${response.mood}` : 'לפי הפנים שלך'

	if (response.emojis) {
		content.replaceChildren(
			...response.emojis.map((emoji) => createButton('es-emoji', emoji, () => insertIntoGmail(emoji)))
		)
	} else if (response.error === 'permission') {
		content.replaceChildren(
			createButton('es-permission', 'אישור גישה למצלמה', () => {
				chrome.runtime.sendMessage({ target: 'background', type: 'openPermissionPage' })
			})
		)
	} else {
		content.textContent = response.error === 'noface' ? 'לא רואים פנים מול המצלמה' : 'זיהוי הפנים לא זמין כרגע'
	}
}

// מוסיף את השורה לכל חלון אימוג'י שעדיין אין בו אותה
function attachRows() {
	document.querySelectorAll(GMAIL_EMOJI_BUTTON).forEach((button) => {
		const panel = button.closest('[role="tabpanel"]')
		if (!panel.previousElementSibling?.classList.contains('es-row')) {
			panel.before(createRow())
			updateRows()
		}
	})
}

// המצלמה פועלת רק כל עוד השורה מוצגת
async function updateRows() {
	if (isBusy || document.hidden) return

	const rows = [...document.querySelectorAll('.es-row')].filter(
		(row) => row.checkVisibility({ visibilityProperty: true }) && !row.matches(':hover')
	)
	if (!rows.length) return

	isBusy = true
	try {
		const response = await chrome.runtime.sendMessage({ target: 'background', type: 'detect' })
		rows.filter((row) => !row.matches(':hover')).forEach((row) => renderRow(row, response))
	} catch (error) {
		// קורה למשל אחרי רענון התוסף, עד שמרעננים את Gmail
		console.warn('Emoji suggestions unavailable:', error)
		rows.forEach((row) => renderRow(row, { error: 'failed' }))
	} finally {
		isBusy = false
	}
}

new MutationObserver(attachRows).observe(document.body, { childList: true, subtree: true })
setInterval(updateRows, POLL_MS)
