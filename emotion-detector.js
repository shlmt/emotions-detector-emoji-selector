class EmotionDetector {
	constructor() {
		this.video = document.getElementById('video')
		this.canvas = document.getElementById('canvas')
		this.ctx = this.canvas.getContext('2d')
		this.isModelLoaded = false

		this.init()
	}

	async init() {
		try {
			await this.loadModels()
		} catch (error) {
			console.error('Error loading models:', error)
			setStatus('error', 'לא הצלחנו לטעון את מודל הזיהוי. כדאי לבדוק את החיבור לאינטרנט ולפתוח שוב.')
			return
		}

		try {
			setStatus('loading', 'מפעיל את המצלמה…')
			await this.startCamera()
		} catch (error) {
			console.error('Error starting camera:', error)
			if (error.name === 'NotAllowedError') {
				setStatus('error', 'אין עדיין הרשאה להשתמש במצלמה')
				ui.permissionButton.hidden = false
			} else {
				setStatus('error', 'לא נמצאה מצלמה זמינה. ייתכן שתוכנה אחרת משתמשת בה.')
			}
			return
		}

		setStatus('loading', 'מחפש את הפנים שלך…')
		ui.pauseButton.disabled = false
		this.startDetection()
	}

	async loadModels() {
		console.log('Loading face-api.js models...')

		const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/refs/heads/master/weights/'

		await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL + 'tiny_face_detector_model-weights_manifest.json')
		await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL + 'face_expression_model-weights_manifest.json')

		console.log('Models loaded successfully')
		this.isModelLoaded = true
	}

	async startCamera() {
		console.log('Starting camera...')

		const stream = await navigator.mediaDevices.getUserMedia({
			video: { width: 640, height: 480 }
		})

		this.video.srcObject = stream

		return new Promise((resolve) => {
			this.video.onloadeddata = () => {
				console.log('Camera started')
				resolve()
			}
		})
	}

	startDetection() {
		if (!this.isModelLoaded) {
			console.error('Models not loaded yet')
			return
		}

		console.log('Starting emotion detection (every 5 seconds)...')

		this.detectEmotion()

		setInterval(() => {
			this.detectEmotion()
		}, 5000)
	}

	async detectEmotion() {
		if (isHoldingSuggestions()) return

		try {
			this.ctx.drawImage(this.video, 0, 0, 640, 480)

			const detection = await faceapi
				.detectSingleFace(this.canvas, new faceapi.TinyFaceDetectorOptions())
				.withFaceExpressions()

			if (isHoldingSuggestions()) return

			if (!detection) {
				setStatus('noface', 'לא רואים פנים. כדאי להתקרב למצלמה.')
				return
			}

			const expressions = detection.expressions

			const dominantEmotion = Object.keys(expressions).reduce((a, b) => (expressions[a] > expressions[b] ? a : b))

			const confidence = (expressions[dominantEmotion] * 100).toFixed(3)

			console.log(`  Dominant emotion: ${dominantEmotion} (${confidence}%)`)
			console.log(`  All emotions:`, {
				angry: (expressions.angry * 100).toFixed(3) + '%',
				disgusted: (expressions.disgusted * 100).toFixed(3) + '%',
				fearful: (expressions.fearful * 100).toFixed(3) + '%',
				happy: (expressions.happy * 100).toFixed(3) + '%',
				neutral: (expressions.neutral * 100).toFixed(3) + '%',
				sad: (expressions.sad * 100).toFixed(3) + '%',
				surprised: (expressions.surprised * 100).toFixed(3) + '%'
			})
			const emojies = getClosestEmojis(detection.expressions, 5)
			renderEmojis(emojies)
			setStatus('ready')
			showMood(dominantEmotion, expressions[dominantEmotion])
		} catch (error) {
			console.error('Error detecting emotion:', error)
		}
	}
}
