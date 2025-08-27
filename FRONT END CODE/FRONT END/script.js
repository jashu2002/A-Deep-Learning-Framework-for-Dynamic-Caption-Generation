document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const uploadArea = document.getElementById("upload-area")
  const fileInput = document.getElementById("file-input")
  const previewContainer = document.getElementById("preview-container")
  const previewImage = document.getElementById("preview-image")
  const changeImgBtn = document.getElementById("change-img-btn")
  const generateBtn = document.getElementById("generate-btn")
  const resultsSection = document.getElementById("results-section")
  const loadingIndicator = document.getElementById("loading-indicator")
  const resultsContainer = document.getElementById("results-container")
  const primaryCaption = document.getElementById("primary-caption")
  const alternativeCaptions = document.getElementById("alternative-captions")
  const confidenceFill = document.getElementById("confidence-fill")
  const confidenceValue = document.getElementById("confidence-value")
  const bleu1 = document.getElementById("bleu1")

  // Sample captions for demonstration
  const sampleCaptions = [
    "A person riding a surfboard on a large wave in the ocean.",
    "A surfer catching a wave on a sunny day at the beach.",
    "A man in a wetsuit surfing on blue ocean water.",
    "A professional surfer riding a massive wave during daytime.",
    "Person in black wetsuit balancing on a surfboard on a blue wave.",
  ]

  // Event Listeners
  uploadArea.addEventListener("click", () => fileInput.click())
  changeImgBtn.addEventListener("click", () => fileInput.click())

  // Handle file selection
  fileInput.addEventListener("change", handleFileSelect)

  // Handle drag and drop
  uploadArea.addEventListener("dragover", handleDragOver)
  uploadArea.addEventListener("dragleave", handleDragLeave)
  uploadArea.addEventListener("drop", handleDrop)

  // Generate caption button
  generateBtn.addEventListener("click", generateCaption)

  // Copy button functionality
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-copy") || e.target.closest(".btn-copy")) {
      const button = e.target.classList.contains("btn-copy") ? e.target : e.target.closest(".btn-copy")
      const captionType = button.getAttribute("data-caption")
      let textToCopy

      if (captionType === "primary") {
        textToCopy = primaryCaption.textContent
      } else {
        const captionElement = button.closest(".alternative-card").querySelector("p")
        textToCopy = captionElement.textContent
      }

      copyToClipboard(textToCopy)
      showCopyFeedback(button)
    }
  })

  // Initialize neural network animation
  initNeuralNetworkAnimation()

  // Functions
  function handleFileSelect(e) {
    const file = e.target.files[0]
    if (file && isImageFile(file)) {
      displayImagePreview(file)
    } else {
      alert("Please select a valid image file (JPEG, PNG, GIF)")
    }
  }

  function handleDragOver(e) {
    e.preventDefault()
    uploadArea.classList.add("drag-over")
  }

  function handleDragLeave(e) {
    e.preventDefault()
    uploadArea.classList.remove("drag-over")
  }

  function handleDrop(e) {
    e.preventDefault()
    uploadArea.classList.remove("drag-over")

    const file = e.dataTransfer.files[0]
    if (file && isImageFile(file)) {
      fileInput.files = e.dataTransfer.files
      displayImagePreview(file)
    } else {
      alert("Please drop a valid image file (JPEG, PNG, GIF)")
    }
  }

  function isImageFile(file) {
    const acceptedImageTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg"]
    return file && acceptedImageTypes.includes(file.type)
  }

  function displayImagePreview(file) {
    const reader = new FileReader()

    reader.onload = (e) => {
      previewImage.src = e.target.result
      uploadArea.hidden = true
      previewContainer.hidden = false
      resultsSection.hidden = true
    }

    reader.readAsDataURL(file)
  }

  function generateCaption() {
    // Show loading state
    resultsSection.hidden = false
    loadingIndicator.hidden = false
    resultsContainer.hidden = true

    // Simulate API call delay
    setTimeout(() => {
      // Hide loading, show results
      loadingIndicator.hidden = true
      resultsContainer.hidden = false

      // Set primary caption
      primaryCaption.textContent = sampleCaptions[0]

      // Generate alternative captions
      alternativeCaptions.innerHTML = ""
      for (let i = 1; i < sampleCaptions.length; i++) {
        const captionItem = document.createElement("div")
        captionItem.className = "alternative-card"

        const captionText = document.createElement("p")
        captionText.textContent = sampleCaptions[i]

        const captionActions = document.createElement("div")
        captionActions.className = "card-actions"

        const copyBtn = document.createElement("button")
        copyBtn.className = "btn-copy"
        copyBtn.setAttribute("data-caption", "alternative")

        const copyIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg")
        copyIcon.setAttribute("viewBox", "0 0 24 24")
        copyIcon.setAttribute("fill", "none")
        copyIcon.innerHTML = `
                    <path d="M8 4V16C8 17.1046 8.89543 18 10 18H18C19.1046 18 20 17.1046 20 16V7.41421C20 6.88378 19.7893 6.37507 19.4142 6L16 2.58579C15.6249 2.21071 15.1162 2 14.5858 2H10C8.89543 2 8 2.89543 8 4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M16 2V6C16 7.10457 16.8954 8 18 8H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4 8V20C4 21.1046 4.89543 22 6 22H14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                `

        const copyText = document.createTextNode("Copy")

        copyBtn.appendChild(copyIcon)
        copyBtn.appendChild(copyText)

        captionActions.appendChild(copyBtn)
        captionItem.appendChild(captionText)
        captionItem.appendChild(captionActions)

        alternativeCaptions.appendChild(captionItem)
      }

      // Set random confidence score between 85-95%
      const randomConfidence = Math.floor(Math.random() * 11) + 85
      confidenceFill.style.width = `${randomConfidence}%`
      confidenceValue.textContent = `${randomConfidence}%`

      // Scroll to results
      resultsSection.scrollIntoView({ behavior: "smooth" })
    }, 3000)
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).catch((err) => {
      console.error("Could not copy text: ", err)
    })
  }

  function showCopyFeedback(button) {
    const originalHTML = button.innerHTML
    button.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Copied!
        `
    button.style.backgroundColor = "var(--success)"
    button.style.color = "white"
    button.style.borderColor = "var(--success)"

    setTimeout(() => {
      button.innerHTML = originalHTML
      button.style.backgroundColor = ""
      button.style.color = ""
      button.style.borderColor = ""
    }, 2000)
  }

  function initNeuralNetworkAnimation() {
    const connections = document.querySelector(".connections")
    const inputLayer = document.querySelectorAll(".input-layer .node")
    const hiddenLayer = document.querySelectorAll(".hidden-layer .node")
    const outputLayer = document.querySelectorAll(".output-layer .node")

    // Create SVG element for connections
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
    svg.setAttribute("width", "100%")
    svg.setAttribute("height", "100%")
    connections.appendChild(svg)

    // Draw connections between layers
    inputLayer.forEach((inputNode) => {
      hiddenLayer.forEach((hiddenNode) => {
        drawConnection(svg, inputNode, hiddenNode)
      })
    })

    hiddenLayer.forEach((hiddenNode) => {
      outputLayer.forEach((outputNode) => {
        drawConnection(svg, hiddenNode, outputNode)
      })
    })

    // Animate nodes
    animateNodes(inputLayer)
    setTimeout(() => animateNodes(hiddenLayer), 300)
    setTimeout(() => animateNodes(outputLayer), 600)
  }

  function drawConnection(svg, fromNode, toNode) {
    const fromRect = fromNode.getBoundingClientRect()
    const toRect = toNode.getBoundingClientRect()
    const connectionsRect = svg.parentElement.getBoundingClientRect()

    const fromX = fromRect.left + fromRect.width / 2 - connectionsRect.left
    const fromY = fromRect.top + fromRect.height / 2 - connectionsRect.top
    const toX = toRect.left + toRect.width / 2 - connectionsRect.left
    const toY = toRect.top + toRect.height / 2 - connectionsRect.top

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line")
    line.setAttribute("x1", fromX)
    line.setAttribute("y1", fromY)
    line.setAttribute("x2", toX)
    line.setAttribute("y2", toY)
    line.setAttribute("stroke", "rgba(110, 86, 207, 0.2)")
    line.setAttribute("stroke-width", "1")

    svg.appendChild(line)

    // Animate connection
    setTimeout(() => {
      animateConnection(line)
    }, Math.random() * 1000)
  }

  function animateConnection(line) {
    const animationDuration = 1500 + Math.random() * 1000

    line.innerHTML = `
            <animate attributeName="stroke-opacity" 
                     values="0.2;0.8;0.2" 
                     dur="${animationDuration}ms" 
                     repeatCount="indefinite" />
        `
  }

  function animateNodes(nodes) {
    nodes.forEach((node) => {
      node.style.transform = "scale(0)"
      node.style.transition = "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"

      setTimeout(() => {
        node.style.transform = "scale(1)"
      }, 100)
    })
  }
})

