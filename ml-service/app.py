from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
CORS(app)


def note_text(note):
    tags = " ".join(note.get("tags") or [])
    return f"{note.get('title', '')} {note.get('subject', '')} {note.get('description', '')} {tags}".strip()


@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "studycloud-ml"})


@app.post("/recommend")
def recommend():
    payload = request.get_json(force=True)
    note = payload.get("note") or {}
    candidates = payload.get("candidates") or []

    if not note or not candidates:
        return jsonify({"recommendations": []})

    corpus = [note_text(note)] + [note_text(candidate) for candidate in candidates]
    vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2), min_df=1)
    matrix = vectorizer.fit_transform(corpus)
    scores = cosine_similarity(matrix[0:1], matrix[1:]).flatten()

    ranked = sorted(
        [
            {**candidate, "score": float(scores[index])}
            for index, candidate in enumerate(candidates)
        ],
        key=lambda item: item["score"],
        reverse=True,
    )

    return jsonify({"recommendations": ranked[:6]})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=7000, debug=True)
