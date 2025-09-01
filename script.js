class PasswordGenerator {
  constructor() {
    this.initializeElements()
    this.setupEventListeners()
    this.characterSets = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
    }
  }

  initializeElements() {
    this.elements = {
      lengthSlider: document.getElementById("length"),
      lengthValue: document.getElementById("lengthValue"),
      quantity: document.getElementById("quantity"),
      uppercase: document.getElementById("uppercase"),
      lowercase: document.getElementById("lowercase"),
      numbers: document.getElementById("numbers"),
      symbols: document.getElementById("symbols"),
      startWithLetter: document.getElementById("startWithLetter"),
      noConsecutive: document.getElementById("noConsecutive"),
      generateBtn: document.getElementById("generateBtn"),
      output: document.getElementById("output"),
    }
  }

  setupEventListeners() {
    this.elements.lengthSlider.addEventListener("input", (e) => {
      this.elements.lengthValue.textContent = e.target.value
    })

    this.elements.generateBtn.addEventListener("click", () => {
      this.generatePasswords()
    })
    ;[this.elements.uppercase, this.elements.lowercase, this.elements.numbers, this.elements.symbols].forEach(
      (checkbox) => {
        checkbox.addEventListener("change", () => this.validateOptions())
      },
    )
  }

  validateOptions() {
    const hasSelection = [
      this.elements.uppercase,
      this.elements.lowercase,
      this.elements.numbers,
      this.elements.symbols,
    ].some((checkbox) => checkbox.checked)

    this.elements.generateBtn.disabled = !hasSelection

    if (!hasSelection) {
      this.elements.generateBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Selecciona al menos una opción'
    } else {
      this.elements.generateBtn.innerHTML = '<i class="fas fa-key"></i> Generar Contraseñas'
    }
  }

  getSelectedCharacters() {
    let chars = ""
    if (this.elements.uppercase.checked) chars += this.characterSets.uppercase
    if (this.elements.lowercase.checked) chars += this.characterSets.lowercase
    if (this.elements.numbers.checked) chars += this.characterSets.numbers
    if (this.elements.symbols.checked) chars += this.characterSets.symbols

    return chars
  }

  generateSecurePassword(length, availableChars) {
    let password = ""

    // Generate password character by character to ensure exact length
    for (let i = 0; i < length; i++) {
      const randomArray = new Uint32Array(1)
      crypto.getRandomValues(randomArray)
      password += availableChars[randomArray[0] % availableChars.length]
    }

    // Apply start with letter constraint
    if (this.elements.startWithLetter.checked) {
      const letters = this.characterSets.uppercase + this.characterSets.lowercase
      if (letters && !letters.includes(password[0])) {
        const letterArray = new Uint32Array(1)
        crypto.getRandomValues(letterArray)
        password = letters[letterArray[0] % letters.length] + password.slice(1)
      }
    }

    // Apply no consecutive characters constraint
    if (this.elements.noConsecutive.checked) {
      password = this.removeConsecutiveChars(password, availableChars)
    }

    return password
  }

  removeConsecutiveChars(password, availableChars) {
    let result = password[0] || ""

    for (let i = 1; i < password.length; i++) {
      if (password[i] === password[i - 1]) {
        let newChar
        let attempts = 0
        do {
          const randomArray = new Uint32Array(1)
          crypto.getRandomValues(randomArray)
          newChar = availableChars[randomArray[0] % availableChars.length]
          attempts++
        } while (newChar === password[i - 1] && availableChars.length > 1 && attempts < 10)
        result += newChar
      } else {
        result += password[i]
      }
    }

    return result
  }

  ensureComplexity(password, length) {
    const requirements = []
    if (this.elements.uppercase.checked) requirements.push(this.characterSets.uppercase)
    if (this.elements.lowercase.checked) requirements.push(this.characterSets.lowercase)
    if (this.elements.numbers.checked) requirements.push(this.characterSets.numbers)
    if (this.elements.symbols.checked) requirements.push(this.characterSets.symbols)

    for (const charSet of requirements) {
      if (!password.split("").some((char) => charSet.includes(char))) {
        return false
      }
    }
    return true
  }

  calculateStrength(password) {
    let score = 0
    const feedback = []

    if (password.length >= 12) score += 25
    else if (password.length >= 8) score += 15
    else feedback.push("Muy corta")

    if (/[a-z]/.test(password)) score += 15
    if (/[A-Z]/.test(password)) score += 15
    if (/[0-9]/.test(password)) score += 15
    if (/[^a-zA-Z0-9]/.test(password)) score += 20

    if (password.length >= 16) score += 10

    let level = "Débil"
    let className = "strength-weak"

    if (score >= 85) {
      level = "Muy Fuerte"
      className = "strength-strong"
    } else if (score >= 70) {
      level = "Fuerte"
      className = "strength-good"
    } else if (score >= 50) {
      level = "Moderada"
      className = "strength-fair"
    }

    return { score, level, className }
  }

  async copyToClipboard(text, button) {
    try {
      await navigator.clipboard.writeText(text)
      const originalText = button.innerHTML
      button.innerHTML = '<i class="fas fa-check"></i> Copiado'
      button.classList.add("copied")

      setTimeout(() => {
        button.innerHTML = originalText
        button.classList.remove("copied")
      }, 2000)
    } catch (err) {
      const textArea = document.createElement("textarea")
      textArea.value = text
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)

      button.innerHTML = '<i class="fas fa-check"></i> Copiado'
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-copy"></i> Copiar'
      }, 2000)
    }
  }

  generatePasswords() {
    const length = Number.parseInt(this.elements.lengthSlider.value)
    const quantity = Number.parseInt(this.elements.quantity.value)
    const availableChars = this.getSelectedCharacters()

    if (!availableChars) {
      alert("Por favor, selecciona al menos un tipo de carácter.")
      return
    }

    this.elements.generateBtn.innerHTML = '<div class="loading"></div> Generando...'
    this.elements.generateBtn.disabled = true
    this.elements.output.innerHTML = ""

    setTimeout(() => {
      const passwords = []
      let attempts = 0
      const maxAttempts = quantity * 100

      while (passwords.length < quantity && attempts < maxAttempts) {
        attempts++
        const password = this.generateSecurePassword(length, availableChars)

        if (this.ensureComplexity(password, length)) {
          passwords.push(password)
        }
      }

      this.displayPasswords(passwords)

      this.elements.generateBtn.innerHTML = '<i class="fas fa-key"></i> Generar Contraseñas'
      this.elements.generateBtn.disabled = false
    }, 500)
  }

  displayPasswords(passwords) {
    this.elements.output.innerHTML = ""

    passwords.forEach((password, index) => {
      const strength = this.calculateStrength(password)

      const passwordItem = document.createElement("div")
      passwordItem.className = "password-item"

      passwordItem.innerHTML = `
                <div class="password-header">
                    <span class="password-number">Contraseña ${index + 1}</span>
                    <button class="copy-btn" onclick="generator.copyToClipboard('${password}', this)">
                        <i class="fas fa-copy"></i> Copiar
                    </button>
                </div>
                <div class="password-display">${password}</div>
                <div class="strength-indicator">
                    <span>Fortaleza:</span>
                    <div class="strength-bar">
                        <div class="strength-fill ${strength.className}"></div>
                    </div>
                    <span><strong>${strength.level}</strong></span>
                </div>
            `

      this.elements.output.appendChild(passwordItem)
    })

    this.elements.output.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.generator = new PasswordGenerator()
})
