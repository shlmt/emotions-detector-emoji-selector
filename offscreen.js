const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/refs/heads/master/weights/'
const IDLE_MS = 5000
const MOOD_NAMES = {
	happy: 'שמחה',
	sad: 'עצב',
	angry: 'כעס',
	surprised: 'הפתעה',
	neutral: 'רוגע',
	fearful: 'חשש',
	disgusted: 'סלידה'
}

const video = document.getElementById('video')
let models
let stopTimer
let pending

function loadModels() {
	models ??= Promise.all([
		faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL + 'tiny_face_detector_model-weights_manifest.json'),
		faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL + 'face_expression_model-weights_manifest.json')
	]).catch((error) => {
		models = null // ננסה שוב בפעם הבאה
		throw error
	})
	return models
}

async function startCamera() {
	if (video.srcObject) return
	video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
	await video.play()
	if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
		await new Promise((resolve) => (video.onloadeddata = resolve))
	}
}

function stopCamera() {
	video.srcObject?.getTracks().forEach((track) => track.stop())
	video.srcObject = null
}

async function detect() {
	clearTimeout(stopTimer)
	try {
		await loadModels()
		await startCamera()

		const detection = await faceapi
			.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
			.withFaceExpressions()
		if (!detection) return { error: 'noface' }

		const { expressions } = detection
		const dominant = Object.keys(expressions).reduce((a, b) => (expressions[a] > expressions[b] ? a : b))
		return { mood: MOOD_NAMES[dominant], emojis: getClosestEmojis(expressions, 5) }
	} catch (error) {
		console.error('Detection failed:', error)
		return { error: error.name === 'NotAllowedError' ? 'permission' : 'failed' }
	} finally {
		// אם לא ביקשו זיהוי נוסף, מכבים את המצלמה
		stopTimer = setTimeout(stopCamera, IDLE_MS)
	}
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	if (message.target !== 'offscreen') return

	pending ??= detect().finally(() => {
		pending = null
	})
	pending.then(sendResponse)
	return true
})
