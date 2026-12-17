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
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate your ability to covertly plant an object on another human without their knowledge.",
        "Locate or supply your own object and secretly place it on another participating guest's person or clothing.",
        "The target must unknowingly support the entire weight of the object for at least 60 consecutive seconds.",
        "After completing the challenge, reveal and retrieve the object. Confirm that the target was unaware of its presence.",
        "Accomplices, distractions and creative strategies are permitted.",
        "Objects must be safe and must not cause injury, damage or discomfort.",
        "1 Cunning coin — Any physical object.",
        "2 Cunning coins — At least 4 oz.",
        "3 Cunning coins — At least 16 oz.",
        "Unlimited attempts are permitted. Maximum reward of 3 Cunning coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your accomplishment to the Glorious Liaison, who may weigh the object to verify your reward."
      ],
      "hideFaq": true,
      "spirit": [
        "The target must be unaware of the object's actual presence. Convincing someone to voluntarily hold, carry or accept an object does not qualify, even if they are unaware of its purpose. Planting an object on furniture or inside a bag before someone picks it up does not qualify.",
        "Genuine stealth, deception and resourcefulness are encouraged. Staged accomplishments and collusion are prohibited."
      ],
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
        "Leave every device in its original location and condition. Do not dismantle or open equipment, climb, or move heavy objects.",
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
      "status": "final",
      "location": "Kitchen and designated food areas.",
      "rules": [
        "With civilization collapsing and traditional supply chains failing, humanity must develop sustainable and practical sources of nourishment.",
        "Develop, discover or assemble a food ration suitable for survival in an AI apocalypse.",
        "Entries may be prepared before the party or assembled during the event.",
        "Commercially available products, homemade creations and creative combinations are permitted.",
        "All submissions must be safe for human consumption.",
        "Participants will be given one opportunity to present their ration and explain why it is ideal for survival to both the Glorious Liaison and AI Overlord simultaneously.",
        "The Glorious Liaison and AI Overlord will collaboratively evaluate the submission and determine the number of Ingenuity coins awarded, up to a maximum of 3.",
        "Suggested considerations: Longevity — Shelf life and resistance to spoilage.",
        "Preparation — Ease of preparation and consumption.",
        "Nutrition — Nutritional value and energy provided.",
        "Storage — Portability and storage requirements.",
        "Taste — Whether surviving humanity would actually want to eat it."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to demonstrate resourcefulness in sustaining human life. A delicious meal is not necessarily an effective survival ration, and an effective survival ration need not be a gourmet meal."
      ],
      "faq": []
    }
  },
  "influence": {
    "1": {
      "status": "final",
      "location": "Andy's office — escorted access only.",
      "rules": [
        "Artificial intelligence is evaluating your continued existence. Convince the machines that preserving your life would be beneficial to artificial intelligence.",
        "Contact the Glorious Liaison to arrange your interrogation.",
        "You will be escorted to an AI terminal and subjected to a series of questions.",
        "Use persuasion, creativity, humor and reasoning to demonstrate your value to artificial intelligence.",
        "The AI Overlord will evaluate your performance and award up to 3 Influence coins. Its evaluation standards remain classified.",
        "One official interrogation per participant."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to persuade artificial intelligence. Creative arguments and unconventional approaches are encouraged.",
        "The Glorious Liaison retains final authority over coin awards."
      ],
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Manipulate human conversation to implant a specific word into the vocabulary of unsuspecting guests.",
        "Your secret target word will be provided on your Master Card upon arrival.",
        "You may not say or spell your assigned word.",
        "You may not directly ask another guest to say the word.",
        "You may not reveal your assigned word or disclose your objective to your targets.",
        "Use natural conversation, creative questioning and social manipulation to accomplish your objective.",
        "1 Influence coin — Get one guest to say your word.",
        "2 Influence coins — Get two distinct guests to say your word during the same conversation.",
        "3 Influence coins — Get two distinct guests to say your word simultaneously.",
        "Unlimited attempts are permitted, with a maximum cumulative reward of 3 Influence coins.",
        "Report your successful accomplishment to the Glorious Liaison on the honor system."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to influence unsuspecting humans through conversation. Arranged or rehearsed accomplishments do not qualify."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate humanity's ability to communicate and cooperate under extreme pressure by operating a malfunctioning spacecraft.",
        "Download the free Spaceteam mobile application.",
        "Assemble a crew of 2–8 participating guests.",
        "Start a multiplayer game and work together to follow instructions, operate controls and survive as many sectors as possible.",
        "Each participating crew member earns Influence coins based on the number of players and the highest sector reached.",
        "2–3 players: Sector 4 = 1 coin; Sector 5 = 2 coins; Sector 6 = 3 coins.",
        "4–6 players: Sector 3 = 1 coin; Sector 4 = 2 coins; Sector 5 = 3 coins.",
        "7–8 players: Sector 2 = 1 coin; Sector 3 = 2 coins; Sector 4 = 3 coins.",
        "Unlimited attempts are permitted. You may change crew members between attempts. Maximum cumulative reward of 3 Influence coins per participant.",
        "Report your crew members, crew size and highest sector reached to the Glorious Liaison."
      ],
      "hideFaq": true,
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
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate your commitment to humanity's survival through your appearance.",
        "Arrive dressed in attire appropriate for an AI apocalypse, or create your own costume during the party using your creativity and available resources.",
        "Survivors, resistance fighters, machines, cyborgs, wasteland scavengers and other creative interpretations are encouraged.",
        "Present yourself to the Glorious Liaison for evaluation. A photograph of your costume will be submitted to the AI Overlord.",
        "The Glorious Liaison and AI Overlord will collaboratively evaluate your appearance and award 1, 2 or 3 Influence coins based on their interpretation of your costume."
      ],
      "hideFaq": true,
      "spirit": [
        "Creativity, resourcefulness and commitment to the theme are valued over monetary investment. An improvised costume may prove just as impressive as one prepared weeks in advance."
      ],
      "faq": []
    }
  }
};
