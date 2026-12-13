const emojiProfilesMap = {
  "😀": { happy: 1.0, sad: 0, angry: 0, surprise: 0.1, neutral: 0.1, fear: 0, disgust: 0 },
  "😃": { happy: 1.0, sad: 0, angry: 0, surprise: 0.15, neutral: 0, fear: 0, disgust: 0 },
  "😄": { happy: 1.0, sad: 0, angry: 0, surprise: 0.2, neutral: 0, fear: 0, disgust: 0 },
  "😁": { happy: 0.9, sad: 0, angry: 0, surprise: 0.2, neutral: 0.1, fear: 0, disgust: 0 },
  "😆": { happy: 1.0, sad: 0, angry: 0, surprise: 0.3, neutral: 0, fear: 0, disgust: 0 },
  "😅": { happy: 0.8, sad: 0, angry: 0, surprise: 0.2, neutral: 0.1, fear: 0.2, disgust: 0 },
  "😂": { happy: 0.9, sad: 0.1, angry: 0, surprise: 0.3, neutral: 0, fear: 0, disgust: 0 },
  "🤣": { happy: 1.0, sad: 0.1, angry: 0, surprise: 0.4, neutral: 0, fear: 0, disgust: 0 },
  "😊": { happy: 0.9, sad: 0, angry: 0, surprise: 0.05, neutral: 0.1, fear: 0, disgust: 0 },
  "😇": { happy: 0.8, sad: 0, angry: 0, surprise: 0.05, neutral: 0.2, fear: 0, disgust: 0 },
  "🙂": { happy: 0.6, sad: 0.1, angry: 0, surprise: 0, neutral: 0.4, fear: 0, disgust: 0 },
  "🙃": { happy: 0.5, sad: 0.2, angry: 0, surprise: 0.2, neutral: 0.3, fear: 0, disgust: 0 },
  "😉": { happy: 0.7, sad: 0, angry: 0, surprise: 0.2, neutral: 0.1, fear: 0, disgust: 0 },
  "😌": { happy: 0.6, sad: 0, angry: 0, surprise: 0, neutral: 0.4, fear: 0, disgust: 0 },
  "😍": { happy: 1.0, sad: 0, angry: 0, surprise: 0.3, neutral: 0, fear: 0, disgust: 0 },
  "🥰": { happy: 1.0, sad: 0, angry: 0, surprise: 0.2, neutral: 0, fear: 0, disgust: 0 },
  "😘": { happy: 0.8, sad: 0, angry: 0, surprise: 0.1, neutral: 0.2, fear: 0, disgust: 0 },
  "😗": { happy: 0.6, sad: 0, angry: 0, surprise: 0.1, neutral: 0.4, fear: 0, disgust: 0 },
  "😙": { happy: 0.7, sad: 0, angry: 0, surprise: 0.2, neutral: 0.3, fear: 0, disgust: 0 },
  "😚": { happy: 0.8, sad: 0, angry: 0, surprise: 0.1, neutral: 0.2, fear: 0, disgust: 0 },
  "😋": { happy: 0.7, sad: 0, angry: 0, surprise: 0.2, neutral: 0.2, fear: 0, disgust: 0.1 },
  "😛": { happy: 0.6, sad: 0, angry: 0, surprise: 0.2, neutral: 0.2, fear: 0, disgust: 0 },
  "😜": { happy: 0.7, sad: 0, angry: 0, surprise: 0.3, neutral: 0.2, fear: 0, disgust: 0 },
  "🤪": { happy: 0.8, sad: 0, angry: 0, surprise: 0.5, neutral: 0.1, fear: 0.1, disgust: 0 },
  "😝": { happy: 0.8, sad: 0, angry: 0, surprise: 0.4, neutral: 0.1, fear: 0, disgust: 0 },
  "🤑": { happy: 0.6, sad: 0, angry: 0.1, surprise: 0.2, neutral: 0.1, fear: 0, disgust: 0 },
  "🤗": { happy: 0.9, sad: 0, angry: 0, surprise: 0.2, neutral: 0.1, fear: 0, disgust: 0 },
  "🤭": { happy: 0.6, sad: 0.1, angry: 0, surprise: 0.4, neutral: 0.1, fear: 0.1, disgust: 0 },
  "🤫": { happy: 0.2, sad: 0.1, angry: 0.1, surprise: 0.2, neutral: 0.6, fear: 0, disgust: 0 },
  "🤔": { happy: 0.2, sad: 0.1, angry: 0.1, surprise: 0.2, neutral: 0.7, fear: 0, disgust: 0 },
  "😐": { happy: 0, sad: 0.1, angry: 0.1, surprise: 0, neutral: 0.9, fear: 0, disgust: 0 },
  "😑": { happy: 0, sad: 0.2, angry: 0.2, surprise: 0, neutral: 0.8, fear: 0, disgust: 0 },
  "😶": { happy: 0, sad: 0.2, angry: 0.1, surprise: 0.1, neutral: 0.9, fear: 0, disgust: 0 },
  "🙄": { happy: 0, sad: 0.2, angry: 0.3, surprise: 0, neutral: 0.6, fear: 0, disgust: 0.1 },
  "😏": { happy: 0.4, sad: 0, angry: 0.1, surprise: 0, neutral: 0.6, fear: 0, disgust: 0 },
  "😒": { happy: 0, sad: 0.3, angry: 0.5, surprise: 0, neutral: 0.4, fear: 0, disgust: 0 },
  "😞": { happy: 0, sad: 0.8, angry: 0.1, surprise: 0, neutral: 0.1, fear: 0, disgust: 0 },
  "😔": { happy: 0, sad: 0.9, angry: 0, surprise: 0, neutral: 0.2, fear: 0, disgust: 0 },
  "😟": { happy: 0, sad: 0.8, angry: 0, surprise: 0.2, neutral: 0.1, fear: 0.2, disgust: 0 },
  "😕": { happy: 0, sad: 0.5, angry: 0.1, surprise: 0.1, neutral: 0.3, fear: 0.1, disgust: 0 },
  "🙁": { happy: 0, sad: 0.9, angry: 0.1, surprise: 0.1, neutral: 0.2, fear: 0, disgust: 0 },
  "☹️": { happy: 0, sad: 1.0, angry: 0.1, surprise: 0, neutral: 0.1, fear: 0, disgust: 0 },
  "😣": { happy: 0, sad: 0.9, angry: 0.4, surprise: 0.2, neutral: 0, fear: 0.2, disgust: 0 },
  "😖": { happy: 0, sad: 0.8, angry: 0.6, surprise: 0.2, neutral: 0, fear: 0.3, disgust: 0 },
  "😫": { happy: 0, sad: 0.9, angry: 0.2, surprise: 0.1, neutral: 0, fear: 0.2, disgust: 0.1 },
  "😩": { happy: 0, sad: 0.9, angry: 0.2, surprise: 0.1, neutral: 0, fear: 0.1, disgust: 0.2 },
  "🥺": { happy: 0, sad: 0.9, angry: 0, surprise: 0.3, neutral: 0, fear: 0.1, disgust: 0 },
  "😢": { happy: 0, sad: 1.0, angry: 0, surprise: 0.1, neutral: 0, fear: 0, disgust: 0 },
  "😭": { happy: 0, sad: 1.0, angry: 0.1, surprise: 0.1, neutral: 0, fear: 0.1, disgust: 0 },
  "😤": { happy: 0, sad: 0, angry: 1.0, surprise: 0.1, neutral: 0.1, fear: 0, disgust: 0 },
  "😠": { happy: 0, sad: 0, angry: 1.0, surprise: 0.1, neutral: 0, fear: 0, disgust: 0 },
  "😡": { happy: 0, sad: 0, angry: 1.0, surprise: 0.2, neutral: 0, fear: 0.1, disgust: 0 },
  "🤬": { happy: 0, sad: 0, angry: 1.0, surprise: 0.2, neutral: 0, fear: 0.2, disgust: 0.1 },
  "😱": { happy: 0, sad: 0.1, angry: 0, surprise: 1.0, neutral: 0, fear: 1.0, disgust: 0.1 },
  "😨": { happy: 0, sad: 0.1, angry: 0, surprise: 0.9, neutral: 0, fear: 1.0, disgust: 0.2 },
  "😰": { happy: 0, sad: 0.2, angry: 0, surprise: 0.7, neutral: 0, fear: 1.0, disgust: 0 },
  "😥": { happy: 0, sad: 0.7, angry: 0, surprise: 0.3, neutral: 0, fear: 0.2, disgust: 0 },
  "😓": { happy: 0, sad: 0.6, angry: 0, surprise: 0.1, neutral: 0.2, fear: 0.3, disgust: 0 },
  "🤢": { happy: 0, sad: 0.2, angry: 0, surprise: 0.1, neutral: 0, fear: 0.1, disgust: 1.0 },
  "🤮": { happy: 0, sad: 0.1, angry: 0.1, surprise: 0.2, neutral: 0, fear: 0.2, disgust: 1.0 },
  "😬": { happy: 0, sad: 0.3, angry: 0, surprise: 0.3, neutral: 0.2, fear: 0.3, disgust: 0.2 }
};

