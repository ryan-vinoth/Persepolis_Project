(function () {
  "use strict";

  const feedbackDelay = 2800;
  const themeId = document.body.dataset.themeId;
  const theme = {
    war: {
      title: "War",
      scenesUrl: "War_Scenes.html",
      sceneUrl: "War_Scene.html",
      quizUrl: "War_Quiz.html"
    },
    law: {
      title: "Law",
      scenesUrl: "Law_Scenes.html",
      sceneUrl: "Law_Scene.html",
      quizUrl: "Law_Quiz.html"
    },
    class: {
      title: "Class",
      scenesUrl: "Class_Scenes.html",
      sceneUrl: "Class_Scene.html",
      quizUrl: "Class_Quiz.html"
    }
  }[themeId];
  if (!theme) {
    throw new Error("A valid scene theme is required.");
  }
  const sceneInsightsByTheme = {
    war: {
      "1": "Marji's anxious discovery of Neda's bracelet causes her deep sadness, while her mother is shocked.",
      "2": "Marji's naive understanding of the aircraft contrasts with her father's vigilance and experience.",
      "3": "Marji is appalled by the idea that martyrdom is essential to society despite its human cost.",
      "4": "Marji discovers that her government rejected a peace settlement and chose to prolong the war."
    },
    law: {
      "1": "The Guardians' interception of Marji shows the regime's dominance, while the empty background intensifies her isolation.",
      "2": "Marji's father's calm improvisation contrasts with the officer's dominance and Marji's inexperience with such situations.",
      "3": "The veil, gears, and vines represent Marji's inner conflict between religious and secular influences.",
      "4": "The protestors' frustration contrasts with the Guardians' refusal to listen."
    },
    class: {
      "1": "Marji's shame about her family's comfort becomes defiance, then anxiety about the class contradiction in her own home.",
      "2": "Marji's father confidently enforces a class boundary in Mehri's relationship despite opposing class divisions in public.",
      "3": "Marji's defiance contrasts with her father's conformity to class rules in private.",
      "4": "Mrs. Nasrine's grief reveals the burden of the regime's wartime promises on poor families."
    }
  };
  const sceneInsights = sceneInsightsByTheme[themeId];
  const warScenes = [
    {
      id: "1",
      title: "The Missile",
      sourcePage: 142,
      image: "War_Scene1.png",
      characters: [
        {
          name: "Marji",
          x: 32,
          y: 29,
          description: "As Marji and her mother are walking away from the Baba-Levy's home, which was bombed by a ballistic missile during the Iran-Iraq War, Marji is initially anxious. She looks back for signs of what may have happened to the Baba-Levy family. This is clearly depicted through her outward-pointing eyebrows, which are the highlight of her face.\n\nShe then realizes she has found Neda's bracelet, and when she finds that it is connected to something, she gets much sadder. She covers her mouth, then her eyes are submerged, and the frame turns black to depict her sadness and anger. This scene uses a moment-to-moment transition, emphasizing small movements and recurring details to slow down the pacing (McCloud 70). It is powerful as it clearly depicts her sadness without emphasizing it directly. It makes her small movements, like covering her mouth and looking down, more significant, making the scene's simplicity even more powerful and emphasized. Her face gradually getting submerged in darkness and the emphasis on smaller parts of her face highlight how she is grieving deeply, leaving the reader to realize how deep her grief is from the darkness in the scene."
        },
        {
          name: "Marji's Mother",
          x: 43,
          y: 29,
          description: "In contrast to Marji's initial anxiety, she is shown frozen in shock with a rigid stature while pulling Marji from the house. This shows how she believes that Marji should not be exposed to such violence while also showing her vivid concern for the Baba-Levy household. Her shock shows that she has already understood what has happened, in contrast to the anxious look on Marji's face. This shows her experience with violence and deeper understanding."
        }
      ],
      questions: [
        {
          prompt: "What happened to the Baba-Levy home?",
          choices: ["It was bombed by a ballistic missile.", "It was damaged by a fire.", "It was abandoned before the war.", "It was turned into a school."],
          correct: 0
        },
        {
          prompt: "What does Marji first do as she walks away?",
          choices: ["She looks back anxiously for the family.", "She runs ahead happily.", "She waves to the soldiers.", "She refuses to leave her mother."],
          correct: 0
        },
        {
          prompt: "What does Marji find that deepens her grief?",
          choices: ["Neda's bracelet.", "A letter from her father.", "A photograph of the school.", "A piece of the missile."],
          correct: 0
        },
        {
          prompt: "How is Marji's mother portrayed?",
          choices: ["In shock as she pulls Marji away.", "Unaware of the bombing.", "Excited to return to the house.", "Calmly speaking with the neighbors."],
          correct: 0
        }
      ]
    },
    {
      id: "2",
      title: "The F-14s",
      sourcePage: 80,
      image: "War_Scene2.png",
      characters: [
        {
          name: "Marji",
          x: 57,
          y: 64,
          description: "In contrast to the previous scene, Marji's emotions change as she observes the aircraft. She is initially sad, but after she sees the aircraft, she is happy, thinking that Iran is winning. She then understands that it is not their aircraft and contemplates how the aircraft work. Her fast-changing emotions show her inexperience with aircraft, which is prevalent in this stage of her life, when she is beginning to see how wars take place."
        },
        {
          name: "Marji's Father",
          x: 45,
          y: 57,
          description: "Unlike Marji, he maintains a static emotion during the text. He is vigilant and focuses on getting the family to safety after he sees the planes. His experience as an engineer is mentioned, making this scene depict him as one who is more experienced with how wars take place. This is supported by his character throughout the text, as he is optimistic yet vigilant."
        }
      ],
      questions: [
        {
          prompt: "How does Marji first feel when she sees the aircraft?",
          choices: ["Happy, because she thinks Iran is winning.", "Angry that the family is inside.", "Bored by the aircraft.", "Certain that the war has ended."],
          correct: 0
        },
        {
          prompt: "What does Marji realize about the aircraft?",
          choices: ["They are not Iran's aircraft.", "They are carrying her family.", "They are flying to Vienna.", "They are part of a celebration."],
          correct: 0
        },
        {
          prompt: "What does Marji's father focus on after seeing the planes?",
          choices: ["Getting the family to safety.", "Finding a new school.", "Repairing the aircraft.", "Returning to the office."],
          correct: 0
        },
        {
          prompt: "What experience does Marji's father have that informs his view?",
          choices: ["He is an engineer.", "He is a pilot.", "He is a soldier.", "He is a teacher."],
          correct: 0
        }
      ]
    },
    {
      id: "3",
      title: "Veins of Society",
      sourcePage: 115,
      image: "War_Scene3.png",
      characters: [
        {
          name: "Marji",
          x: 7,
          y: 10,
          description: "Moving from her observations of the aircraft to the broader implications of war, Marji sees this belligerent slogan. She is sad and appalled by how martyrdom during the Iran-Iraq War is essential for the thriving of society. The scene's depiction of blood coming out from the soldier and his yelling shows how this is wrong. The war is supported by the government rather than being prevented."
        }
      ],
      questions: [
        {
          prompt: "What idea in the slogan appalls Marji?",
          choices: ["That martyrdom is essential for society to thrive.", "That people should leave Iran.", "That the war has already ended.", "That aircraft should be repaired."],
          correct: 0
        },
        {
          prompt: "How is Marji shown reacting to the slogan?",
          choices: ["Sad and frightened.", "Proud and excited.", "Calm and amused.", "Confused but cheerful."],
          correct: 0
        },
        {
          prompt: "What does the image of the wounded, yelling soldier emphasize?",
          choices: ["The human cost and wrongness of the violence.", "The soldier's excitement about war.", "The success of the government's policy.", "The safety of the battlefield."],
          correct: 0
        },
        {
          prompt: "According to the description, what does the scene suggest about the war?",
          choices: ["The government supports it rather than preventing it.", "The families have agreed to end it.", "The soldiers have chosen the slogan.", "The war is only a childhood misunderstanding."],
          correct: 0
        }
      ]
    },
    {
      id: "4",
      title: "The War Continues",
      sourcePage: 114,
      image: "War_Scene4.png",
      characters: [
        {
          name: "Marji",
          x: 49,
          y: 34,
          description: "This understanding of the government's role in prolonging the war continues in this scene. As she walks down the stairs to the basement, where she contemplates the changes going on around her, the background gets darker as she gets submerged in her own thoughts.\n\nWhen she sees that the government is refusing a peace settlement with Iraq but wants the war to continue, depicting the settlement as \"imposed peace,\" Marji realizes that the war was prolonged. The depiction of only a hand refusing \"imposed peace\" in the bottom-right corner incorporates amplification through simplification (McCloud 30). This technique increases the significance of elements by taking away unneccessary details (McCloud 30). The hand's dominance over the frame is increased, showing how many hands were raised in favor of this viewpoint. The government leaders are all drawn in the same way, with open mouths shouting in unison, highlighting the uniformity of government. This scene uses a moment-to-moment transition, emphasizing small movements and recurring details to slow down the pacing (McCloud 70). The societal changes Marji encounters is contrasted with the scene-to-scene transitions in her thoughts, made even more clear with the scene's simplicity. This juxtaposition highlights how rapidly her world is changing while she walks down the basement. This makes the reader more engaged with the page and understand the deeper meaning of the scene's simple details."
        }
      ],
      questions: [
        {
          prompt: "Where does Marji go to hide?",
          choices: ["The basement.", "Her father's office.", "The airport.", "The Baba-Levy home."],
          correct: 0
        },
        {
          prompt: "What does Marji learn about the peace settlement?",
          choices: ["The government refuses it and wants the war to continue.", "It has already ended the war.", "Her family has signed it.", "It sends her to Vienna."],
          correct: 0
        },
        {
          prompt: "What phrase is used to describe the settlement?",
          choices: ["Imposed peace.", "The final victory.", "A new beginning.", "A temporary truce."],
          correct: 0
        },
        {
          prompt: "What does the single hand refusing peace suggest?",
          choices: ["Many people supported refusing the settlement.", "Only Marji knew about the war.", "The government accepted the settlement.", "The crowd wanted to leave the country."],
          correct: 0
        }
      ]
    }
  ];
  const lawScenes = [
    {
      id: "1",
      title: "The Cassette Tapes",
      sourcePage: 132,
      image: "Law_Scene1.png",
      characters: [
        {
          name: "Marji",
          x: 40,
          y: 55,
          description: "After buying the cassette tapes, Marji is shown happy while listening to them, but is caught off guard by the Guardians of the Revolution. Her rigid stature in the second panel, her wide eyes, and her frozen expression are emphasized, with not much detail given to other elements. This makes them stand out as the main features of her face.\n\nAgainst the white background, her perplexed emotion stands out more clearly. This develops her character as one who is not used to such events but understands them, as shown when she details the Guardians of the Revolution below. This scene is picture-specific, with the pictures, rather than the words, primarily delivering the scene's message. The subtraction of text increases the reader's focus on Marji's perplexity. Additionally, Marji's identity as a girl gives her rebellion a different dimension, as unconventional behavior that might seem boorish in a boy could be interpreted differently in a girl (Chute 277)."
        },
        {
          name: "Guardians of the Revolution",
          x: 75,
          y: 42,
          description: "In contrast to Marji's frightened reaction, they are portrayed as tall, upright, and dominating over the scene. They are drawn in a simple fashion, with only their faces shown clearly and drawn with a frown. This highlights their disapproval of people like Marji and makes them an indication of how powerful the regime is.\n\nThis develops Marji's character by justifying her fright. The mysterious nature of what they will do is highlighted by their proximity to Marji. Furthermore, the white background has no bystanders or people who can help Marji in this situation, making this scene more mysterious."
        }
      ],
      questions: [
        {
          prompt: "Why is Marji caught off guard?",
          choices: ["The Guardians stop her after she buys cassette tapes.", "Her family leaves for Vienna.", "She forgets which store she visited.", "A neighbor asks her to hide the tapes."],
          correct: 0
        },
        {
          prompt: "Which detail emphasizes Marji's fear?",
          choices: ["Her rigid posture and wide eyes.", "Her relaxed smile and open arms.", "Her lowered head and closed eyes.", "Her hands raised in celebration."],
          correct: 0
        },
        {
          prompt: "How are the Guardians portrayed in relation to Marji?",
          choices: ["Tall and upright, dominating the panel.", "Seated at the same height as Marji.", "Far away in the background.", "Hidden behind the car."],
          correct: 0
        },
        {
          prompt: "What does the empty white background emphasize?",
          choices: ["Marji has no visible bystanders to help her.", "The street is full of onlookers.", "The Guardians are not really present.", "The scene takes place indoors."],
          correct: 0
        }
      ]
    },
    {
      id: "2",
      title: "The Wine",
      sourcePage: 109,
      image: "Law_Scene2.png",
      characters: [
        {
          name: "Marji's Father",
          x: 84,
          y: 18,
          description: "Unlike Marji's inexperience with such encounters in the previous scene, he adopts a calm stance with no sweat, no frightened emotions, and no panic, despite his close proximity to an angry officer. His stance remains the same even when Marji and her grandmother are almost caught trying to go to the house. This develops his character as a man who is used to such encounters and is adept at trying his best to be proven innocent, even when the situation is sad."
        },
        {
          name: "The Officer",
          x: 64,
          y: 26,
          description: "In contrast to Marji's father's calmness, he has a frowning, unsmiling face with a single empty text bubble above his head. This shows how he scoffs at Marji's Father's attempt to lie and is determined to prove him guilty. The scene undergoes an action-to-action transition, emphasizing the officer's sudden action from looking at Marji's father to pointing at Marji and her grandmother (McCloud 70). His finger-pointing as they try to go to the house increases his dominance over this scene. The black background makes him the only object focusing on them, and this makes their escape feel even more difficult."
        },
        {
          name: "Marji",
          x: 91,
          y: 70,
          description: "Meanwhile, Marji has wide eyes in both panels, as this is her first time covering up for her father. Her expression is more pronounced than her grandmother's. This reinforces the idea that Marji is not used to such scenarios, unlike her father.\n\nHer expression is also sad, unlike her grandmother, who is surprised. This highlights that Marji is taken off guard and feared this outcome rather than seeing it as a small shift from what she experienced before. It serves as one of many places where Marji's childhood experiences shape her character as she grows up."
        },
        {
          name: "Marji's Grandmother",
          x: 75,
          y: 63,
          description: "In comparison to Marji, she adopts similar expressions, but they are less pronounced. Her expression is surprised, unlike Marji's sadness. This highlights her experience with this work, though not explicitly mentioned. She views this as a small deviation from prior instances and will work on improvising rather than giving up."
        }
      ],
      questions: [
        {
          prompt: "How does Marji's father react to the angry officer?",
          choices: ["He remains calm and tries to appear innocent.", "He panics and runs away.", "He argues loudly with the officer.", "He leaves Marji and her grandmother behind."],
          correct: 0
        },
        {
          prompt: "What gesture makes the officer appear dominant?",
          choices: ["He points toward Marji and her grandmother.", "He turns away from the family.", "He lowers his head.", "He waves the family toward the house."],
          correct: 0
        },
        {
          prompt: "How does Marji's expression differ from her grandmother's?",
          choices: ["Marji looks sad and unsettled, while her grandmother looks surprised.", "Marji looks amused, while her grandmother looks angry.", "Marji is calm, while her grandmother is frightened.", "They both look completely relaxed."],
          correct: 0
        },
        {
          prompt: "What does the dark background help emphasize?",
          choices: ["The officer and the difficulty of escaping the encounter.", "A cheerful family celebration.", "The open countryside around the house.", "The officer's lack of authority."],
          correct: 0
        }
      ]
    },
    {
      id: "3",
      title: "The Veil",
      sourcePage: 6,
      image: "Law_Scene3.png",
      characters: [
        {
          name: "Marji",
          x: 53,
          y: 67,
          description: "Moving from her experiences with the enforcement of the law to its broader impact on her identity, half of her body is covered with a veil, and half is not. This contrast highlights her inner struggle with being religious and adopting the veil, or being secular and not. Her secular family and religious society shape this struggle.\n\nThe simple portrayal of gears on the left signifies the innovation and progressive nature favored by Marji's family, while the vines on the right signify Islamic culture. Her face is also drawn simply, having a calm, mature look rather than strong emotions. This shows her observance and reflectiveness."
        }
      ],
      questions: [
        {
          prompt: "What does the split between the veiled and uncovered halves suggest?",
          choices: ["Marji's inner struggle between religious and secular influences.", "Marji's excitement about traveling abroad.", "A disagreement between Marji and her grandmother.", "The difference between two school subjects."],
          correct: 0
        },
        {
          prompt: "What do the gears symbolize in the scene?",
          choices: ["The innovation and progress valued by Marji's family.", "The Guardians' authority over the street.", "The danger of the Iran-Iraq war.", "The family's plans to leave Iran."],
          correct: 0
        },
        {
          prompt: "What do the vines on the other side represent?",
          choices: ["Islamic culture.", "The cassette tapes Marji buys.", "The officer's suspicion.", "The protestors' demands."],
          correct: 0
        },
        {
          prompt: "What does Marji's calm expression convey?",
          choices: ["She is observant and reflective.", "She is celebrating a victory.", "She is unaware of the veil.", "She is frightened by an officer."],
          correct: 0
        }
      ]
    },
    {
      id: "4",
      title: "The Protest",
      sourcePage: 5,
      image: "Law_Scene4.png",
      characters: [
        {
          name: "Guardians of the Revolution",
          x: 24,
          y: 45,
          description: "Continuing from the conflict surrounding the veil, they are drawn in a simple way, with the panel focusing on how their eyes are closed while they advocate for the veil. As members of the government, this highlights how the government does not listen to many of the protestors, who want freedom."
        },
        {
          name: "The Protestors",
          x: 77,
          y: 47,
          description: "In contrast, the frame focuses on their upright stature, and they frown more than the Guardians of the Revolution. This exemplifies their frustration with the government, which is not observed by the Guardians of the Revolution."
        }
      ],
      questions: [
        {
          prompt: "What are the Guardians advocating for?",
          choices: ["The veil.", "The end of all demonstrations.", "The return of the monarchy.", "The release of cassette tapes."],
          correct: 0
        },
        {
          prompt: "Which detail suggests the Guardians are not listening?",
          choices: ["Their eyes are closed.", "They are standing far behind the crowd.", "They are smiling at the protestors.", "They are looking down at the street."],
          correct: 0
        },
        {
          prompt: "How are the protestors portrayed?",
          choices: ["Standing upright and frowning.", "Sitting quietly and smiling.", "Turning away from the Guardians.", "Hiding behind the crowd."],
          correct: 0
        },
        {
          prompt: "What does the contrast between the groups highlight?",
          choices: ["The struggle between government control and calls for freedom.", "Agreement between the Guardians and protestors.", "The family's calm during a private party.", "Marji's excitement about music."],
          correct: 0
        }
      ]
    }
  ];
  const classScenes = [
    {
      id: "1",
      title: "The Cadillac",
      sourcePage: 33,
      image: "Class_Scene1.png",
      characters: [
        {
          name: "Marji",
          x: 7,
          y: 67,
          description: "As the contradiction between her family's social position and their beliefs becomes apparent, her stature diminishes and her eyes are closed as she sits in her father's Cadillac. This shows how she is embarrassed to lead a life of comfort while people her age are suffering to make ends meet.\n\nHer look changes into defiance as she writes that both her shame and the revolution are due to social classes. This transition shows how she is more confident with these thoughts in private, when she is not treated differently due to her social class. She then adopts a worried look when she remembers her maid, who is from a lower social class. She is anxious that there might be a contradiction between her desire and events within her family."
        },
        {
          name: "Marji's Father",
          x: 28,
          y: 34,
          description: "In contrast to Marji's reflection on their social position, he adopts a confident stance with sunglasses as he sits in the Cadillac. This exemplifies his place in the upper class and his confidence as part of it. It suggests that he does not reflect on social classes outside of protests. It reinforces his character as a hard worker, both at home and in the workplace, who takes pride in his accomplishments."
        }
      ],
      questions: [
        {
          prompt: "Why does Marji feel ashamed while sitting in her father's Cadillac?",
          choices: ["She is comfortable while people her age struggle to make ends meet.", "She is afraid the car will be stopped by the police.", "She wants to drive the car herself.", "She thinks her father should sell it to buy music."],
          correct: 0
        },
        {
          prompt: "What does Marji identify as the reason for both her shame and the revolution?",
          choices: ["The difference between social classes.", "The lack of schools in her neighborhood.", "Her family's political disagreements.", "The war with Iraq."],
          correct: 0
        },
        {
          prompt: "What makes Marji worried after writing about social classes?",
          choices: ["Her family has a maid, which may contradict her beliefs.", "Her father has sold the Cadillac.", "Her friends have left the country.", "The revolution has ended."],
          correct: 0
        },
        {
          prompt: "What does Marji's father's confident posture and sunglasses suggest?",
          choices: ["He is comfortable and proud of his upper-class position.", "He is embarrassed to be seen in the Cadillac.", "He plans to give the car to the maid.", "He is worried that Marji will be late."],
          correct: 0
        }
      ]
    },
    {
      id: "2",
      title: "The Neighbor",
      sourcePage: 36,
      image: "Class_Scene2.png",
      characters: [
        {
          name: "Marji's Father",
          x: 49,
          y: 25,
          description: "This contradiction becomes more evident when he interacts with his neighbor. He is drawn cross-legged and casual in the first frame, then is drawn with closed eyes in the second frame as he boldly informs that Mehri is not his daughter but his maid.\n\nIn both frames, he has arched eyebrows, suggesting his confidence and desire to inform his neighbor's son. He is confident that his argument will be accepted. His portrayal stands out as it contrasts with his earlier depiction of advocating against social class. He is now almost equally confident in suggesting his maid may not love him due to their different social classes.\n\nThis contrast deepens his character, suggesting that until wider societal change, he will adhere to social classes."
        },
        {
          name: "The Neighbor's Son",
          x: 89,
          y: 25,
          description: "In response to this explanation, he is drawn with an upturned chin but a surprised gaze. He is also drawn simply, with his upturned eyebrows being emphasized. This shows how he is confused and how this was not the answer he was expecting. It shows how he believed the letters portraying Mehri as Marji's sister."
        }
      ],
      questions: [
        {
          prompt: "What does Marji's father tell the neighbor's son about Mehri?",
          choices: ["She is his maid, not his daughter.", "She is his sister.", "She has moved to another city.", "She is the neighbor's daughter."],
          correct: 0
        },
        {
          prompt: "What does Marji's father's casual posture in the first panel suggest?",
          choices: ["He feels confident and at ease.", "He is frightened of the neighbor.", "He is too tired to speak.", "He is trying to hide from the son."],
          correct: 0
        },
        {
          prompt: "How does the neighbor's son react to the explanation?",
          choices: ["He looks surprised and confused.", "He laughs and walks away.", "He appears angry and points at Marji.", "He looks bored and falls asleep."],
          correct: 0
        },
        {
          prompt: "What contradiction does the scene reveal about Marji's father?",
          choices: ["He protests against class divisions but follows them in Mehri's relationship.", "He wants the neighbor's son to marry Marji.", "He believes Mehri owns the Cadillac.", "He refuses to speak about social class."],
          correct: 0
        }
      ]
    },
    {
      id: "3",
      title: "The Letters",
      sourcePage: 37,
      image: "Class_Scene3.png",
      characters: [
        {
          name: "Marji",
          x: 72,
          y: 40,
          description: "While her father explains the social barriers surrounding Mehri, Marji is frowning in both panels, refusing to believe that the maid, Mehri, should be treated differently due to her social class. This scene uses a moment-to-moment transition, emphasizing small movements and recurring details to slow down the pacing (McCloud 70). This makes her frown more promiment. She reacts in defiance to her father's adherence to the idea that people should not marry outside their social class, as she aspires for social classes to be eliminated. The simple nature of her drawing, with only a frown, exemplifies her anger and refusal for any ambivalence."
        },
        {
          name: "Marji's Father",
          x: 24,
          y: 46,
          description: "In contrast to Marji's reaction, he presents his ideas with confidence. As only his back is shown in the panel, the focus is turned away from him and towards Marji. After presenting his bold conversation with Mehri's lover, this panel focuses on the opposite side of the argument from Marji's eyes.\n\nAs there is not much detail due to only his back being shown and his expression staying constant, the scene suggests that Marji's elders and even the protesters are staying static, hoping for wider societal change but conforming when it comes to smaller struggles."
        }
      ],
      questions: [
        {
          prompt: "How does Marji respond to her father's explanation about Mehri?",
          choices: ["She frowns and reacts defiantly.", "She smiles and agrees immediately.", "She leaves the room without listening.", "She laughs at the neighbor's son."],
          correct: 0
        },
        {
          prompt: "What reason does Marji's father give for Mehri's relationship being impossible?",
          choices: ["People are expected to stay within their own social class.", "Mehri is moving away.", "The neighbor's son is already married.", "The family must leave Iran."],
          correct: 0
        },
        {
          prompt: "What does the panel's focus on Marji's face emphasize?",
          choices: ["Her anger and refusal to accept class discrimination.", "Her excitement about the Cadillac.", "Her fear of the Guardians.", "Her indifference to Mehri."],
          correct: 0
        },
        {
          prompt: "What broader contradiction does the scene suggest?",
          choices: ["People can support social change yet conform to class rules in private.", "Everyone in the family has the same social position.", "Marji agrees that class divisions are fair.", "Social class has no effect on relationships."],
          correct: 0
        }
      ]
    },
    {
      id: "4",
      title: "The Key",
      sourcePage: 99,
      image: "Class_Scene4.png",
      characters: [
        {
          name: "Mrs. Nasrine",
          x: 22,
          y: 73,
          description: "The consequences of social class become even more apparent through Mrs. Nasrine's experience. The first scene depicts only the key in her hand against a black background. This depiction makes the situation even more challenging, as only the key in her hand is emphasized. It depicts how the regime's method of using young boys to fight in the war is dominant, with the black background offering no comfort to her.\n\nShe cries in the second panel over Marji's mother's shoulder, and this scene raises the question of what they will do to help Mrs. Nasrine."
        },
        {
          name: "Marji's Mother",
          x: 59,
          y: 42,
          description: "In response to Mrs. Nasrine's distress, she has a worried look on her face, and her eyes are wide open. The depiction of only her eyes and arched eyebrows shows her vivid concern for Mrs. Nasrine, developing her character as one who cares for the oppressed people."
        },
        {
          name: "Marji",
          x: 87,
          y: 57,
          description: "Similarly, she is drawn with open eyes and sadness in her face. The simple nature of this drawing emphasizes that she is mature enough to understand the struggles of people outside her family and social class. This resonates with her character, as she has always shown concern for the oppressed people, including her maid Mehri, her friends, and Mrs. Nasrine."
        }
      ],
      questions: [
        {
          prompt: "What does the key represent in Mrs. Nasrine's story?",
          choices: ["A promise that boys who die in the war will enter heaven.", "A key to the family's Cadillac.", "A school award for good grades.", "A way to leave Iran."],
          correct: 0
        },
        {
          prompt: "What does the black background around the key emphasize?",
          choices: ["The regime's wartime promise dominates the scene and offers little comfort.", "Mrs. Nasrine is happy about her son's school.", "The family is celebrating a holiday.", "The key is unimportant to the story."],
          correct: 0
        },
        {
          prompt: "What does Marji's mother's expression show?",
          choices: ["Concern and compassion for Mrs. Nasrine.", "Anger at Marji for speaking.", "Pride in the key.", "Indifference to Mrs. Nasrine's grief."],
          correct: 0
        },
        {
          prompt: "What does Marji's sadness suggest?",
          choices: ["She understands the struggles of people beyond her own social class.", "She wants to keep the key.", "She is embarrassed by the Cadillac.", "She does not understand why Mrs. Nasrine is crying."],
          correct: 0
        }
      ]
    }
  ];
  const scenes = {
    war: warScenes,
    law: lawScenes,
    class: classScenes
  }[themeId];

  function getScene() {
    const id = new URLSearchParams(window.location.search).get("scene");
    return scenes.find(function (scene) {
      return scene.id === id;
    });
  }

  function addLink(parent, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    parent.appendChild(link);
  }

  function renderSceneList() {
    const list = document.getElementById("theme-scenes");
    if (!list) {
      return;
    }

    const progressSummary = document.getElementById("theme-progress");
    let progress;
    try {
      progress = window.PersepolisGame.getThemeProgress(themeId);
    } catch (error) {
      if (progressSummary) {
        progressSummary.textContent = "Scene progress is unavailable: " + error.message;
      }
      return;
    }

    if (progressSummary) {
      progressSummary.textContent =
        progress.explored.length + " of " + scenes.length + " scenes explored | " +
        progress.completed.length + " of " + scenes.length + " quizzes complete";
    }

    scenes.forEach(function (scene) {
      const link = document.createElement("a");
      link.className = "scene-card";
      link.href = theme.sceneUrl + "?scene=" + scene.id;

      const image = document.createElement("img");
      image.className = "scene-image";
      image.src = scene.image;
      image.alt = scene.title;
      link.appendChild(image);

      const title = document.createElement("strong");
      title.textContent = scene.title;
      link.appendChild(title);

      const progressBadge = document.createElement("span");
      progressBadge.className = "scene-progress-badge";
      if (progress.completed.includes(scene.id)) {
        progressBadge.classList.add("is-complete");
        progressBadge.textContent = "Quiz complete";
      } else if (progress.explored.includes(scene.id)) {
        progressBadge.classList.add("is-explored");
        progressBadge.textContent = "Explored";
      } else {
        progressBadge.textContent = "Not explored";
      }
      link.appendChild(progressBadge);
      list.appendChild(link);
    });

    if (progress.completed.length === scenes.length) {
      const recapLink = document.createElement("a");
      recapLink.className = "back-link theme-recap-link";
      recapLink.href = "../Theme_Recap.html?theme=" + themeId;
      recapLink.textContent = "View Theme Recap";
      const actions = document.getElementById("scene-list-actions");
      actions.classList.add("has-multiple-actions");
      actions.appendChild(recapLink);
    }
  }

  function enableKeyboardActivation(button) {
    button.addEventListener("keydown", function (event) {
      if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
        event.preventDefault();
        button.click();
      }
    });
  }

  function createObservationActivity(character, description, onObservationSelected) {
    const activity = document.createElement("div");
    activity.className = "scene-observation";
    let observationSelected = false;

    const prompt = document.createElement("p");
    prompt.className = "scene-observation-prompt";
    prompt.textContent = "What stands out first?";
    activity.appendChild(prompt);

    const choices = document.createElement("div");
    choices.className = "scene-observation-choices";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "Choose a visual detail to notice");
    const options = ["Expression", "Gesture or Posture", "Contrast or Symbol"];
    const feedback = document.createElement("p");
    feedback.className = "scene-observation-feedback";
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;

    options.forEach(function (option) {
      const button = document.createElement("button");
      button.className = "scene-observation-choice";
      button.type = "button";
      enableKeyboardActivation(button);
      button.textContent = window.PersepolisGame.formatButtonLabel(option);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        choices.querySelectorAll("button").forEach(function (choice) {
          choice.classList.remove("is-selected");
          choice.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
        feedback.textContent =
          "The selected detail is " + option.toLowerCase() +
          ". This detail can be compared with the interpretation below.";
        feedback.hidden = false;
        description.textContent = character.description;
        description.hidden = false;
        if (!observationSelected) {
          observationSelected = true;
          onObservationSelected(character);
        }
      });
      choices.appendChild(button);
    });

    activity.appendChild(choices);
    activity.appendChild(feedback);
    return activity;
  }

  function renderScenePage() {
    const content = document.getElementById("theme-scene-content");
    if (!content) {
      return;
    }

    const scene = getScene();
    const breadcrumb = document.getElementById("theme-breadcrumb");
    if (!scene) {
      content.innerHTML =
        "<h1>Scene not found</h1><p>Choose one of the four " +
        theme.title + " scenes.</p>";
      addLink(content, theme.scenesUrl, "Back to " + theme.title + " Scenes");
      return;
    }

    document.title = scene.title + " | " + theme.title + " | Persepolis Game";
    breadcrumb.textContent = scene.title;
    const heading = document.createElement("h1");
    heading.textContent = scene.title;
    content.appendChild(heading);

    const exploredCharacters = new Set();
    let sceneExplorationComplete = false;
    const progressNote = document.createElement("p");
    progressNote.className = "scene-progress-note";
    try {
      const progress = window.PersepolisGame.getThemeProgress(themeId);
      sceneExplorationComplete = progress.explored.includes(scene.id);
      progressNote.textContent = sceneExplorationComplete
        ? "Character exploration complete"
        : "Character exploration in progress";
    } catch (error) {
      progressNote.textContent = "Scene progress could not be saved: " + error.message;
      progressNote.classList.add("progress-warning");
    }
    content.appendChild(progressNote);

    function completeCharacterObservation(character) {
      if (sceneExplorationComplete) {
        return;
      }
      exploredCharacters.add(character.name);
      if (exploredCharacters.size < scene.characters.length) {
        progressNote.textContent = exploredCharacters.size + " of " + scene.characters.length +
          " character observations complete";
        return;
      }

      try {
        window.PersepolisGame.markSceneExplored(themeId, scene.id);
        sceneExplorationComplete = true;
        progressNote.textContent = "Character exploration complete";
      } catch (error) {
        progressNote.textContent = "Scene progress could not be saved: " + error.message;
        progressNote.classList.add("progress-warning");
      }
    }

    const imageFrame = document.createElement("div");
    imageFrame.className = "character-scene";
    const image = document.createElement("img");
    image.className = "scene-image";
    image.src = scene.image;
    image.alt = scene.title;
    imageFrame.appendChild(image);

    const descriptionName = document.createElement("h2");
    descriptionName.className = "character-description-name";
    descriptionName.textContent = "Character description";
    const description = document.createElement("p");
    description.className = "character-description";
    description.textContent = "Click on a character to get started.";

    const observationContainer = document.createElement("div");
    observationContainer.className = "scene-observation-container";
    observationContainer.hidden = true;

    scene.characters.forEach(function (character) {
      const hotspot = document.createElement("button");
      hotspot.className = "character-hotspot";
      hotspot.type = "button";
      enableKeyboardActivation(hotspot);
      hotspot.style.left = character.x + "%";
      hotspot.style.top = character.y + "%";
      hotspot.setAttribute(
        "aria-label",
        window.PersepolisGame.formatButtonLabel(
          "Explore " + character.name +
          " and choose an observation before reading the description"
        )
      );
      hotspot.setAttribute("aria-pressed", "false");

      const label = document.createElement("span");
      label.className = "character-hotspot-label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = character.name;
      hotspot.appendChild(label);

      hotspot.addEventListener("click", function () {
        imageFrame.querySelectorAll(".character-hotspot").forEach(function (button) {
          button.classList.remove("is-selected");
          button.setAttribute("aria-pressed", "false");
        });
        hotspot.classList.add("is-selected");
        hotspot.setAttribute("aria-pressed", "true");
        descriptionName.textContent = character.name;
        description.textContent = "";
        description.hidden = true;
        observationContainer.replaceChildren(
          createObservationActivity(character, description, completeCharacterObservation)
        );
        observationContainer.hidden = false;
      });
      imageFrame.appendChild(hotspot);
    });
    content.appendChild(imageFrame);

    const imageCaption = document.createElement("p");
    imageCaption.className = "scene-image-caption";
    imageCaption.textContent = scene.title + " (Satrapi " + scene.sourcePage + ")";
    content.appendChild(imageCaption);

    const panel = document.createElement("section");
    panel.className = "character-description-panel";
    panel.setAttribute("aria-live", "polite");
    panel.setAttribute("aria-atomic", "true");
    panel.appendChild(descriptionName);
    panel.appendChild(observationContainer);
    panel.appendChild(description);
    content.appendChild(panel);

    const navigation = document.createElement("nav");
    addLink(navigation, theme.scenesUrl, "Back to " + theme.title + " Scenes");
    addLink(navigation, "../Persepolis_Themes.html", "Back to Themes");
    addLink(navigation, theme.quizUrl + "?scene=" + scene.id, "Take This Scene's Quiz");
    content.appendChild(navigation);
  }

  function shuffle(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      const temporary = result[index];
      result[index] = result[other];
      result[other] = temporary;
    }
    return result;
  }

  function renderQuizPage() {
    const content = document.getElementById("theme-quiz-content");
    if (!content) {
      return;
    }

    const scene = getScene();
    const breadcrumb = document.getElementById("theme-quiz-breadcrumb");
    if (!scene) {
      content.innerHTML =
        "<h1>Quiz not found</h1><p>Choose one of the " +
        theme.title + " scenes before starting a quiz.</p>";
      addLink(content, theme.scenesUrl, "Back to " + theme.title + " Scenes");
      return;
    }

    document.title = scene.title + " Quiz | " + theme.title + " | Persepolis Game";
    breadcrumb.textContent = scene.title + " Quiz";
    const questions = shuffle(scene.questions).map(function (question) {
      const choices = shuffle(question.choices.map(function (text, index) {
        return { text: text, correct: index === question.correct };
      }));
      return {
        prompt: question.prompt,
        choices: choices.map(function (choice) { return choice.text; }),
        correct: choices.findIndex(function (choice) { return choice.correct; })
      };
    });
    let questionIndex = 0;
    let themeComplete = false;
    let gameComplete = false;

    function renderProgress() {
      const progress = document.createElement("div");
      progress.className = "quiz-progress-track";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-label", "Quiz progress");
      progress.setAttribute("aria-valuemin", "1");
      progress.setAttribute("aria-valuemax", String(questions.length));
      progress.setAttribute("aria-valuenow", String(questionIndex + 1));
      questions.forEach(function (_, index) {
        const segment = document.createElement("span");
        segment.className = "quiz-progress-segment";
        if (index < questionIndex) {
          segment.classList.add("is-complete");
        } else if (index === questionIndex) {
          segment.classList.add("is-current");
        }
        progress.appendChild(segment);
      });
      return progress;
    }

    function showQuestion() {
      const question = questions[questionIndex];
      content.replaceChildren();
      content.className = "quiz-screen quiz-question-screen quiz-step-enter";
      content.removeAttribute("role");
      content.removeAttribute("aria-live");
      const progressText = document.createElement("p");
      progressText.className = "quiz-progress";
      progressText.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
      content.appendChild(progressText);
      content.appendChild(renderProgress());

      const heading = document.createElement("h1");
      heading.className = "quiz-question";
      heading.textContent = question.prompt;
      content.appendChild(heading);

      const choices = document.createElement("div");
      choices.className = "quiz-choices";
      question.choices.forEach(function (choice, index) {
        const button = document.createElement("button");
        button.className = "quiz-choice";
        button.type = "button";
        button.textContent = window.PersepolisGame.formatAnswerChoice(choice);
        button.addEventListener("click", function () {
          const correct = index === question.correct;
          let scoreMessage = "";
          try {
            window.PersepolisGame.recordAnswer(correct);
          } catch (error) {
            scoreMessage = "The result could not be saved: " + error.message;
          }
          if (questionIndex === questions.length - 1) {
            try {
              const progress = window.PersepolisGame.markQuizComplete(themeId, scene.id);
              themeComplete = progress.completed.length === scenes.length;
            } catch (error) {
              const progressMessage = "Scene completion could not be saved: " + error.message;
              scoreMessage = scoreMessage
                ? scoreMessage + " " + progressMessage
                : progressMessage;
            }
            try {
              gameComplete = window.PersepolisGame.getGameProgress().isComplete;
            } catch (error) {
              const progressMessage = "Game progress could not be loaded: " + error.message;
              scoreMessage = scoreMessage
                ? scoreMessage + " " + progressMessage
                : progressMessage;
            }
          }
          showFeedback(correct, question, scoreMessage);
        });
        choices.appendChild(button);
      });
      content.appendChild(choices);
    }

    function showFeedback(correct, question, scoreMessage) {
      content.replaceChildren();
      content.className = "quiz-screen quiz-feedback " +
        (correct ? "quiz-feedback-correct" : "quiz-feedback-incorrect") +
        " quiz-step-enter";
      content.setAttribute("role", "status");
      content.setAttribute("aria-live", "polite");
      content.appendChild(renderProgress());

      const heading = document.createElement("h1");
      heading.className = "quiz-feedback-heading";
      heading.textContent = correct ? "Correct!" : "Incorrect";
      content.appendChild(heading);
      if (!correct) {
        const answer = document.createElement("p");
        answer.className = "quiz-feedback-answer";
        answer.textContent =
          "Correct answer: " +
          window.PersepolisGame.formatAnswerChoice(question.choices[question.correct]);
        content.appendChild(answer);
      }
      if (!scoreMessage) {
        const scoreChange = document.createElement("p");
        scoreChange.className = correct ? "quiz-score-earned" : "quiz-score-deducted";
        scoreChange.textContent = correct ? "+10 points" : "-5 points";
        content.appendChild(scoreChange);
      }
      if (scoreMessage) {
        const notice = document.createElement("p");
        notice.className = "quiz-score-notice";
        notice.textContent = scoreMessage;
        content.appendChild(notice);
      }
      const explanation = document.createElement("p");
      explanation.className = "quiz-feedback-explanation";
      explanation.textContent = "Scene insight: " + sceneInsights[scene.id];
      content.appendChild(explanation);
      const countdown = document.createElement("div");
      countdown.className = "quiz-feedback-countdown";
      countdown.setAttribute("aria-hidden", "true");
      const fill = document.createElement("div");
      fill.className = "quiz-feedback-countdown-fill";
      fill.style.animationDuration = feedbackDelay + "ms";
      countdown.appendChild(fill);
      content.appendChild(countdown);
      const next = document.createElement("p");
      next.className = "quiz-next-message";
      next.textContent = questionIndex + 1 === questions.length
        ? (gameComplete
          ? "Opening the celebration..."
          : (themeComplete ? "Opening the theme recap..." : "Returning to themes..."))
        : "Next question...";
      content.appendChild(next);

      window.setTimeout(function () {
        questionIndex += 1;
        if (questionIndex === questions.length) {
          function returnToThemes() {
            if (gameComplete) {
              window.location.assign("../Game_Complete.html");
              return;
            }
            window.location.assign(themeComplete
              ? "../Theme_Recap.html?theme=" + themeId
              : "../Persepolis_Themes.html");
          }

          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            returnToThemes();
          } else {
            document.body.classList.add("page-leaving");
            window.setTimeout(returnToThemes, 180);
          }
          return;
        }
        showQuestion();
      }, feedbackDelay);
    }

    showQuestion();
  }

  renderSceneList();
  renderScenePage();
  renderQuizPage();
}());
