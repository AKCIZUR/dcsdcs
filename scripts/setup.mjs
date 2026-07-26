#!/usr/bin/env node
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const nodeMajor = Number.parseInt(process.versions.node.split('.')[0] ?? '0', 10)
if (Number.isNaN(nodeMajor) || nodeMajor < 22) {
  console.error(`Node.js 22+ is required. Detected ${process.versions.node}.`)
  process.exit(1)
}

const ua = process.env.npm_config_user_agent ?? ''
const hasLockfile = existsSync('package-lock.json') || existsSync('pnpm-lock.yaml') || existsSync('yarn.lock') || existsSync('bun.lockb')

let command = 'npm install'
if (ua.includes('pnpm')) {
  command = hasLockfile ? 'pnpm install --frozen-lockfile' : 'pnpm install'
} else if (ua.includes('yarn')) {
  command = hasLockfile ? 'yarn install --frozen-lockfile' : 'yarn install'
} else if (ua.includes('bun')) {
  command = 'bun install'
} else if (hasLockfile) {
  command = 'npm ci'
}

console.log(`> ${command}`)
execSync(command, { stdio: 'inherit' })
