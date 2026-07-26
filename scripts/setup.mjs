#!/usr/bin/env node
import { execSync } from 'node:child_process'

const nodeMajor = Number.parseInt(process.versions.node.split('.')[0] ?? '0', 10)
if (Number.isNaN(nodeMajor) || nodeMajor < 22) {
  console.error(`Node.js 22+ is required. Detected ${process.versions.node}.`)
  process.exit(1)
}

const ua = process.env.npm_config_user_agent ?? ''
let command = 'npm install'

if (ua.includes('pnpm')) {
  command = 'pnpm install'
} else if (ua.includes('yarn')) {
  command = 'yarn install'
} else if (ua.includes('bun')) {
  command = 'bun install'
}

console.log(`> ${command}`)
execSync(command, { stdio: 'inherit' })
