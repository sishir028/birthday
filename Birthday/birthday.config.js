// Edit this file, save it, then reload index.html. No rebuild is needed.
// Use {name}, {from}, and {to} in the text below. Media paths are relative to index.html.
const a=1;
const birthday = {
  name: "Pukulu",
  title: "Happy Birthday",
  age: "20",
  from: "pandu",
  to: "{name}",
  credits: [
    "Happy birthday my love🎉, I wish you all the happiness in the world💖",
    "You are as amazing as light💡.  You give my life its sight👁️",
    "You are as wonderful as the stars✨.    You make me life be rhytmic like tune of guitar🎸 ",
    "You came into my life all the way up from sky🩵.    I miss my days where we were nearby🧑‍🤝‍🧑😿",
    "No matter how far, i am from you.   Every single day, I get in and out of the bed staring at the picture of me an you  ❤️",
  ],
  letter: {
    greeting: "My dearest {name},",
    paragraphs: [
    "   Happy birthday my love! 🎉❤️ I hope this day brings you as much joy as you have brought into my life 💖 and take away all the sorrows from your life. 🌸",
    "   This is your fourth birthday since we got together, and I still can't believe how lucky I am to have you in my life. 🥹❤️ I cherish every moment we spend together and look forward to many more birthdays with you. 🎂💕",
    "   I miss the time we were nearby and hangout every once in a while. 🫂 I wish we were in the same city. 🌍❤️ ",
    "   You are one of the most incredible and hardworking people I have ever met. 🌟💪 Sometimes when you feel that your hardwork is not being paid off, always remember time will come one day, and all the hard work you are putting in will eventually pay off. 🌱✨",
    "   Never mistaken yourself thinking that you are alone when you are facing difficulites, I am and will always be there by your side. 🤝❤️",
    "   Sometimes I get angry on you when you talk about travelling, ✈️ but trust me I am waiting for these days to come. 🌍💑",
    "    Nevertheless, Many Many happy returns of the day my love. 🎉🎂❤️",
    "    I miss you. 🥺 If only 26 letters could express, I would learn every word in the alphabet to tell you how much I miss you. 💌❤️ ",
    "                     I love you to the moon and back, bandaru. 🌙❤️♾️"

      
    ],
    closing: "Always yours,",
    signature: "{from}"
  },
  instructions: {
    blow: 'Sorry for not being around you😭 and not getting you a real cake.\n    For my apology 🙇‍♂️, please accept this cake.🎂 \n    Press the candle to blow it.😮‍💨',
    cut: "Would not let you touch sharp objects 🔪 in real, but its totally safe here, touch it to cut the cake into slices my love🍰 ",
    bite: "I miss feeding you by my own hand😭, This time take a bite yourself by tocuhing the cake 🥹.Next time i promise to be there to feed you🤗 ",
    seal: "This heart is a 🗝️ to open the letter, \n so are you of my life to make it better",
    finish: "💐🌸 are waiting for you."
  },
  colors: {
    cake: "#f694ab",
    icing: "#fff2df",
    wax: "#ff99ae",
    gold: "#efb451",
    flowers: ["#f4849a", "#fff2da", "#ffb3b1", "#d8496b", "#ffcc97", "#f9d8e6"]
  },
  // The flower varieties can be mixed, reordered or used individually.
  flowerTypes: ["peony", "cosmos", "rose", "daisy"],
  // Use a font family list, or a local file such as "assets/MyFont.woff2".
  fonts: {
    title: '"Cormorant Garamond", Georgia, serif',
    script: '"Pinyon Script", cursive',
    handwriting: '"Caveat", cursive'
  },
  video: {
    src: "assets/lanterns.mp4",
    loop: true,
    muted: true,
    position: "50% 50%"
  },
  // Empty paths use the built-in piano score and synthesized effects.
  audio: {
    music: "assets/audio.mp3",
    musicVolume: 0.44,
    effectsVolume: 0.62,
    effects: {
      flight: "", ignite: "", blow: "", knife: "", cut: "", plate: "",
      bite: "", cloth: "", seal: "", paper: "", bloom: "", reveal: ""
    }
  },
  // All times are in seconds. Faster than 1 speeds up the whole animation.
  speed: 1,
  timing: {
    black: 0.55, creditTravel: 11.2, creditSpacing: 3.05,
    cakeRise: 3.0, candleFlight: 2.05, ignite: 0.8, instruction: 0.88,
    blow: 0.48, smoke: 1.38, candleExit: 1.18,
    knifeEntry: 1.8, cut: 4.9, serve: 3.55, bite: 0.36,
    clothEntry: 1.7, wipe: 3.7, fabricFill: 1.9,
    envelopeEntry: 2.25, snap: 0.52, flap: 1.18, letterSlide: 2.52,
    readingDelay: 2.5, button: 0.82,
    flowerSpread: 4.1, bloom: 1.65, fullBloom: 0.58,
    flowerRetreat: 3.9, closeBloom: 1.35
  }
};
