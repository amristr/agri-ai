from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({
        "message": "AgriAI Backend Running"
    })

@app.route("/chat/<message>")
def chat(message):

    user_message = message.lower()

    if "winter" in user_message:
        reply = "Suitable winter crops include wheat, barley, mustard, peas, and carrots."

    elif "yellow" in user_message:
        reply = "Yellow leaves may indicate nitrogen deficiency or overwatering."

    elif "water" in user_message:
        reply = "Maintain proper irrigation and avoid excessive watering."

    elif "fertilizer" in user_message:
        reply = "Organic compost and nitrogen-rich fertilizers are recommended."

    elif "pest" in user_message:
        reply = "Use eco-friendly pesticides and inspect leaves regularly."

    else:
        reply = "Please monitor crop conditions regularly for better yield."

    return jsonify({
        "reply": reply
    })

if __name__ == "__main__":
    app.run(debug=True)