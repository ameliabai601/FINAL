const Tarot = {

  cards: [
    { id: 0,  roman: "0",     name: "The Fool",          line: "Like booking a flight before knowing why.",                                             image: "The Fool.jpg" },
    { id: 1,  roman: "I",     name: "The Magician",       line: "Like making a great meal from whatever was left in the fridge.",                        image: "The Magician.jpg" },
    { id: 2,  roman: "II",    name: "The High Priestess", line: "Like knowing something feels wrong, but not saying it yet.",                            image: "The High Priestess.jpg" },
    { id: 3,  roman: "III",   name: "The Empress",        line: "Like washing your sheets on a sunny Sunday afternoon.",                                 image: "The Empress.jpg" },
    { id: 4,  roman: "IV",    name: "The Emperor",        line: "Like cleaning your desk and suddenly feeling in control again.",                         image: "The Emperor.jpg" },
    { id: 5,  roman: "V",     name: "The Hierophant",     line: "Like calling your mom and having the problem solved in three seconds.",                  image: "The Hierophant.jpg" },
    { id: 6,  roman: "VI",    name: "The Lovers",         line: "Like standing between two coffee shops and knowing the choice means more than coffee.",  image: "The Lovers.jpg" },
    { id: 7,  roman: "VII",   name: "The Chariot",        line: "Like catching the subway just before the doors close.",                                  image: "The Chariot.jpg" },
    { id: 8,  roman: "VIII",  name: "Strength",           line: "Like not replying to the message that annoyed you.",                                     image: "Strength.jpg" },
    { id: 9,  roman: "IX",    name: "The Hermit",         line: "Like cancelling every plan and walking home alone with headphones on.",                  image: "The Hermit.jpg" },
    { id: 10, roman: "X",     name: "Wheel of Fortune",   line: "Like going out for coffee and meeting someone who changes your day.",                    image: "Wheel of Fortune.jpg" },
    { id: 11, roman: "XI",    name: "Justice",            line: "Like the deadline finally arriving for the assignment you ignored for three weeks.",      image: "Justice.jpg" },
    { id: 12, roman: "XII",   name: "The Hanged Man",     line: "Like watching a page load and realizing all you can do is wait.",                       image: "The Hanged Man.jpg" },
    { id: 13, roman: "XIII",  name: "Death",              line: "Like deleting the chat you knew you needed to let go of.",                               image: "Death.jpg" },
    { id: 14, roman: "XIV",   name: "Temperance",         line: "Like coffee with the milk ratio exactly right.",                                         image: "Temperance.jpg" },
    { id: 15, roman: "XV",    name: "The Devil",          line: "Like scrolling at 2 a.m. when you know you should sleep.",                               image: "The Devil.jpg" },
    { id: 16, roman: "XVI",   name: "The Tower",          line: "Like finishing your essay and realizing it never saved.",                                 image: "The Tower.jpg" },
    { id: 17, roman: "XVII",  name: "The Star",           line: "Like seeing sunrise after staying up all night and feeling okay again.",                  image: "The Star.jpg" },
    { id: 18, roman: "XVIII", name: "The Moon",           line: "Like overthinking everything at midnight, then laughing about it the next morning.",      image: "The Moon.jpg" },
    { id: 19, roman: "XIX",   name: "The Sun",            line: "Like stepping outside after a shower in clean clothes.",                                  image: "The Sun.jpg" },
    { id: 20, roman: "XX",    name: "Judgement",          line: "Like seeing that email and knowing you have to answer now.",                              image: "Judgement.jpg" },
    { id: 21, roman: "XXI",   name: "The World",          line: "Like submitting your last assignment and leaving the library.",                           image: "The World.jpg" }
  ],

  // 根据 id 获取一张牌
  // 例如：Tarot.getCard(0) 返回 The Fool
  getCard: function(id) {
    return this.cards.find(c => c.id === id);
  },

  // 随机抽一张牌
  // 例如：Tarot.getRandom() 返回随机一张
  getRandom: function() {
    const index = Math.floor(Math.random() * this.cards.length);
    return this.cards[index];
  },

  // 把所有牌打乱顺序并返回
  // 例如：Tarot.shuffle() 返回打乱后的数组
  shuffle: function() {
    return [...this.cards].sort(() => Math.random() - 0.5);
  },

  // 获取所有牌
  // 例如：Tarot.getAll() 返回全部22张
  getAll: function() {
    return this.cards;
  }

};