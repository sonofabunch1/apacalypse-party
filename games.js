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
