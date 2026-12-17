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
      "status": "final",
      "location": "Basement",
      "rules": [
        "Demonstrate your physical strength using the provided hand dynamometer.",
        "Squeeze the dynamometer using one hand. Either hand may be used.",
        "Do not use your other hand, body or surrounding objects for assistance.",
        "Men: 90 lb = 1 Brute coin; 115 lb = 2 Brute coins; 140 lb = 3 Brute coins.",
        "Women: 55 lb = 1 Brute coin; 70 lb = 2 Brute coins; 85 lb = 3 Brute coins.",
        "Your highest legitimate reading determines your reward. No coins are awarded below the first threshold.",
        "This challenge is self-administered and repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your result to Andy to claim your coins."
      ],
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Basement — support beam. Look for the highlighted hang area.",
      "rules": [
        "Hang using both hands from the designated area of the support beam, supporting your entire body weight.",
        "Timing begins when both feet leave the ground.",
        "No outside physical support or assistance.",
        "Timing ends when either hand releases the beam or either foot touches the ground.",
        "Under 30 seconds: No coins.",
        "30 seconds: 1 Brute coin.",
        "60 seconds: 2 Brute coins.",
        "120 seconds: 3 Brute coins. The attempt ends at 120 seconds.",
        "Supervision is recommended. Stop if you cannot continue safely.",
        "This challenge is repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your result to Andy to claim your coins."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Back porch",
      "rules": [
        "Submerge both hands in the designated ice-water container up to the wrists. No gloves or insulating materials.",
        "Maintain continuous immersion. Withdrawing either hand ends the attempt.",
        "Under 30 seconds: No coins.",
        "30 seconds: 1 Brute coin.",
        "60 seconds: 2 Brute coins.",
        "120 seconds: 3 Brute coins.",
        "One supervised attempt per participant. End the attempt at 120 seconds at the latest. You may stop at any time, and the supervisor may stop the attempt for safety. Stop immediately if pain, numbness, discoloration or other adverse symptoms occur.",
        "Guests who are intoxicated or have relevant circulation or nerve conditions should not participate.",
        "Report your result to Andy to claim your coins."
      ],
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
      "status": "final",
      "location": "Throughout the party environment — upstairs restricted.",
      "rules": [
        "Three surveillance devices have been concealed throughout the party environment. Study the intercepted intelligence dossier to determine their locations.",
        "Each device has a unique reporting code. Locate each device and retrieve its code. The devices may be found in any order.",
        "Earn 1 Cunning coin for each unique device you successfully discover. Maximum reward: 3 Cunning coins per participant.",
        "Report your findings directly to the Glorious Liaison. Be prepared to explain what you discovered, where you discovered it, and how you obtained the code.",
        "AI assistance, research and collaboration are permitted. Each contestant claiming credit must physically locate the device and retrieve its code.",
        "Leave every device in its original location and condition. Do not dismantle equipment, Leave every device in its original location and condition. Do not dismantle equipment, climb, or move heavy objects., climb, or move heavy objects.",
        "RESTRICTED SECTOR — UPSTAIRS. Entering the upper level without a homeowner or approved escort may result in immediate execution by the AI (elimination from survival).",
        "The intelligence dossier is available now. No coins may be earned before 4:00 PM Central on January 9, 2027."
      ],
      "dossierUrl": "intelligence/",
      "hideFaq": true,
      "spirit": [
        "Collaborating to solve the clues and locate the devices is encouraged. Simply providing answers to guests who did not begin the hunt with you violates the Spirit of the Game.",
        "Contestants must physically discover each device and retrieve its reporting code. The Glorious Liaison retains final adjudication authority."
      ],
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
