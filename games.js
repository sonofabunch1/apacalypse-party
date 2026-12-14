'use strict';
// Category order and game positions are stable public navigation IDs.
const CATEGORIES=[{id:'brute',name:'Brute',description:'Physical capability',games:["Grip Strength Challenge","Ledge Hang","Ice Water Challenge","Shooting Gallery","Grenade Throw"]},{id:'cunning',name:'Cunning',description:'Resourcefulness and strategy',games:["Human or Machine","Stealth Device Planting","Mechanical Override","AI Resourcefulness Challenge","Counter Intelligence"]},{id:'ingenuity',name:'Ingenuity',description:'Technical and creative problem-solving',games:["Device Identification","Hacking Challenge","AI Image Challenge","Snap Circuits Challenge","Project RATION"]},{id:'influence',name:'Influence',description:'Persuasion and teamwork',games:["AI Interrogation","Verbal Inception","Spaceteam","The Human Network","Dress the Part"]}];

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
