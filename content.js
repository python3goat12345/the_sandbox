const SANDBOX_DATA = {
  site: {
    title: "THE SANDBOX",
    tagline: "JUST LISTEN.",
    status: "MOVIE 01 // IN PRODUCTION",
    startingCredits: 20
  },

  trailer: {
    title: "The Sandbox Trailer",
    description: "Current public transmission from The Sandbox.",
    thumbnail: "assets/images/episode1-trailer.jpg",
    video: "https://youtu.be/jMoj5yLZMhk",
    released: true,
    reward: 10
  },

  characters: [
    {
      name: "Emma",
      image: "assets/images/Emma.png",
      description: "A curious newcomer who refuses to accept the Sandbox's rules without asking why.",
      classified: false
    },
    {
      name: "Leo",
      image: "assets/images/Leo.png",
      description: "Cautious, sarcastic and usually the first person to point out when an idea is probably terrible.",
      classified: false
    },
    {
      name: "Morty",
      image: "",
      description: "A member of the group with a talent for finding the funny side of very bad situations.",
      classified: false
    },
    {
      name: "Frame",
      image: "assets/images/frame.png",
      description: "The strange, theatrical intelligence believed to control the Sandbox. Some of his earliest memories are missing.",
      classified: false
    },
    {
      name: "Reflight",
      image: "",
      description: "[ INFORMATION RESTRICTED // DO NOT OPEN ]",
      classified: true
    },
    {
      name: "Assistant",
      image: "",
      description: "A bright, cheerful system assistant whose idea of being helpful may not match everyone else's.",
      classified: false
    }
  ],

  models: [
    {
      id: "sandbox-logo",
      name: "Sandbox Logo Plaque",
      description: "A printable reconstruction of the Sandbox insignia.",
      image: "assets/images/sandbox-logo-model.jpg",
      file: "",
      cost: 15,
      released: false
    },
    {
      id: "emma-model",
      name: "Emma Figure",
      description: "Subject reconstruction file // EMMA.",
      image: "assets/images/emma-model.jpg",
      file: "",
      cost: 30,
      released: false
    },
    {
      id: "leo-model",
      name: "Leo Figure",
      description: "Subject reconstruction file // LEO.",
      image: "assets/images/leo-model.jpg",
      file: "",
      cost: 30,
      released: false
    },
    {
      id: "frame-model",
      name: "Frame Figure",
      description: "Entity reconstruction file // FRAME.",
      image: "assets/images/frame-model.jpg",
      file: "assets/models/frame.3mf",
      cost: 50,
      released: true
    },
    {
      id: "reflight-model",
      name: "████████",
      description: "[ FABRICATION FILE CLASSIFIED ]",
      image: "",
      file: "",
      cost: 0,
      released: false
    }
  ]
};
