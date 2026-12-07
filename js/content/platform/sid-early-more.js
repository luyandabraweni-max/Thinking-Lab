"use strict";

// ---------- More CAPS for SID and early-years (NCF) lessons, for the new app only. Original content. ----------
// CAPS for SID: more functional Language, Maths and Life Skills, in very small steps with pictures, including Grades 4
// and 5 of the draft SID curriculum. Early years: a third lesson in each NCF early learning and development area.
// Awaiting teacher review.
{
  const R = (...o) => ({ q: "What helped you most?", options: [...o, "Not sure"] });
  const SID = { curriculum: "CAPS-SID" };
  const SL = { ...SID, subject: "English Home Language", domain: "Communication and Expression", category: "Communication" };
  const SM = { ...SID, subject: "Mathematics", domain: "Logical and Analytical Thinking", category: "Problem Solving" };
  const SK = { ...SID, subject: "Life Skills", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation" };
  const sid = (subject, focus) => `CAPS for Learners with Severe Intellectual Disability (draft): ${subject} (${focus})`;
  const ncf = focus => `National Curriculum Framework (birth to four): ${focus}`;
  const BIG = t => `<p style="font-size:2rem;margin:0">${t}</p>`;

  PLATFORM_UNITS.push(
  // ===================== CAPS for SID =====================
  { ...SL, id: "sid0-listen", grade: 0, title: "Listen and do", topic: "Listening: follow one instruction",
    caps: sid("Language", "listening and speaking: respond to a simple one-step instruction"),
    intention: "Today I am listening and doing one thing.", prompt: "Can you clap your hands?",
    lesson: [
      { h: "Listen", say: "Listen carefully. Look at the person talking.", html: BIG("👂") },
      { h: "Do it", say: "Now do it. Clap your hands!", html: BIG("👏") },
      { h: "Well done", say: "You listened and you did it. Well done!", html: BIG("⭐") }
    ],
    example: { q: "Stand up.", steps: ["Listen: stand up.", "Do it: stand.", "Well done!"] },
    questions: [
      { type: "mcq", q: "Touch your nose. Which picture?", pics: ["👃", "👂", "👟"], options: ["Nose", "Ear", "Shoe"], answer: 0, hints: ["Your nose is on your face.", "You smell with it.", "Nose."], explain: "👃 is a nose." },
      { type: "mcq", q: "Wave hello. Which picture?", pics: ["👋", "👏", "🦶"], options: ["Wave", "Clap", "Foot"], answer: 0, hints: ["Move your hand.", "Hello!", "Wave."], explain: "👋 is a wave." }
    ],
    reflect: R("Looking at the person", "The pictures", "Doing it"),
    parent: "Your child practised following one instruction. Give one clear instruction at a time and praise them.",
    teacher: "Shows attending and responding to a one-step instruction (CAPS for SID: listening and speaking).",
    done: "Listen, then do it." },

  { ...SM, id: "sid1-match", grade: 1, title: "Matching pairs", topic: "Number concept: matching",
    caps: sid("Mathematics", "pre-number skills: matching identical objects"),
    intention: "Today I am finding things that are the same.", prompt: "Can you find two shoes that match?",
    lesson: [
      { h: "The same", say: "These two are the same. They match.", html: BIG("🧦 🧦") },
      { h: "Not the same", say: "These are not the same. A sock and a cup don't match.", html: BIG("🧦 ☕") },
      { h: "Find the pair", say: "Look for the one that is the same.", html: BIG("🍎 → 🍎") }
    ],
    example: { q: "Find the same: 🚗", steps: ["Look at 🚗.", "Find another 🚗.", "They match."] },
    questions: [
      { type: "mcq", q: "Which matches 🍌?", pics: ["🍌", "🍎", "🥕"], options: ["Banana", "Apple", "Carrot"], answer: 0, hints: ["Look at the shape.", "It is yellow.", "Banana."], explain: "🍌 matches 🍌." },
      { type: "mcq", q: "Which matches 👟?", pics: ["👟", "🧢", "👕"], options: ["Shoe", "Cap", "Shirt"], answer: 0, hints: ["You wear it on your foot.", "It looks the same.", "Shoe."], explain: "👟 matches 👟." }
    ],
    reflect: R("Looking carefully", "The pictures", "Finding pairs"),
    parent: "Your child matched identical objects. Pair socks together after washing.",
    teacher: "Shows matching identical objects as a pre-number skill (CAPS for SID: Mathematics).",
    done: "Look carefully to find the same." },

  { ...SL, id: "sid2-my-name", grade: 2, title: "My name", topic: "Reading and writing: my name",
    caps: sid("Language", "reading and writing: recognise and copy own name"),
    intention: "Today I am finding my name and the first letter of my name.", prompt: "What is your name?",
    lesson: [
      { h: "My name", say: "Your name is special. It is the word for you.", html: BIG("🙂 = my name") },
      { h: "First letter", say: "Every name starts with a letter. Thabo starts with T.", html: BIG("<b>T</b>habo") },
      { h: "Find it", say: "Look for your name on your bag, your cup and your books.", html: BIG("🎒 ☕ 📘") }
    ],
    example: { q: "Lerato starts with which letter?", steps: ["Say Lerato.", "Listen to the start: L.", "L."] },
    questions: [
      { type: "mcq", q: "Sipho starts with…", pics: ["S", "M", "T"], options: ["S", "M", "T"], answer: 0, hints: ["Say Sipho.", "Sss.", "S."], explain: "Sipho starts with S." },
      { type: "mcq", q: "Which one is a name?", pics: ["👧 Ayanda", "🐶 dog", "🍎 apple"], options: ["Ayanda", "dog", "apple"], answer: 0, hints: ["A name is for a person.", "Which one is a person?", "Ayanda."], explain: "Ayanda is a person's name." }
    ],
    reflect: R("Saying the name", "The first letter", "The pictures"),
    parent: "Your child practised recognising names and first letters. Label your child's things with their name.",
    teacher: "Shows recognising own name and initial letter (CAPS for SID: reading and writing).",
    done: "My name starts with my letter." },

  { ...SM, id: "sid3-shapes", grade: 3, title: "Shapes around me", topic: "Space and shape: shapes in daily life",
    caps: sid("Mathematics", "space and shape: recognise circles, squares and triangles in everyday objects"),
    intention: "Today I am finding shapes in things I use.", prompt: "What shape is a plate?",
    lesson: [
      { h: "Circle", say: "A plate is round. It is a circle.", html: BIG("🍽️ ⚪") },
      { h: "Square", say: "A window can be a square.", html: BIG("🪟 🟥") },
      { h: "Triangle", say: "A slice of pizza is a triangle.", html: BIG("🍕 🔺") }
    ],
    example: { q: "What shape is a clock?", steps: ["Look at the clock.", "It is round.", "A circle."] },
    questions: [
      { type: "mcq", q: "Which is round like a circle?", pics: ["🍽️", "🍕", "🪟"], options: ["Plate", "Pizza slice", "Window"], answer: 0, hints: ["Round, no corners.", "You eat from it.", "Plate."], explain: "A plate is round like a circle." },
      { type: "mcq", q: "Which is a triangle?", pics: ["🔺", "⚪", "🟥"], options: ["Triangle", "Circle", "Square"], answer: 0, hints: ["Three sides.", "Like pizza.", "Triangle."], explain: "🔺 is a triangle." }
    ],
    reflect: R("The pictures", "Looking around", "Naming shapes"),
    parent: "Your child found shapes in everyday things. Name shapes when you lay the table.",
    teacher: "Shows recognising basic 2-D shapes in everyday objects (CAPS for SID: space and shape).",
    done: "Plates are circles, windows can be squares, pizza slices are triangles." },

  { ...SL, id: "sid4-details", grade: 4, title: "My details", topic: "Writing: personal details",
    caps: sid("Language", "functional writing: name, address and a trusted phone number"),
    intention: "Today I am learning my name, my address and who to phone.", prompt: "Who would you phone if you got lost?",
    lesson: [
      { h: "Why it matters", say: "If you get lost, you can tell a safe person your name and where you live.", html: BIG("🧑 🏠 📞") },
      { h: "My address", say: "Your address is where you live: your house number and street.", html: P("12 Protea Street") },
      { h: "A safe number", say: "Learn one phone number of someone who cares for you, like your mom or gran.", html: P("📞 Gran: 072 …") }
    ],
    example: { q: "A police officer asks, 'Where do you live?' What do you say?", steps: ["Stay calm.", "Say your house number and street.", "Say who to phone."] },
    questions: [
      { type: "mcq", q: "What is an address?", pics: ["🏠", "🍎", "⚽"], options: ["Where I live", "My lunch", "A game"], answer: 0, hints: ["It is about your home.", "Your street.", "Where I live."], explain: "An address tells where you live." },
      { type: "mcq", q: "You are lost. Who can you ask for help?", pics: ["👮", "🐕", "🚗"], options: ["A police officer", "A dog", "A car"], answer: 0, hints: ["Find a safe person.", "They wear a uniform.", "Police officer."], explain: "A police officer is a safe person to ask." }
    ],
    reflect: R("Practising my address", "The safe person", "The pictures"),
    parent: "Practise your child's address and one trusted phone number together, often.",
    teacher: "Shows recalling and stating personal details for safety (CAPS for SID: functional language).",
    done: "Know your name, your address and one safe number." },

  { ...SM, id: "sid4-cups", grade: 4, title: "Measuring with cups", topic: "Measurement: cups and spoons",
    caps: sid("Mathematics", "measurement: measure ingredients with cups and spoons"),
    intention: "Today I am measuring with cups and spoons.", prompt: "How do you make porridge?",
    lesson: [
      { h: "A cup", say: "We use a cup to measure. Fill it to the top.", html: BIG("🥛") },
      { h: "A spoon", say: "A spoon measures small amounts, like sugar or salt.", html: BIG("🥄") },
      { h: "Count them", say: "Two cups of water means fill the cup two times.", html: BIG("🥛 🥛") }
    ],
    example: { q: "The recipe says 3 cups of water.", steps: ["Fill the cup.", "Pour it in. Count: 1.", "Do it again: 2, 3."] },
    questions: [
      { type: "mcq", q: "2 cups of water. Which picture?", pics: ["🥛🥛", "🥛", "🥛🥛🥛"], options: ["Two cups", "One cup", "Three cups"], answer: 0, hints: ["Count the cups.", "One, two.", "Two cups."], explain: "🥛🥛 shows 2 cups." },
      { type: "mcq", q: "What do we use for a little bit of salt?", pics: ["🥄", "🪣", "🥛"], options: ["Spoon", "Bucket", "Cup"], answer: 0, hints: ["A little bit.", "It is small.", "Spoon."], explain: "A spoon measures small amounts." }
    ],
    reflect: R("Counting cups", "The pictures", "Cooking"),
    parent: "Let your child measure ingredients with cups and spoons when you cook.",
    teacher: "Shows measuring with non-standard and kitchen measures and counting repeated measures (CAPS for SID: measurement).",
    done: "Fill the cup to the top, and count each one." },

  { ...SK, id: "sid5-road", grade: 5, title: "Crossing the road safely", topic: "Personal safety: road safety",
    caps: sid("Life Skills", "personal and social well-being: road safety"),
    intention: "Today I am learning how to cross the road safely.", prompt: "Where is a safe place to cross the road?",
    lesson: [
      { h: "Stop", say: "Stop at the edge of the road. Don't run.", html: BIG("✋") },
      { h: "Look and listen", say: "Look right, look left, and look right again. Listen for cars.", html: BIG("👀 👂") },
      { h: "Cross", say: "When there are no cars, walk straight across. Use a crossing if there is one.", html: BIG("🚶 🦓") }
    ],
    example: { q: "You want to cross the road.", steps: ["Stop.", "Look right, left, right.", "No cars? Walk across."] },
    questions: [
      { type: "order", q: "Put the steps in order.", items: ["Stop", "Look and listen", "Walk across"], orderLabel: "first to last", hints: ["First, stop.", "Then check for cars.", "Then cross."], explain: "Stop, look and listen, then walk across." },
      { type: "mcq", q: "Which is a safe place to cross?", pics: ["🦓", "🚗", "🌳"], options: ["A crossing", "Between cars", "Behind a tree"], answer: 0, hints: ["Look for the stripes.", "Cars stop there.", "A crossing."], explain: "A pedestrian crossing is the safest place." }
    ],
    reflect: R("Stop, look, listen", "The pictures", "Practising"),
    parent: "Practise crossing roads with your child: stop, look right-left-right, listen, then walk.",
    teacher: "Shows sequencing safe road-crossing steps (CAPS for SID: personal safety).",
    done: "Stop, look, listen, then walk across." },

  { ...SM, id: "sid5-shopping", grade: 5, title: "Shopping with a list", topic: "Money: shopping with a list",
    caps: sid("Mathematics", "money and measurement: use a picture list to shop and check change"),
    intention: "Today I am using a shopping list.", prompt: "What do we buy at the shop?",
    lesson: [
      { h: "The list", say: "A list shows what to buy. Ours has bread and milk.", html: BIG("📝 🍞 🥛") },
      { h: "Find and tick", say: "Find each thing in the shop. Tick it when it is in the basket.", html: BIG("🍞 ✅ 🥛 ✅") },
      { h: "Pay", say: "Give the money to the cashier, and wait for your change and your slip.", html: BIG("💵 🧾") }
    ],
    example: { q: "List: bread, milk. You have bread.", steps: ["Tick bread.", "Look for milk.", "Then pay."] },
    questions: [
      { type: "mcq", q: "List: 🍞 🥛. What is still needed if you have 🍞?", pics: ["🥛", "🍞", "🍬"], options: ["Milk", "Bread", "Sweets"], answer: 0, hints: ["Look at the list.", "Bread is done.", "Milk."], explain: "You still need milk." },
      { type: "mcq", q: "Who do you pay at the shop?", pics: ["🧑‍💼", "🐱", "🚌"], options: ["The cashier", "A cat", "The bus"], answer: 0, hints: ["They work at the till.", "They take the money.", "The cashier."], explain: "You pay the cashier." }
    ],
    reflect: R("Ticking the list", "Paying", "The pictures"),
    parent: "Make a picture shopping list with your child and let them find and tick the items.",
    teacher: "Shows following a picture shopping list and completing a simple purchase (CAPS for SID: money).",
    done: "Find it, tick it, then pay." },

  // ===================== EARLY YEARS (NCF) =====================
  { id: "ey-my-story", grade: -1, subject: "Communication", domain: "Communication and Expression", category: "Communication",
    title: "Telling about my day", topic: "Talking about what I did",
    caps: ncf("Communication: talk about experiences in simple sentences"),
    intention: "Today I am telling someone what I did.", prompt: "What did you do today?",
    lesson: [
      { h: "My day", say: "Think about your day. What did you do?", html: BIG("🌅 🍳 🛝") },
      { h: "Say it", say: "Say it in a sentence: I played on the slide.", html: P("I played on the slide.") },
      { h: "Listen too", say: "Now listen to someone else tell about their day.", html: BIG("👂") }
    ],
    example: { q: "You ate porridge. What do you say?", steps: ["Think: porridge.", "Say: I ate porridge.", "Well done!"] },
    questions: [
      { type: "mcq", q: "Which picture shows playing?", pics: ["🛝", "🛏️", "🛁"], options: ["Slide", "Bed", "Bath"], answer: 0, hints: ["Where do you play?", "You slide down it.", "Slide."], explain: "🛝 is a slide for playing." },
      { type: "mcq", q: "Which comes first in the day?", pics: ["🌅", "🌙"], options: ["Morning", "Night"], answer: 0, fixed: true, hints: ["When do you wake up?", "The sun comes up.", "Morning."], explain: "Morning comes before night." }
    ],
    reflect: R("Thinking about my day", "Saying a sentence", "Listening"),
    parent: "At dinner, ask your child to tell you one thing they did today.",
    teacher: "Shows recalling and describing an experience in simple sentences (NCF: communication).",
    done: "Think, then say: I did …" },

  { id: "ey-build", grade: -1, subject: "Creativity", domain: "Creativity and Metacognition", category: "Creativity",
    title: "Building and making", topic: "Making with blocks and boxes",
    caps: ncf("Creativity: build and make with blocks and recycled materials"),
    intention: "Today I am building something new.", prompt: "What can you build with boxes?",
    lesson: [
      { h: "Blocks and boxes", say: "You can build with blocks, boxes and bottle tops.", html: BIG("🧱 📦") },
      { h: "Make a tower", say: "Put one block on top of another. How tall can it go?", html: BIG("🧱<br>🧱<br>🧱") },
      { h: "Your idea", say: "Build anything you like: a house, a car, a bridge!", html: BIG("🏠 🚗 🌉") }
    ],
    example: { q: "Build a house.", steps: ["Make walls.", "Add a roof.", "Show someone!"] },
    questions: [
      { type: "mcq", q: "What can you build with?", pics: ["🧱", "🍦", "🌧️"], options: ["Blocks", "Ice cream", "Rain"], answer: 0, hints: ["Something you can stack.", "Hard and square.", "Blocks."], explain: "You can build with blocks." },
      { type: "mcq", q: "Which tower is taller?", pics: ["🧱🧱🧱", "🧱"], options: ["Three blocks", "One block"], answer: 0, fixed: true, hints: ["Count the blocks.", "More blocks are taller.", "Three."], explain: "Three blocks make a taller tower." }
    ],
    reflect: R("Stacking", "My own idea", "Showing someone"),
    parent: "Keep boxes and bottle tops for building. Ask your child to tell you about what they made.",
    teacher: "Shows constructing with blocks and recycled materials and describing creations (NCF: creativity).",
    done: "Stack, make, and show what you built." },

  { id: "ey-big-small", grade: -1, subject: "Exploring Mathematics", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    title: "Big and small", topic: "Comparing size",
    caps: ncf("Exploring mathematics: compare size (big and small, long and short)"),
    intention: "Today I am finding big things and small things.", prompt: "Who is bigger, you or a baby?",
    lesson: [
      { h: "Big", say: "An elephant is big.", html: BIG("🐘") },
      { h: "Small", say: "A mouse is small.", html: BIG("🐭") },
      { h: "Compare", say: "The elephant is bigger than the mouse.", html: BIG("🐘 &gt; 🐭") }
    ],
    example: { q: "Which is bigger: a ball or a house?", steps: ["Look at both.", "The house is very big.", "The house is bigger."] },
    questions: [
      { type: "mcq", q: "Which is big?", pics: ["🐘", "🐜"], options: ["Elephant", "Ant"], answer: 0, fixed: true, hints: ["Which is huge?", "It has a trunk.", "Elephant."], explain: "The elephant is big." },
      { type: "mcq", q: "Which is small?", pics: ["🐭", "🦒"], options: ["Mouse", "Giraffe"], answer: 0, fixed: true, hints: ["Which is tiny?", "It squeaks.", "Mouse."], explain: "The mouse is small." }
    ],
    reflect: R("Looking at both", "The pictures", "Saying bigger"),
    parent: "Compare sizes at home: a big spoon and a small spoon, a big shoe and a small shoe.",
    teacher: "Shows comparing objects by size using big, small, bigger (NCF: exploring mathematics).",
    done: "Look at both, then say which is bigger." },

  { id: "ey-patterns", grade: -1, subject: "Exploring Mathematics", domain: "Logical and Analytical Thinking", category: "Pattern Thinking",
    title: "What comes next?", topic: "Simple repeating patterns",
    caps: ncf("Exploring mathematics: copy and continue simple repeating patterns"),
    intention: "Today I am finding what comes next in a pattern.", prompt: "Can you clap, stamp, clap, stamp?",
    lesson: [
      { h: "A pattern repeats", say: "A pattern goes again and again. Red, blue, red, blue.", html: BIG("🔴🔵🔴🔵") },
      { h: "Say it", say: "Say the pattern out loud: red, blue, red, blue.", html: P("red, blue, red, blue…") },
      { h: "What's next?", say: "After blue comes red again.", html: BIG("🔴🔵🔴🔵❓") }
    ],
    example: { q: "🍎🍌🍎🍌… what comes next?", steps: ["Say it: apple, banana, apple, banana.", "After banana comes apple.", "🍎."] },
    questions: [
      { type: "mcq", q: "⭐🌙⭐🌙… what comes next?", pics: ["⭐", "🌙", "☀️"], options: ["Star", "Moon", "Sun"], answer: 0, hints: ["Say it: star, moon, star, moon.", "After moon comes…", "Star."], explain: "After moon comes star." },
      { type: "mcq", q: "🐶🐱🐶🐱… what comes next?", pics: ["🐶", "🐱", "🐭"], options: ["Dog", "Cat", "Mouse"], answer: 0, hints: ["Dog, cat, dog, cat.", "After cat comes…", "Dog."], explain: "After cat comes dog." }
    ],
    reflect: R("Saying it out loud", "The pictures", "Clapping patterns"),
    parent: "Make patterns with spoons and forks, or clap and stamp patterns together.",
    teacher: "Shows recognising and continuing an AB repeating pattern (NCF: exploring mathematics).",
    done: "Say the pattern, then say what comes next." },

  { id: "ey-feelings", grade: -1, subject: "Identity and Belonging", domain: "Creativity and Metacognition", category: "Emotional Readiness",
    title: "My feelings", topic: "Naming feelings",
    caps: ncf("Well-being and identity: recognise and name feelings (happy, sad, angry, scared)"),
    intention: "Today I am naming how I feel.", prompt: "How do you feel right now?",
    lesson: [
      { h: "Happy and sad", say: "Sometimes we feel happy. Sometimes we feel sad. Both are okay.", html: BIG("😊 😢") },
      { h: "Angry and scared", say: "Sometimes we feel angry or scared. We can tell a grown-up.", html: BIG("😠 😨") },
      { h: "Calm down", say: "When feelings are big, take a slow breath in, and out.", html: BIG("🌬️") }
    ],
    example: { q: "Your toy broke. How might you feel?", steps: ["Think about it.", "You might feel sad.", "You can tell a grown-up."] },
    questions: [
      { type: "mcq", q: "Which face is happy?", pics: ["😊", "😢", "😠"], options: ["Happy", "Sad", "Angry"], answer: 0, hints: ["Look for a smile.", "The mouth goes up.", "Happy."], explain: "😊 is a happy face." },
      { type: "mcq", q: "You feel scared. What can you do?", pics: ["🧑‍🤝‍🧑", "🙈", "🏃"], options: ["Tell a grown-up", "Hide alone", "Run away"], answer: 0, hints: ["Who keeps you safe?", "A grown-up can help.", "Tell a grown-up."], explain: "Telling a grown-up helps when you feel scared." }
    ],
    reflect: R("The faces", "Breathing", "Telling a grown-up"),
    parent: "Name feelings together during the day: 'You look happy!' or 'Are you feeling sad?'",
    teacher: "Shows recognising and naming basic emotions and a calming strategy (NCF: well-being, identity and belonging).",
    done: "All feelings are okay. Name them, breathe, and tell a grown-up." },

  { id: "ey-plants", grade: -1, subject: "Knowledge and Understanding of the World", domain: "Inquiry and Systems Thinking", category: "Inquiry and Exploration",
    title: "How plants grow", topic: "Plants need water and sun",
    caps: ncf("Knowledge and understanding of the world: plants grow from seeds and need water and sunlight"),
    intention: "Today I am finding out what a plant needs to grow.", prompt: "Have you ever planted a seed?",
    lesson: [
      { h: "A seed", say: "A plant starts as a small seed in the soil.", html: BIG("🌰") },
      { h: "Water and sun", say: "The seed needs water and sunshine to grow.", html: BIG("💧 ☀️") },
      { h: "It grows", say: "First a little shoot, then leaves, then a big plant!", html: BIG("🌱 🌿 🌻") }
    ],
    example: { q: "What happens if we never water a plant?", steps: ["Plants need water.", "Without water it gets dry.", "It can't grow, and it dies."] },
    questions: [
      { type: "mcq", q: "What does a plant need?", pics: ["💧", "🍫", "📺"], options: ["Water", "Chocolate", "TV"], answer: 0, hints: ["Plants drink.", "It falls as rain.", "Water."], explain: "Plants need water." },
      { type: "order", q: "Put in order.", items: ["Seed", "Little shoot", "Big plant"], orderLabel: "first to last", hints: ["It starts small.", "Then a shoot.", "Then big."], explain: "Seed, shoot, big plant." }
    ],
    reflect: R("The growing pictures", "Water and sun", "Planting"),
    parent: "Plant a bean in a cup of soil and water it together. Watch it grow each day.",
    teacher: "Shows describing a plant's growth from seed and its needs (NCF: knowledge and understanding of the world).",
    done: "Seeds need water and sun to grow." },

  { id: "ey-food", grade: -1, subject: "Well-being", domain: "Inquiry and Systems Thinking", category: "Planning and Organisation",
    title: "Healthy food", topic: "Foods that help me grow",
    caps: ncf("Well-being: healthy food choices and drinking water"),
    intention: "Today I am choosing food that helps me grow strong.", prompt: "What is your favourite fruit?",
    lesson: [
      { h: "Growing food", say: "Fruit, vegetables, eggs and porridge help you grow strong.", html: BIG("🍎 🥕 🥚 🥣") },
      { h: "Sometimes food", say: "Sweets and chips are sometimes foods. They are a treat, not every day.", html: BIG("🍬 🍟") },
      { h: "Water", say: "Water is the best drink. Drink it every day.", html: BIG("💧") }
    ],
    example: { q: "Apple or sweets for a snack?", steps: ["The apple helps you grow.", "Sweets are a treat.", "Choose the apple."] },
    questions: [
      { type: "mcq", q: "Which food helps you grow strong?", pics: ["🥕", "🍬", "🍟"], options: ["Carrot", "Sweets", "Chips"], answer: 0, hints: ["It is a vegetable.", "Rabbits like it.", "Carrot."], explain: "A carrot is a healthy vegetable." },
      { type: "mcq", q: "What is the best drink?", pics: ["💧", "🥤"], options: ["Water", "Fizzy drink"], answer: 0, fixed: true, hints: ["It has no sugar.", "It comes from the tap.", "Water."], explain: "Water is the best drink." }
    ],
    reflect: R("The food pictures", "Everyday and sometimes food", "Water"),
    parent: "Let your child help choose a fruit or vegetable for their lunchbox.",
    teacher: "Shows distinguishing everyday healthy foods from occasional treats (NCF: well-being).",
    done: "Fruit, vegetables and water every day; sweets sometimes." }
  );

  const w = (...words) => ({ words });
  Object.assign(WORDS, {
    "sid0-listen": w(["👂", "Listen", "hear what someone says"], ["👀", "Look", "use your eyes"], ["✋", "Do", "make it happen"]),
    "sid1-match": w(["🧦", "Same", "looks just like the other"], ["👯", "Pair", "two that go together"], ["🔍", "Look", "use your eyes carefully"]),
    "sid2-my-name": w(["🙂", "Name", "the word for a person"], ["🔤", "Letter", "a sign we use to write words"], ["🥇", "First", "at the start"]),
    "sid3-shapes": w(["⚪", "Circle", "a round shape"], ["🟥", "Square", "a shape with four same sides"], ["🔺", "Triangle", "a shape with three sides"]),
    "sid4-details": w(["🏠", "Address", "where I live"], ["📞", "Phone number", "the numbers to call someone"], ["👮", "Safe person", "someone who can help, like a police officer"]),
    "sid4-cups": w(["🥛", "Cup", "used to measure drinks and food"], ["🥄", "Spoon", "used to measure small amounts"], ["🔢", "Count", "say the numbers one by one"]),
    "sid5-road": w(["🛑", "Stop", "stand still"], ["🦓", "Crossing", "a safe place to cross the road"], ["🚗", "Traffic", "cars and buses on the road"]),
    "sid5-shopping": w(["📝", "List", "the things we need"], ["✅", "Tick", "a mark to show it is done"], ["🧑‍💼", "Cashier", "the person you pay at the shop"]),
    "ey-my-story": w(["🗣️", "Tell", "say something to someone"], ["🌅", "Morning", "the start of the day"], ["👂", "Listen", "hear what someone says"]),
    "ey-build": w(["🧱", "Block", "a shape you can stack"], ["🏗️", "Build", "put things together to make something"], ["⬆️", "Tall", "high from bottom to top"]),
    "ey-big-small": w(["🐘", "Big", "large"], ["🐭", "Small", "little"], ["⚖️", "Bigger", "more big than the other one"]),
    "ey-patterns": w(["🔁", "Pattern", "something that repeats"], ["➡️", "Next", "what comes after"], ["🔴", "Again", "one more time"]),
    "ey-feelings": w(["😊", "Happy", "feeling good"], ["😢", "Sad", "feeling unhappy"], ["🌬️", "Breathe", "take air in and let it out slowly"]),
    "ey-plants": w(["🌰", "Seed", "a tiny thing a plant grows from"], ["🌱", "Grow", "get bigger"], ["☀️", "Sunlight", "light from the sun"]),
    "ey-food": w(["🥕", "Healthy", "good for your body"], ["🍬", "Treat", "something special, not every day"], ["💧", "Water", "the best drink"])
  });
}
