// =====================================================================
// PROMPTS
// Placeholders:  {player} = another random player
//                {girl}   = another girl playing  (falls back to anyone)
//                {boy}    = another boy playing   (falls back to anyone)
//
// "targeted" = about the people playing (uses a placeholder or says "here")
// "general"  = normal questions about your life
// The game picks 80% targeted, 20% general (see TARGET_RATIO).
// =====================================================================
const TARGET_RATIO = 0.8;

const CATEGORIES = [
  { id: "chill",   emoji: "😊", name: "Chill",   desc: "Safe for anyone" },
  { id: "party",   emoji: "🎉", name: "Party",   desc: "Loud and silly" },
  { id: "spicy",   emoji: "🌶️", name: "Spicy",   desc: "18+ flirty" },
  { id: "couples", emoji: "💞", name: "Couples", desc: "For two" },
  { id: "extreme", emoji: "🔥", name: "24+",     desc: "Extra spicy", adult: true },
];

const PROMPTS = {
  chill: {
    targeted: {
      truth: [
        "What was your first impression of {player}? Be honest.",
        "What's one thing {player} does that always makes you laugh?",
        "If you had to swap lives with {player} for a week, what would you do first?",
        "Who here would you call first if you got arrested?",
        "Who here is the worst at keeping secrets?",
        "What's the nicest thing {player} has ever done for you?",
        "Who here would survive the longest in a horror movie?",
        "What's something you've always wanted to ask {player}?",
        "Who here do you think will be famous one day? Why?",
        "Which person here texts the most annoying way?",
        "What's a habit of {player} you secretly copied?",
        "Who here would you take on a trip around the world?",
        "What's one thing you would change about {player}'s style?",
        "Who here is most likely to cry at a movie?",
        "If {player} was an animal, what would they be and why?",
        "Who here gives the best advice?",
      ],
      dare: [
        "Do your best impression of {player} until someone guesses who it is.",
        "Let {player} draw something on your hand with a pen.",
        "Give {player} a 10-second compliment without stopping.",
        "Let {player} give you a new nickname for the rest of the game.",
        "Copy everything {player} does until your next turn.",
        "Let {player} choose a song and you sing the chorus.",
        "Swap seats with {player} for the rest of the round.",
        "Let {player} style your hair however they want.",
        "Describe {player} using only 3 emojis, then show them.",
        "Arm wrestle {player}. Loser does 5 squats.",
        "Let {player} pick a funny face. Hold it for 15 seconds.",
        "Let {player} take an ugly selfie with your phone.",
        "Do a 20-second interview with {player} like a TV reporter.",
        "Tell {player} a joke. If they don't laugh, do 10 jumping jacks.",
        "Have a staring contest with {player}. If you lose, do another dare.",
        "Let {player} write a word on your forehead (with a washable pen or sticky note).",
      ],
    },
    general: {
      truth: [
        "What's the most embarrassing thing you've done in school or at work?",
        "What's a weird habit you have that nobody knows about?",
        "What's the last lie you told?",
        "What's your most useless talent?",
        "What was your worst haircut ever?",
        "What's a food you pretend to like but actually hate?",
        "What's the cringiest thing in your search history?",
        "What's the dumbest way you've hurt yourself?",
      ],
      dare: [
        "Talk in an accent until your next turn.",
        "Do 10 squats right now.",
        "Show the last photo in your camera roll.",
        "Speak only in questions until your next turn.",
        "Try to lick your elbow.",
        "Hold a plank for 30 seconds.",
        "Balance a spoon on your nose for 10 seconds.",
        "Do a dramatic slow-motion walk across the room.",
      ],
    },
  },

  party: {
    targeted: {
      truth: [
        "Rank everyone here from funniest to least funny.",
        "Who here would you least want to be stuck on an island with?",
        "What's the worst thing you've ever said about someone here?",
        "What's one thing you'd change about {player}?",
        "Who here do you think has the most secrets?",
        "Have you ever been jealous of {player}? Why?",
        "Who here would you trust with your phone unlocked for a day?",
        "Who here is the biggest drama queen or king?",
        "What's the craziest thing you've done with {player}?",
        "Who here would you never let plan your birthday?",
        "Who here do you think has stalked an ex the most?",
        "If you had to delete one person here from your contacts, who?",
        "Who here would be the worst roommate? Explain.",
        "What rumour have you heard about {player}?",
        "Who here would you pick to help you hide a secret?",
        "Who here is most likely to get kicked out of a party?",
      ],
      dare: [
        "Let {player} post a story on your social media (nothing mean).",
        "Let {player} go through your camera roll for 15 seconds.",
        "Let {player} read your last sent text out loud.",
        "Swap one item of clothing with {player} until the next round.",
        "Freestyle rap about {player} for 20 seconds.",
        "Let {player} send one emoji to anyone in your chats.",
        "Do a slow dance with {player} with no music.",
        "Let {player} control your phone's camera and post the result in the group chat.",
        "Give {player} a piggyback ride around the room.",
        "Let {player} choose what you eat or drink next (safe and edible).",
        "Act out {player}'s morning routine.",
        "Let everyone vote: you do the next dare {player} picks for you.",
        "Serenade {player} with any love song.",
        "Let {player} change your phone wallpaper for 24 hours.",
        "Do your best TikTok dance with {player}.",
        "Let {player} write your next Instagram/WhatsApp status.",
      ],
    },
    general: {
      truth: [
        "What's the craziest thing you've done at a party?",
        "Have you ever ghosted someone? Why?",
        "What's a secret you've never told your parents?",
        "What's the most money you've wasted on something stupid?",
        "What's the weirdest DM you've ever received?",
        "Which app do you waste the most time on? Show your screen time.",
      ],
      dare: [
        "Text the 5th person in your contacts 'I know what you did'.",
        "Dance with no music for 30 seconds.",
        "Call a friend and sing them happy birthday.",
        "Do your best runway walk across the room.",
        "Pretend to be a waiter and take everyone's order in a fancy voice.",
        "Read your last sent text out loud.",
      ],
    },
  },

  spicy: {
    targeted: {
      truth: [
        "Who here do you find the most attractive?",
        "Who here would you go on a date with?",
        "Rate {player}'s style out of 10. Be honest.",
        "Have you ever had a crush on someone here?",
        "What's the most attractive thing about {boy}?",
        "What's the most attractive thing about {girl}?",
        "Who here would be the best kisser? Guess.",
        "Who here would you want to be stuck in a lift with?",
        "If you had to marry someone here, who?",
        "Who here flirts the most?",
        "What would your perfect date with {player} look like?",
        "Who here has the best smile?",
        "Who here is most likely to have a secret relationship?",
        "Would you rather date {player} or {player}? Explain.",
      ],
      dare: [
        "Give {player} your best pickup line.",
        "Whisper something nice into {player}'s ear.",
        "Slow dance with {player} for 30 seconds.",
        "Hold eye contact with {player} for 15 seconds without laughing.",
        "Hold hands with {player} until your next turn.",
        "Describe {player} in the most romantic way you can.",
        "Give {player} a 20-second shoulder massage.",
        "Act out a dramatic love confession to {player}.",
        "Let {girl} do your makeup in 60 seconds.",
        "Let {boy} pick a song and dance to it for him.",
        "Sit on {player}'s lap for one round (only if they say yes).",
        "Give {player} a kiss on the cheek (only if they say yes).",
        "Let {player} read your last 3 messages with your crush.",
        "Write a flirty text to {player} and send it.",
      ],
    },
    general: {
      truth: [
        "What's the most romantic thing you've ever done?",
        "What's your biggest turn-off?",
        "What's the boldest move you've made on someone?",
        "Have you ever sent a flirty text to the wrong person?",
        "What's your most embarrassing date story?",
      ],
      dare: [
        "Do your most flirty wink at everyone in the room.",
        "Let the group pick an emoji to send to your crush.",
        "Show the last person you texted 'goodnight'.",
        "Do your best runway walk like you're on a date.",
      ],
    },
  },

  couples: {
    targeted: {
      truth: [
        "What was your first impression of {player}?",
        "When did you know you liked {player}?",
        "What's one thing {player} does that annoys you?",
        "What's your favourite memory with {player}?",
        "What's something you've never told {player}?",
        "What's {player}'s most attractive habit?",
        "What's one thing you want to try together with {player}?",
        "What's the cutest thing {player} has ever done?",
        "When did you feel the most loved by {player}?",
        "What song reminds you of {player}?",
        "What would you change about your dates with {player}?",
        "What's one thing {player} does better than you?",
      ],
      dare: [
        "Give {player} a 1-minute massage.",
        "Recreate your first conversation with {player}.",
        "Write a 4-line poem about {player} and read it out.",
        "Let {player} change your phone wallpaper.",
        "Feed {player} a snack without using your hands.",
        "Say three things you love about {player} without stopping.",
        "Slow dance with {player} to a song they choose.",
        "Do an impression of {player}.",
        "Plan your next date with {player} in 60 seconds, out loud.",
        "Hold eye contact with {player} for 30 seconds without laughing.",
        "Let {player} draw a tiny tattoo on you with a pen.",
        "Send {player} a voice message about why you like them, then play it.",
      ],
    },
    general: {
      truth: [
        "What's your love language?",
        "What's your idea of a perfect lazy Sunday?",
        "What's the most romantic movie you've seen?",
      ],
      dare: [
        "Show the last photo you took of the two of you.",
        "Sing a love song for 15 seconds.",
        "Do 10 pushups (or squats) to show off.",
      ],
    },
  },
};

