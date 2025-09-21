const mineflayer = require('mineflayer');
const Movements = require('mineflayer-pathfinder').Movements;
const pathfinder = require('mineflayer-pathfinder').pathfinder;
const { GoalBlock } = require('mineflayer-pathfinder').goals;

const config = require('./settings.json');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Bot is running')
});

app.listen(3000, () => {
  console.log('web server started on port 3000');
});

function createBot() {
   console.log('\x1b[36m[AfkBot] Connecting to server...', '\x1b[0m');
   
   const bot = mineflayer.createBot({
      username: config['bot-account']['username'],
      auth: config['bot-account']['type'],
      host: config.server.ip,
      version: config.server.version,
   });

   bot.loadPlugin(pathfinder);

   bot.once('spawn', () => {
      console.log('\x1b[33m[AfkBot] ✅ Bot successfully joined the server!', '\x1b[0m');
      
      const mcData = require('minecraft-data')(bot.version);
      const defaultMove = new Movements(bot, mcData);
      bot.settings.colorsEnabled = false;

      // Auto-authentication for servers that require it
      if (config.utils['auto-auth'].enabled) {
         console.log('[INFO] Auto-authentication enabled');
         var password = config.utils['auto-auth'].password;
         setTimeout(() => {
            bot.chat(`/register ${password} ${password}`);
            bot.chat(`/login ${password}`);
         }, 1000);
      }

      // Enhanced anti-AFK system
      if (config.utils['anti-afk'].enabled) {
         console.log('[INFO] Anti-AFK system activated');
         
         let actions = ['jump', 'left', 'right', 'forward', 'back'];
         let currentAction = 0;
         
         setInterval(() => {
            // Stop all actions
            actions.forEach(action => bot.setControlState(action, false));
            bot.setControlState('sneak', false);
            
            // Perform current action briefly
            bot.setControlState(actions[currentAction], true);
            
            setTimeout(() => {
               bot.setControlState(actions[currentAction], false);
            }, 300);
            
            // Next action
            currentAction = (currentAction + 1) % actions.length;
            
            // Random sneak
            if (config.utils['anti-afk'].sneak && Math.random() > 0.7) {
               bot.setControlState('sneak', true);
               setTimeout(() => bot.setControlState('sneak', false), 400);
            }
            
         }, 3000); // Every 3 seconds
         
         // Random look around
         setInterval(() => {
            if (bot.entity) {
               const yaw = bot.entity.yaw + (Math.random() - 0.5) * 0.8;
               const pitch = bot.entity.pitch + (Math.random() - 0.5) * 0.4;
               bot.look(yaw, pitch);
            }
         }, 7000);
      }

      // Move to position if enabled
      if (config.position.enabled) {
         const pos = config.position;
         console.log(`[INFO] Moving to position (${pos.x}, ${pos.y}, ${pos.z})`);
         bot.pathfinder.setMovements(defaultMove);
         bot.pathfinder.setGoal(new GoalBlock(pos.x, pos.y, pos.z));
      }
   });

   bot.on('chat', (username, message) => {
      if (config.utils['chat-log']) {
         console.log(`[Chat] <${username}> ${message}`);
      }
   });

   bot.on('death', () => {
      console.log('\x1b[33m[AfkBot] Bot died and respawned', '\x1b[0m');
   });

   bot.on('kicked', (reason) => {
      console.log('\x1b[31m[AfkBot] Kicked:', JSON.stringify(reason), '\x1b[0m');
      if (config.utils['auto-reconnect']) {
         setTimeout(() => {
            console.log('\x1b[36m[AfkBot] Reconnecting...', '\x1b[0m');
            createBot();
         }, config.utils['auto-reconnect-delay']);
      }
   });

   bot.on('end', () => {
      console.log('\x1b[31m[AfkBot] Connection ended', '\x1b[0m');
      if (config.utils['auto-reconnect']) {
         setTimeout(() => {
            console.log('\x1b[36m[AfkBot] Reconnecting...', '\x1b[0m');
            createBot();
         }, config.utils['auto-reconnect-delay']);
      }
   });

   bot.on('error', (err) => {
      console.log('\x1b[31m[ERROR]', err.message, '\x1b[0m');
   });
}

createBot();