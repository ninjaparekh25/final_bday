"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { X } from "lucide-react"
import confetti from "canvas-confetti"

const wishes = [
  "Hey tiny dancer, it's your day 💖",
  "Finally 20 years old 🎂",
  "You have the most beautiful soul ✨",
  "Happy Birthday, Astha!",
]

const photos = [
  { src: "/1.jpg", caption: "💕" },
  { src: "/2.jpg", caption: "🎂" },
  { src: "/3.jpg", caption: "🌟" },
  { src: "/4.jpg", caption: "💖" },
]

export default function BirthdayPage() {
  const [started, setStarted] = useState(false)
  const [showTimer, setShowTimer] = useState(false)
  const [showWishes, setShowWishes] = useState(false) // Added separate state for wishes
  const [timeAlive, setTimeAlive] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [currentWish, setCurrentWish] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [showSlideshow, setShowSlideshow] = useState(false)
  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [slideshowComplete, setSlideshowComplete] = useState(false)
  const [showFinal, setShowFinal] = useState(false)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!showTimer) return

    const calculateTimeAlive = () => {
      const birthDate = new Date(2005, 8, 28) // September 28, 2005 (month is 0-indexed)
      const now = new Date()

      let years = now.getFullYear() - birthDate.getFullYear()
      let months = now.getMonth() - birthDate.getMonth()
      let days = now.getDate() - birthDate.getDate()
      let hours = now.getHours() - birthDate.getHours()
      let minutes = now.getMinutes() - birthDate.getMinutes()
      let seconds = now.getSeconds() - birthDate.getSeconds()

      if (seconds < 0) {
        seconds += 60
        minutes--
      }
      if (minutes < 0) {
        minutes += 60
        hours--
      }
      if (hours < 0) {
        hours += 24
        days--
      }
      if (days < 0) {
        const daysInPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate()
        days += daysInPrevMonth
        months--
      }
      if (months < 0) {
        months += 12
        years--
      }

      setTimeAlive({ years, months, days, hours, minutes, seconds })
    }

    calculateTimeAlive()
    const interval = setInterval(calculateTimeAlive, 1000)

    return () => {
      clearInterval(interval)
    }
  }, [showTimer])

  useEffect(() => {
    if (!showWishes || currentWish >= wishes.length) return // Check showWishes instead of showTimer

    const text = wishes[currentWish]
    let index = 0
    setDisplayedText("")

    const timer = setInterval(() => {
      if (index <= text.length) {
        setDisplayedText(text.slice(0, index))
        index++
      } else {
        clearInterval(timer)
        setTimeout(() => {
          if (currentWish < wishes.length - 1) {
            setCurrentWish((prev) => prev + 1)
          } else {
            setTimeout(() => setShowSlideshow(true), 1000)
          }
        }, 2000)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [currentWish, showWishes]) // Use showWishes dependency

  useEffect(() => {
    if (!showSlideshow) return

    const timer = setInterval(() => {
      setCurrentPhoto((prev) => {
        if (prev < photos.length - 1) {
          return prev + 1
        } else {
          setSlideshowComplete(true)
          return prev
        }
      })
    }, 3000)

    return () => clearInterval(timer)
  }, [showSlideshow])

  useEffect(() => {
    if (showFinal) {
      const duration = 3000
      const end = Date.now() + duration

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#ff69b4", "#ff1493", "#ffd700", "#da70d6", "#ff6347"],
        })
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#ff69b4", "#ff1493", "#ffd700", "#da70d6", "#ff6347"],
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }
      frame()
    }
  }, [showFinal])

  const handleStart = () => {
    setStarted(true)
    setShowTimer(true)
    try {
      const audioElement = new Audio("/music.mp3")
      audioElement.loop = true
      audioElement.play().catch(() => {
        console.log("Audio autoplay prevented by browser")
      })
      setAudio(audioElement)
    } catch (error) {
      console.log("Audio file not found")
    }
  }

  const handleMessageClose = () => {
    setShowFinal(true)
  }

  const handleTimerNext = () => {
    setShowWishes(true) // Start wishes instead of setting currentWish
    setCurrentWish(0)
  }

  const FloatingElement = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
    <div
      className="absolute float-animation opacity-80"
      style={{
        animationDelay: `${delay}s`,
        left: `${Math.random() * 80 + 10}%`,
        top: `${Math.random() * 80 + 10}%`,
      }}
    >
      {children}
    </div>
  )

  if (!started) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center relative overflow-hidden">
        <FloatingElement delay={0}>
          <div className="text-4xl">💖</div>
        </FloatingElement>
        <FloatingElement delay={1}>
          <div className="text-3xl">🎈</div>
        </FloatingElement>
        <FloatingElement delay={2}>
          <div className="text-5xl">✨</div>
        </FloatingElement>
        <FloatingElement delay={0.5}>
          <div className="text-4xl">🎂</div>
        </FloatingElement>
        <FloatingElement delay={1.5}>
          <div className="text-3xl">🌟</div>
        </FloatingElement>
        <FloatingElement delay={3}>
          <div className="text-4xl">🎉</div>
        </FloatingElement>
        <FloatingElement delay={2.5}>
          <div className="text-3xl">💕</div>
        </FloatingElement>
        <FloatingElement delay={4}>
          <div className="text-5xl">🦋</div>
        </FloatingElement>
        <FloatingElement delay={3.5}>
          <div className="text-4xl">🎀</div>
        </FloatingElement>

        <Card className="card-gradient p-12 text-center shadow-2xl border-0 backdrop-blur-sm">
          <h1 className="text-6xl md:text-8xl font-mono mb-8 text-primary heartbeat-animation text-balance">
            🎉 Happy Birthday Astha 🎂
          </h1>
          <Button
            onClick={handleStart}
            size="lg"
            className="text-xl px-8 py-4 font-sans bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Click to Start ✨
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <FloatingElement delay={0}>
        <div className="text-3xl sparkle-animation">💫</div>
      </FloatingElement>
      <FloatingElement delay={1}>
        <div className="text-4xl sparkle-animation">🎀</div>
      </FloatingElement>
      <FloatingElement delay={2}>
        <div className="text-3xl sparkle-animation">💝</div>
      </FloatingElement>
      <FloatingElement delay={0.5}>
        <div className="text-5xl sparkle-animation">🦋</div>
      </FloatingElement>
      <FloatingElement delay={3}>
        <div className="text-3xl sparkle-animation">🌸</div>
      </FloatingElement>
      <FloatingElement delay={1.5}>
        <div className="text-4xl sparkle-animation">✨</div>
      </FloatingElement>
      <FloatingElement delay={4}>
        <div className="text-3xl sparkle-animation">💖</div>
      </FloatingElement>
      <FloatingElement delay={2.5}>
        <div className="text-4xl sparkle-animation">🎈</div>
      </FloatingElement>
      <FloatingElement delay={5}>
        <div className="text-3xl sparkle-animation">🌟</div>
      </FloatingElement>

      <div className="container mx-auto px-4 py-8">
        {showTimer &&
          !showWishes &&
          !showSlideshow && ( // Only show timer when wishes haven't started
            <div className="min-h-screen flex items-center justify-center">
              <Card className="card-gradient p-12 text-center shadow-2xl border-0 backdrop-blur-sm fade-in-up">
                <h2 className="text-4xl md:text-5xl font-sans text-primary mb-8 text-balance">
                  World got luckier since
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center mb-8">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.years}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Years</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.months}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Months</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.days}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Days</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.hours}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Hours</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.minutes}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Minutes</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="text-3xl md:text-4xl font-mono text-primary font-bold">{timeAlive.seconds}</div>
                    <div className="text-sm md:text-base text-muted-foreground">Seconds</div>
                  </div>
                </div>
                <Button
                  onClick={handleTimerNext}
                  size="lg"
                  className="text-xl px-8 py-4 font-sans bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Next ✨
                </Button>
              </Card>
            </div>
          )}

        {showWishes &&
          !showSlideshow && ( // Show wishes based on showWishes state
            <div className="min-h-screen flex items-center justify-center">
              <Card className="card-gradient p-12 text-center shadow-2xl border-0 backdrop-blur-sm fade-in-up">
                <div className="text-4xl md:text-6xl font-sans text-primary min-h-[200px] flex items-center justify-center text-balance">
                  {displayedText}
                  <span className="animate-pulse ml-2">|</span>
                </div>
              </Card>
            </div>
          )}

        {showSlideshow && !showFinal && (
          <div className="min-h-screen flex flex-col items-center justify-center space-y-8">
            <Card className="card-gradient p-8 shadow-2xl border-0 backdrop-blur-sm fade-in-up">
              <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto mb-6 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={photos[currentPhoto].src || "/placeholder.svg"}
                  alt={photos[currentPhoto].caption}
                  className="w-full h-full object-cover object-center transition-all duration-1000"
                />
              </div>
              <p className="text-2xl md:text-3xl font-sans text-center text-primary">{photos[currentPhoto].caption}</p>
            </Card>

            {slideshowComplete && (
              <div className="flex justify-center">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="lg"
                      className="text-4xl p-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 border-2 border-white/20 rounded-full"
                    >
                      💌
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl card-gradient border-0 p-0">
                    <DialogClose asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white rounded-full p-2"
                        onClick={handleMessageClose}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </DialogClose>
                    <div className="p-6 text-center">
                      <img
                        src="/letter-from-chetas.jpg"
                        alt="Handwritten birthday letter from Chetas"
                        className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        )}

        {showFinal && (
          <div className="min-h-screen flex items-center justify-center">
            <Card className="card-gradient p-12 text-center shadow-2xl border-0 backdrop-blur-sm fade-in-up">
              <h1 className="text-6xl md:text-8xl font-mono text-primary heartbeat-animation mb-8 text-balance">
                🎊 Happy Birthday Astha 🎊
              </h1>
              <p className="text-2xl md:text-3xl font-sans text-muted-foreground text-pretty mb-6">
                Hope your special day is filled with love, laughter, and all your favorite things! ✨
              </p>
              <p className="text-lg md:text-xl font-sans text-muted-foreground italic">
                A little gift for you 🎁 – Cheras
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