// 24+ : extra spicy. Anything physical needs a YES from the other person.
PROMPTS.extreme = {
  targeted: {
    truth: [
      "Who here would you hook up with if nobody would ever find out?",
      "Rate {player}'s body out of 10. No lying.",
      "What's the dirtiest thought you've had about someone here?",
      "Who here do you think is the wildest in bed?",
      "If you had to spend one night with {player} or {player}, who and why?",
      "What would you do with {girl} if you were alone for an hour?",
      "What would you do with {boy} if you were alone for an hour?",
      "Who here has the sexiest voice?",
      "Have you ever thought about kissing someone here? Who?",
      "Which part of {player}'s body do you look at the most?",
      "Who here would you send a spicy pic to?",
      "Describe your type, then say who here is closest to it.",
      "What would you want {player} to whisper to you?",
      "Who here is most likely to have done something in public?",
      "If {player} asked you out tonight, what would you say?",
      "Who here would you let read all your DMs with your crush?",
    ],
    dare: [
      "Kiss {player} anywhere they choose (only if they say yes).",
      "Sit on {player}'s lap until your next turn (only if they say yes).",
      "Let {player} give you a hickey… or a sticker on your neck, your choice.",
      "Whisper the spiciest thing you can think of into {player}'s ear.",
      "Give {player} a 1-minute massage wherever they choose (only if they say yes).",
      "Do your sexiest dance for {player} for 30 seconds.",
      "Let {girl} take off one item of your clothing (only if you both say yes).",
      "Let {boy} take off one item of your clothing (only if you both say yes).",
      "Lick something sweet off {player}'s finger (only if they say yes).",
      "Kiss {player} on the neck (only if they say yes).",
      "Trade shirts with {player} for the rest of the game.",
      "Send a flirty voice note to {player} and let everyone hear it.",
      "Let {player} blindfold you and guess who is touching your hand.",
      "Describe in detail how you would seduce {player}.",
      "Bite {player}'s ear softly (only if they say yes).",
    ],
  },
  general: {
    truth: [
      "What's the wildest place you've ever kissed someone?",
      "What's your biggest turn-on?",
      "What's the craziest thing you've done on a night out?",
      "Have you ever sent a spicy pic? Did you regret it?",
      "What's a fantasy you've never told anyone?",
    ],
    dare: [
      "Show the most flirty message in your phone.",
      "Do 20 seconds of your sexiest walk.",
      "Take off one item of clothing (jewellery and socks don't count).",
      "Call your crush and say 'I miss you' (hang up whenever).",
      "Moan dramatically for 5 seconds.",
      "Post a spicy (not nude) emoji story for 10 minutes.",
    ],
  },
};

// Punishments for chickening out
const PUNISHMENTS = [
  "Do 10 pushups 💪",
  "Do 20 squats 🏋️",
  "Stand for the next 5 minutes, no sitting 🧍",
  "Kneel until your next turn 🧎",
  "Wall sit for 45 seconds 🧱",
  "Hold a plank for 45 seconds 🫡",
  "Do 25 jumping jacks 🤸",
  "Stand on one leg for 1 minute 🦩",
  "Hold your arms out straight for 1 minute ✈️",
  "No phone until your next turn 📵",
  "Talk in a baby voice for 2 rounds 👶",
  "Everyone gives you a nickname you must keep for 3 rounds 🏷️",
];

// Is a custom prompt "targeted"? (mentions players / "here")
function isTargeted(text) {
  return /\{(player|girl|boy)\}|\bhere\b|this room|this group|\bhier\b/i.test(text);
}
