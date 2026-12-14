'use strict';
// Category order and game positions are stable public navigation IDs.
const CATEGORIES = [
  {
    "id": "brute",
    "name": "Brute",
    "description": "Physical capability",
    "games": [
      "Grip Strength Challenge",
      "Ledge Hang",
      "Ice Water Challenge",
      "Shooting Gallery",
      "Grenade Throw"
    ]
  },
  {
    "id": "cunning",
    "name": "Cunning",
    "description": "Resourcefulness and strategy",
    "games": [
      "Human or Machine",
      "Stealth Device Planting",
      "Mechanical Override",
      "AI Resourcefulness Challenge",
      "Counter Intelligence"
    ]
  },
  {
    "id": "ingenuity",
    "name": "Ingenuity",
    "description": "Technical and creative problem-solving",
    "games": [
      "Device Identification",
      "Hacking Challenge",
      "AI Image Challenge",
      "Snap Circuits Challenge",
      "Project RATION"
    ]
  },
  {
    "id": "influence",
    "name": "Influence",
    "description": "Persuasion and teamwork",
    "games": [
      "AI Interrogation",
      "Verbal Inception",
      "Spaceteam",
      "The Human Network",
      "Dress the Part"
    ]
  }
];

// Edit only the relevant challenge. Empty fields display the original draft placeholders.
// rules: array of player-facing paragraphs; faq: array of {question, answer} objects.
const GAME_CONTENT = {
  "brute": {
    "1": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "2": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "3": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "4": {
      "status": "final",
      "location": "Basement",
      "rules": [
        "Each attempt consists of three shots, with a maximum possible score of 30 points.",
        "All shots must be taken standing and unsupported.",
        "0–17 points: No coins.",
        "18–23 points: 1 Brute coin.",
        "24–29 points: 2 Brute coins.",
        "30 points: 3 Brute coins.",
        "This challenge is repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Give priority to other participants waiting for their turn.",
        "You must be a designated Range Master or be supervised by one to participate.",
        "Range Masters can be identified by their designated pins and may appoint additional Range Masters who demonstrate safe firearm handling and proficiency.",
        "Eye protection is available and should be worn. Range Masters have final authority over safety and participation.",
        "Report your score directly to Andy to claim your coins. Scores are reported on the honor system."
      ],
      "faq": [
        {
          "question": "What if no Range Master is stationed at the Shooting Gallery?",
          "answer": "You may seek out a designated Range Master elsewhere at the party."
        },
        {
          "question": "Can I earn additional coins by improving my score?",
          "answer": "Yes. If you previously earned one coin and later qualify for three, you receive two additional coins."
        },
        {
          "question": "Do I need to provide proof of my score?",
          "answer": "No. Scoring operates on the honor system."
        }
      ]
    },
    "5": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    }
  },
  "cunning": {
    "1": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "2": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "3": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "4": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "5": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    }
  },
  "ingenuity": {
    "1": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "2": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Anywhere",
      "unlockAt": "2027-01-09T16:00:00-06:00",
      "preview": "Demonstrate your ability to harness artificial intelligence for the benefit of humanity.",
      "reward": "Maximum reward: 3 Ingenuity coins.",
      "rules": [
        "Use artificial intelligence to complete one of the following assignments.",
        "1 COIN — Transform an existing photograph into an AI apocalypse-themed image.",
        "2 COINS — Generate a photorealistic image of two recognizable party guests looking into a mirror that accurately reflects them as robots, with matching poses.",
        "3 COINS — Generate an AI video exactly five seconds long showing a recognizable party guest playing rock-paper-scissors against a robot and winning with scissors.",
        "Any AI generation platform may be used.",
        "Unlimited attempts are permitted.",
        "All submissions must be appropriate for display on the party television.",
        "Upload your completed submission to the designated album using the QR code below.",
        "Report your successful submission to Andy to claim your coins.",
        "Maximum of 3 Ingenuity coins per participant. Additional coins are awarded only when you improve your reward tier."
      ],
      "qrImage": "ai-image-upload-qr.png",
      "spirit": [
        "Discovering classified mission parameters before their scheduled release through technical ingenuity is permitted.",
        "Creative methods of accessing the upload portal are encouraged.",
        "Submitting another contestant's work as your own is prohibited.",
        "No coins may be earned before the competition officially begins."
      ],
      "faq": [
        {
          "question": "Can I use multiple AI platforms?",
          "answer": "Yes. Use whatever AI tools you find effective."
        },
        {
          "question": "Can I submit more than one image or video?",
          "answer": "Yes. However, your total reward is based on the highest successfully completed tier."
        },
        {
          "question": "Do I need to complete the lower tiers first?",
          "answer": "No. You may attempt any tier directly."
        },
        {
          "question": "How do I access the upload album?",
          "answer": "Resourcefulness is a survival skill. Good luck, human."
        }
      ]
    },
    "4": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "5": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    }
  },
  "influence": {
    "1": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "2": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "3": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "4": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    },
    "5": {
      "status": "draft",
      "location": "",
      "rules": [],
      "faq": []
    }
  }
};
