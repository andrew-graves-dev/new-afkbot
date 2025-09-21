# Minecraft AFK Bot

## Overview

This project is a Minecraft AFK (Away From Keyboard) bot built using Node.js and the Mineflayer library. The bot automatically connects to Minecraft servers and performs basic actions to prevent being kicked for inactivity. It includes features like auto-authentication, anti-AFK movements, chat messaging, and automatic reconnection. The application also runs a simple Express web server to indicate the bot's status.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Bot Architecture
- **Core Framework**: Built on Mineflayer, a JavaScript library for creating Minecraft bots
- **Pathfinding System**: Uses mineflayer-pathfinder plugin for bot movement and navigation
- **Configuration-Driven**: All bot settings are externalized in a JSON configuration file
- **Modular Features**: Each bot capability (auth, anti-AFK, chat) is implemented as a toggleable module

### Application Structure
- **Single Entry Point**: `index.js` serves as the main application file containing bot logic
- **Configuration Management**: `settings.json` contains all configurable parameters including server details, bot credentials, and feature toggles
- **Web Interface**: Simple Express server provides basic status endpoint

### Key Features
- **Auto-Authentication**: Configurable automatic login/registration for servers requiring authentication
- **Anti-AFK System**: Prevents server kicks through periodic actions like sneaking
- **Chat Automation**: Optional automated chat messages with configurable intervals
- **Auto-Reconnection**: Automatic reconnection logic with configurable delays
- **Position Management**: Optional spawn positioning system

### Design Patterns
- **Configuration-First**: All behavior controlled through external JSON configuration
- **Event-Driven**: Bot responds to Minecraft server events (spawn, chat, disconnect)
- **Plugin Architecture**: Leverages Mineflayer's plugin system for extended functionality

## External Dependencies

### Core Libraries
- **mineflayer**: Primary Minecraft bot framework for server connection and interaction
- **mineflayer-pathfinder**: Plugin providing advanced movement and pathfinding capabilities
- **minecraft-data**: Provides version-specific Minecraft protocol and data information
- **express**: Lightweight web server framework for status endpoints

### Authentication Services
- **@azure/msal-node**: Microsoft Authentication Library for potential premium account authentication
- **jsonwebtoken**: JWT token handling for authentication workflows

### Server Integration
- **Minecraft Servers**: Connects to any Minecraft server supporting the configured protocol version
- **Aternos Integration**: Default configuration targets Aternos hosting service
- **Authentication Systems**: Supports both offline and online (premium) Minecraft authentication modes