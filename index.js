const TelegramBot = require('node-telegram-bot-api');

const token = '8419929169:AAEfwBoIIWDsIMU_JspTje9nJBmAFM23m6c'

const bot = new TelegramBot(token, {polling : true})
bot.setMyCommands([
  {
    command : '/start',
    description : "Botga start berish"
  },
  {
    command : '/info',
    description : "bot xaqida to'liq informatsiya olasiz"
  }
])

bot.on("message", async (msg)=>{  
    const text = msg.text
    const chatId  = msg.chat.id
  
    if(text === "/start"){
    await bot.sendPhoto(chatId, 'https://i.pinimg.com/236x/06/b4/cb/06b4cb275185e977e785a8d5e8ca3809.jpg')
      bot.sendMessage(chatId, "salom bolalar")
    }
    if(text == "/info"){
      return bot.sendMessage(chatId, "Sizga qanday yordam kere")
    }
    bot.sendMessage(chatId, "Uzur sizni tushunmadim")
  })