import React, { useState, useEffect } from 'react'

const TypingEffect = () => {
  const words = [
    'Full Stack Developer',
    'UI/UX Designer',
    'Problem Solver',
    'Tech Innovator',
    'Code Enthusiast'
  ]
  
  const [currentWord, setCurrentWord] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[currentWord]
    let timer

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(word.substring(0, displayText.length - 1))
        if (displayText.length === 0) {
          setIsDeleting(false)
          setCurrentWord((currentWord + 1) % words.length)
        }
      }, 50)
    } else {
      timer = setTimeout(() => {
        setDisplayText(word.substring(0, displayText.length + 1))
        if (displayText.length === word.length) {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      }, 100)
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentWord, words])

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default TypingEffect