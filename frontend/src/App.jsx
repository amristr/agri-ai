import { motion } from "framer-motion"
import { useState } from "react"

export default function App() {

  const [selectedImage, setSelectedImage] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanComplete, setScanComplete] = useState(false)
  const [prediction, setPrediction] = useState(null)

  const [message, setMessage] = useState("")
  const [chatReply, setChatReply] = useState("")
  const [chatLoading, setChatLoading] = useState(false)

  const weather = {
    temperature: "28°C",
    humidity: "65%",
    wind: "12 km/h",
    condition: "Good for Farming"
  }

  const handleImageUpload = async (event) => {

    const file = event.target.files[0]

    if (file) {

      setSelectedImage(URL.createObjectURL(file))

      setIsScanning(true)
      setScanComplete(false)

      try {

        const response = await fetch("http://127.0.0.1:5000/predict")

        const data = await response.json()

        setPrediction(data)

        setTimeout(() => {
          setIsScanning(false)
          setScanComplete(true)
        }, 3000)

      } catch (error) {

        console.log("API Error:", error)

      }

    }

  }

  const handleChat = async () => {

    if (!message.trim()) return

    try {

      setChatLoading(true)

      const response = await fetch(
        `http://127.0.0.1:5000/chat/${encodeURIComponent(message)}`
      )

      const data = await response.json()

      setChatReply(data.reply)

      setMessage("")

    } catch (error) {

      console.log("Chat API Error:", error)

      setChatReply("Unable to connect to AI server.")

    } finally {

      setChatLoading(false)

    }

  }

  return (

    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-100 text-gray-800 overflow-hidden">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex flex-col md:flex-row items-center justify-between px-6 py-5 bg-white/80 backdrop-blur-xl border-b border-green-200">

        <h1 className="text-3xl font-bold text-green-600">
          AgriAI
        </h1>

        <div className="flex gap-6 mt-4 md:mt-0 text-gray-700">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Dashboard</a>
          <a href="#">Contact</a>
        </div>

      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-24">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          AI-Powered Smart Farming Assistant
        </motion.h1>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
          Detect crop diseases, receive AI farming guidance,
          weather alerts, and intelligent agricultural insights.
        </p>

      </section>

      {/* Features */}
      <section className="px-6 py-20">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">

          {[
            ["🌿", "Disease Detection"],
            ["🤖", "AI Chatbot"],
            ["🌦️", "Weather Alerts"],
            ["🎤", "Voice Assistant"],
          ].map((feature, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-3xl border border-green-200 shadow-md"
            >

              <div className="text-5xl mb-5">
                {feature[0]}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {feature[1]}
              </h3>

              <p className="text-gray-600">
                Smart AI solutions for modern agriculture.
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Weather */}
      <section className="px-6 py-20">

        <div className="max-w-5xl mx-auto bg-white border border-green-200 rounded-3xl shadow-lg p-10">

          <h2 className="text-4xl font-bold mb-10 text-center">
            Weather Dashboard
          </h2>

          <div className="grid md:grid-cols-4 gap-6 text-center">

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">🌡 Temperature</h3>
              <p>{weather.temperature}</p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">💧 Humidity</h3>
              <p>{weather.humidity}</p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">🌬 Wind</h3>
              <p>{weather.wind}</p>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">🌾 Condition</h3>
              <p>{weather.condition}</p>
            </div>

          </div>

        </div>

      </section>

      {/* Disease Detection */}
      <section className="px-6 py-20">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <h2 className="text-5xl font-bold mb-6">
              AI Crop Disease Detection
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Upload crop images and let AI identify diseases instantly.
            </p>

          </div>

          <div className="bg-white border border-green-200 rounded-3xl p-8 shadow-lg">

            <label className="border-2 border-dashed border-green-400 rounded-3xl p-10 text-center cursor-pointer block">

              {selectedImage ? (

                <img
                  src={selectedImage}
                  alt="Crop"
                  className="w-full h-[300px] object-cover rounded-2xl"
                />

              ) : (

                <>
                  <div className="text-7xl mb-6">📷</div>

                  <h3 className="text-3xl font-bold mb-3">
                    Upload Crop Image
                  </h3>

                  <p className="text-gray-600">
                    Click to Browse Files
                  </p>
                </>

              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />

            </label>

            <div className="mt-8 bg-green-50 border border-green-200 p-6 rounded-2xl">

              <h4 className="text-2xl font-bold text-green-600 mb-4">
                AI Result Preview
              </h4>

              {isScanning ? (

                <div className="space-y-4 text-center">

                  <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

                  <p>AI is analyzing crop image...</p>

                </div>

              ) : scanComplete ? (

                <div>

                  <p className="mb-2">
                    Disease: {prediction?.disease}
                  </p>

                  <p className="mb-2">
                    Confidence: {prediction?.confidence}
                  </p>

                  <p className="mb-2">
                    Suggested Fertilizer: {prediction?.fertilizer}
                  </p>

                </div>

              ) : (

                <p>
                  Upload image to start AI scanning.
                </p>

              )}

            </div>

          </div>

        </div>

      </section>

      {/* Chatbot */}
      <section className="px-6 py-20">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-6">
            AI Farmer Chatbot
          </h2>

          <p className="text-center text-gray-600 mb-10">
            Ask farming questions and receive AI support.
          </p>

          <div className="bg-white border border-green-200 rounded-3xl p-8 shadow-lg">

            {chatReply && (

              <div className="flex justify-start mb-6">

                <div className="bg-green-50 border border-green-200 px-6 py-4 rounded-2xl max-w-2xl whitespace-pre-wrap">
                  {chatReply}
                </div>

              </div>

            )}

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <input
                type="text"
                placeholder="Ask your farming question..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 border border-green-200 rounded-2xl px-5 py-4 outline-none focus:border-green-500"
              />

              <button
                onClick={handleChat}
                disabled={chatLoading}
                className="bg-green-500 hover:bg-green-400 transition text-white px-8 py-4 rounded-2xl font-bold"
              >
                {chatLoading ? "Thinking..." : "Send"}
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-green-200 text-gray-600">
        © 2026 AgriAI — Smart Agriculture Platform
      </footer>

    </div>

  )

}