#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Ensure code.js is always copied after build
const sourceCode = path.join(__dirname, '../figma/code.js')
const destCode = path.join(__dirname, '../dist/code.js')

try {
    // Create dist directory if it doesn't exist
    const distDir = path.dirname(destCode)
    if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir, { recursive: true })
    }

    // Copy code.js
    fs.copyFileSync(sourceCode, destCode)
    console.log('✓ code.js copied to dist/')
} catch (error) {
    console.error('Failed to copy code.js:', error)
    process.exit(1)
}
