const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const scenarios = {
  cafe: [
    { user: "", bot: "Hi, Wei! You’re at a café. What would you like to drink?" },
    { user: "tea", bot: "Great! You can say, 'I’d like a tea, please.' Would you like something to eat, too?" },
    { user: "cake", bot: "Yum! Try: 'Yes, I’d like a piece of cake, please.' Do you want chocolate or fruit cake?" }
  ],
  shopping: [
    { user: "", bot: "You’re shopping for clothes. What are you looking for today?" },
    { user: "shirt", bot: "Nice! You can say, 'I'm looking for a shirt, please.' What size do you wear?" },
    { user: "medium", bot: "Perfect. Do you like any color in particular?" }
  ],
  greetings: [
    { user: "", bot: "Let’s practise greetings. Someone says, 'Hello! How are you?'" },
    { user: "fine", bot: "Nice! Try: 'I’m fine, thank you. And you?'" },
    { user: "good", bot: "Great! Now ask, 'What’s your name?'" }
  ],
  directions: [
    { user: "", bot: "You’re lost in the city. Ask someone for directions to the train station." },
    { user: "where is train station", bot: "Good! You can also say, 'Excuse me, how do I get to the train station?'" },
    { user: "thank you", bot: "You're welcome! It's polite to say, 'Thank you very much.'" }
  ],
  weather: [
    { user: "", bot: "Look out the window. What’s the weather like today?" },
    { user: "sunny", bot: "Lovely! You can say, 'It’s sunny today.' Do you like sunny weather?" },
    { user: "yes", bot: "Me too! Sunny days are great for a walk." }
  ],
  travel: [
    { user: "", bot: "Let’s plan a holiday! Where would you like to go?" },
    { user: "beach", bot: "That sounds relaxing! Try: 'I'd like to go to the beach.' How will you get there? (Bus, train, car, plane...)" },
    { user: "car", bot: "Great! A road trip can be fun. Who would you go with?" }
  ]
};

let step = 0;
let topic = "cafe"; // default for now

app.post('/chat', (req, res) => {
  const { message, topic } = req.body;
  const t = topic || 'cafe'; // fallback
  const steps = scenarios[t] || scenarios.cafe;
  let step = req.body.step || 0; // for now, keep it simple
  let botReply = steps[step] ? steps[step].bot : "That's interesting! Tell me more.";
  // TODO: Implement per-user or session step tracking for production
  res.json({ reply: botReply });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