function getClosestEmojis(userEmotion, topX = 1, method = 'euclidean') {
  const emotions = ['happy', 'sad', 'angry', 'surprise', 'neutral', 'fear', 'disgust'];

  function euclideanDistance(e1, e2) {
    return Math.sqrt(
      emotions.reduce((sum, key) => {
        const diff = (e1[key] || 0) - (e2[key] || 0);
        return sum + diff * diff;
      }, 0)
    );
  }

  function cosineSimilarity(e1, e2) {
    let dot = 0, normA = 0, normB = 0;
    for (const key of emotions) {
      const a = e1[key] || 0;
      const b = e2[key] || 0;
      dot += a * b;
      normA += a * a;
      normB += b * b;
    }
    return dot / (Math.sqrt(normA) * Math.sqrt(normB) || 1); // מניעת חלוקה באפס
  }

  // face-api משתמש בשמות surprised/fearful/disgusted
  userEmotion = {
    ...userEmotion,
    surprise: userEmotion.surprised ?? userEmotion.surprise,
    fear: userEmotion.fearful ?? userEmotion.fear,
    disgust: userEmotion.disgusted ?? userEmotion.disgust
  };

  const scored = Object.entries(emojiProfilesMap).map(([emoji, profile]) => {
    const score = method === 'cosine'
      ? 1 - cosineSimilarity(userEmotion, profile) // הופך לדיסטנס
      : euclideanDistance(userEmotion, profile);
    return { emoji, score };
  });

  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, topX).map(e => e.emoji);
}

// getClosestEmojis(myEmotion, 5, 'cosine');
// getClosestEmojis(myEmotion, 5, 'euclidean');
