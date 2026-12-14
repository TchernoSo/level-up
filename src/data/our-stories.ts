// ─────────────────────────────────────────────────────────────
//  77 Social Stories: our own stories, written together.
//  These are for READING (no quiz, no points).
//
//  To add a new story, copy this template to the end of the list,
//  give it the next number, and fill it in:
//
//  {
//    number: 13,
//    emoji: '🙂',
//    title: 'Why should I …?',
//    situation: [
//      'Describe what happens, using "I". Keep it short and calm.',
//    ],
//    steps: [
//      { do: 'What I can do.', why: 'Why this step helps.' },
//    ],
//    whyItMatters: [
//      'The bigger reason, especially how other people feel.',
//    ],
//    remember: 'One kind, encouraging sentence.',
//  },
//
//  Tips: write in the first person ("I"), describe more than you
//  instruct, say what TO do (not just what not to do), and finish
//  with something positive.
// ─────────────────────────────────────────────────────────────

export interface OurStory {
  number: number
  emoji: string
  title: string
  /** What happens, written as "I…" */
  situation: string[]
  /** What I can do, each with its own "Why?" */
  steps: { do: string; why: string }[]
  /** The bigger picture */
  whyItMatters: string[]
  /** One encouraging line to finish */
  remember: string
}

export const STORY_GOAL = 77

export const ourStories: OurStory[] = [
  {
    number: 1,
    emoji: '🚪',
    title: 'How should I come into the classroom?',
    situation: [
      'Every morning, and after break and lunch, I come into my classroom.',
      'Lots of other children are coming in at the same time. My teacher wants everyone to be ready so the lesson can start.',
    ],
    steps: [
      { do: 'Walk in calmly and say hello to my teacher.', why: 'Walking keeps everyone safe in a busy room, and a hello starts the day in a friendly way.' },
      { do: 'Put my coat and bag away in the right place.', why: 'Then nobody trips over them, and I always know where my things are.' },
      { do: 'Take what I need for the lesson out of my tray.', why: 'Getting my things ready now means I won\'t miss the start of the lesson looking for them later.' },
      { do: 'Sit at my place and get my station ready.', why: 'When my desk is ready, my brain gets ready too.' },
      { do: 'Look at the board or my teacher, ready to listen.', why: 'This shows I\'m ready to learn, and the lesson can start on time.' },
    ],
    whyItMatters: [
      'When everyone comes in calmly and gets ready, the class can start straight away, and there is more time for fun things.',
      'My teacher feels happy and proud when the class is ready.',
      'I feel calm and organised instead of rushed.',
    ],
    remember: 'Coat away, tray out, sit down, eyes up. I\'m ready to learn!',
  },
  {
    number: 2,
    emoji: '🪑',
    title: 'Why should I sit nicely?',
    situation: [
      'In lessons, I sit on my chair at my table for quite a long time.',
      'Sometimes my body wants to wiggle, lean back or swing on my chair.',
    ],
    steps: [
      { do: 'Keep all four chair legs on the floor.', why: 'Swinging on a chair can make it tip over, and I could really hurt my head.' },
      { do: 'Sit with my back against the chair and my feet on the floor.', why: 'Sitting this way helps me write neatly and see the board.' },
      { do: 'Keep my hands and feet to myself.', why: 'The people next to me need their space to work too.' },
      { do: 'If I feel very wiggly, I can quietly squeeze my hands or ask for a movement break.', why: 'It\'s okay to need to move. There are calm ways to do it.' },
    ],
    whyItMatters: [
      'Sitting nicely keeps me safe.',
      'It helps me concentrate, and it doesn\'t distract the people around me.',
      'My teacher can see I\'m listening and ready to learn.',
    ],
    remember: 'Four legs down, feet on the floor. My body is calm, and my brain can learn.',
  },
  {
    number: 3,
    emoji: '💧',
    title: 'Why shouldn\'t I play with my water bottle in class?',
    situation: [
      'I keep my water bottle on my desk so I can have a drink when I\'m thirsty.',
      'Sometimes I want to fiddle with it, flip it, squeeze it or spin it.',
    ],
    steps: [
      { do: 'Use my bottle for drinking only.', why: 'That\'s what it\'s for, and it helps my brain work well.' },
      { do: 'Put the lid back on and place it at the side of my desk.', why: 'Then it won\'t get knocked over.' },
      { do: 'If my hands want something to do, I can hold my pencil or ask about a fidget tool.', why: 'There are better things to fiddle with that won\'t spill.' },
    ],
    whyItMatters: [
      'Water can spill and ruin my work and other people\'s work, books or computers.',
      'A wet floor can make someone slip and get hurt.',
      'Flipping or squeezing a bottle makes noise and distracts the people trying to learn.',
    ],
    remember: 'My water bottle is for drinking, not for playing. Sip, lid on, put it away!',
  },
  {
    number: 4,
    emoji: '🏷️',
    title: 'Why shouldn\'t I call people silly names?',
    situation: [
      'Sometimes I think of a funny name for someone, and it makes me laugh.',
      'But the other person might not find it funny at all.',
    ],
    steps: [
      { do: 'Use people\'s real names.', why: 'Our name is special to us, and using it shows respect.' },
      { do: 'Before I say something, I ask myself: “Would I like it if someone said this to me?”', why: 'This helps me stop and think about their feelings.' },
      { do: 'If I make a mistake and someone looks upset, I say sorry.', why: 'Saying sorry helps fix the hurt.' },
      { do: 'Save funny jokes for things that make everyone laugh, not about a person.', why: 'Jokes are best when nobody gets hurt.' },
    ],
    whyItMatters: [
      'Names can hurt feelings, even when I\'m only joking.',
      'The other person might feel sad, embarrassed or left out, and they may not want to play with me.',
      'Being kind with my words helps me keep good friends.',
    ],
    remember: 'I use real names and kind words. Everyone feels better, including me.',
  },
  {
    number: 5,
    emoji: '📓',
    title: 'Why does neat work in my books matter?',
    situation: [
      'In lessons, I write in my exercise books.',
      'Sometimes I rush, so my writing gets messy, or I scribble and doodle on the page.',
    ],
    steps: [
      { do: 'Write the date and title, and underline them with a ruler.', why: 'This helps me find my work again later.' },
      { do: 'Take my time and form my letters carefully.', why: 'Neat writing is easier for me and my teacher to read.' },
      { do: 'If I make a mistake, I draw one neat line through it.', why: 'Scribbles make a mess. One line keeps it tidy.' },
      { do: 'Keep doodles off my work pages.', why: 'My book is for showing what I have learnt.' },
    ],
    whyItMatters: [
      'My teacher can read my work and see how clever my ideas are.',
      'I can look back and see how much I have improved.',
      'Neat work shows that I care, and I can feel proud of it.',
    ],
    remember: 'Slow and neat beats fast and messy. My book shows my best work.',
  },
  {
    number: 6,
    emoji: '👂',
    title: 'Why should I follow instructions?',
    situation: [
      'Adults at school and at home give me instructions, like “Line up”, “Pencils down” or “Start on page 4”.',
      'Sometimes I would rather do something else, or I\'m not listening the first time.',
    ],
    steps: [
      { do: 'Stop what I\'m doing and look at the person speaking.', why: 'Then I hear the whole instruction.' },
      { do: 'Do it the first time I\'m asked.', why: 'It saves time, and nobody has to keep repeating themselves.' },
      { do: 'If I don\'t understand, I ask, “Can you say that again, please?”', why: 'Asking is much better than guessing.' },
      { do: 'If I disagree, I do it first, then talk about it calmly later.', why: 'Adults are more likely to listen when I\'m calm and polite.' },
    ],
    whyItMatters: [
      'Instructions often keep us safe, like in a fire drill or crossing the road.',
      'When everyone follows instructions, things run smoothly and there is more time for fun.',
      'Adults trust me more, and I get more freedom.',
    ],
    remember: 'Stop, look, listen, do. Following instructions helps me and everyone around me.',
  },
  {
    number: 7,
    emoji: '🤝',
    title: 'Why should I treat others the way I like to be treated?',
    situation: [
      'I like it when people are kind to me, share with me and listen to me.',
      'I don\'t like it when people are rude, push in or leave me out.',
      'Other people feel the same way I do.',
    ],
    steps: [
      { do: 'Before I act, I think: “How would I feel if someone did this to me?”', why: 'This is called putting myself in someone else\'s shoes.' },
      { do: 'Share, take turns and include others.', why: 'I like it when people do this for me.' },
      { do: 'Use kind words and a friendly voice.', why: 'Kind words make people feel good.' },
    ],
    whyItMatters: [
      'Kindness usually comes back to us. People are kinder to someone who is kind to them.',
      'It helps me make and keep friends.',
      'The classroom and playground feel happier and safer for everyone.',
    ],
    remember: 'If I wouldn\'t like it, I won\'t do it. If I would like it, I\'ll do it for others!',
  },
  {
    number: 8,
    emoji: '🙈',
    title: 'Why shouldn\'t I pull faces behind adults\' backs?',
    situation: [
      'Sometimes, when a teacher or adult turns around, I feel like pulling a silly face to make my friends laugh.',
      'It might feel funny at that moment.',
    ],
    steps: [
      { do: 'Keep my face friendly, even when the adult isn\'t looking.', why: 'Being respectful counts all the time, not just when someone is watching.' },
      { do: 'If I\'m annoyed about something, I talk about it calmly later.', why: 'Talking can fix the problem. A face behind someone\'s back can\'t.' },
      { do: 'Save silly faces for times when everyone is joining in the fun.', why: 'Silly faces are fun when they are not aimed at someone.' },
    ],
    whyItMatters: [
      'Pulling faces behind someone\'s back is disrespectful, and it can really hurt their feelings if they find out.',
      'Adults often notice more than we think!',
      'It can get my friends in trouble too, and it stops the class learning.',
      'Being trustworthy when nobody is watching is a sign of a good person.',
    ],
    remember: 'I\'m respectful even behind someone\'s back. That\'s what makes me trustworthy.',
  },
  {
    number: 9,
    emoji: '🏅',
    title: 'Why should I be proud of a good score, even if it\'s not the top score?',
    situation: [
      'Sometimes I get a really good score, like 8 out of 10, but someone else gets 10 out of 10.',
      'I can feel upset or cross, as if my score doesn\'t count.',
    ],
    steps: [
      { do: 'Look at what I got right, not just what I missed.', why: '8 out of 10 means I knew most of it. That\'s great!' },
      { do: 'Compare my score with MY last score, not someone else\'s.', why: 'Getting better than I was before is what really matters.' },
      { do: 'Look at my mistakes to see what to practise.', why: 'Mistakes show me exactly what to learn next.' },
      { do: 'Say “Well done” to someone who scored higher.', why: 'Being happy for others is a great friendship skill.' },
    ],
    whyItMatters: [
      'Everyone learns at a different speed, and everyone has different strengths.',
      'Getting upset about a good score can stop me enjoying my success.',
      'My teacher is proud of my effort, not just the number.',
    ],
    remember: 'A good score is a good score. I\'m proud of my progress!',
  },
  {
    number: 10,
    emoji: '💐',
    title: 'Why should I say thank you?',
    situation: [
      'Every day, people do things for me: they make my lunch, help me with work, hold a door open or give me a present.',
    ],
    steps: [
      { do: 'Look at the person and say “Thank you”.', why: 'Looking at them shows I really mean it.' },
      { do: 'Say what I\'m thankful for, like “Thank you for helping me with my maths.”', why: 'It shows I noticed what they did.' },
      { do: 'Remember to say thank you for small things too.', why: 'Small kind things still take time and effort.' },
    ],
    whyItMatters: [
      'Saying thank you makes people feel noticed and appreciated.',
      'People are happy to help someone who says thank you.',
      'It\'s a quick and easy way to spread kindness.',
    ],
    remember: 'Two little words, “thank you”, can make someone\'s whole day.',
  },
  {
    number: 11,
    emoji: '🤧',
    title: 'Why shouldn\'t I pick my nose?',
    situation: [
      'Sometimes my nose feels itchy or blocked, and I want to pick it with my finger.',
      'Everyone\'s nose gets bogeys. That\'s completely normal!',
    ],
    steps: [
      { do: 'Use a tissue to blow or wipe my nose.', why: 'Tissues catch the germs instead of my fingers.' },
      { do: 'Put the tissue in the bin straight away.', why: 'Then the germs go in the bin, not on the table.' },
      { do: 'Wash or clean my hands afterwards.', why: 'This stops germs spreading to other people and things.' },
      { do: 'If I don\'t have a tissue, I ask an adult for one.', why: 'Adults are happy to help, and it\'s nothing to be embarrassed about.' },
    ],
    whyItMatters: [
      'Fingers carry germs into my nose, and germs from my nose onto everything I touch, which can make people ill.',
      'Other people feel uncomfortable when they see someone picking their nose.',
      'Using a tissue helps me stay healthy, and helps others feel comfortable around me.',
    ],
    remember: 'Tissue, bin, wash my hands. Easy!',
  },
  {
    number: 12,
    emoji: '💻',
    title: 'Why should I be careful about what I type online?',
    situation: [
      'When I play games, send messages or use the internet, I type words that other people can read.',
      'Online, I can\'t see people\'s faces, so it\'s harder to tell how my words make them feel.',
    ],
    steps: [
      { do: 'Before I press send, I ask: “Would I say this to their face?”', why: 'If not, it shouldn\'t be typed either.' },
      { do: 'Never share private things like my address, school, passwords or photos.', why: 'Strangers online aren\'t always who they say they are.' },
      { do: 'If I\'m angry, I wait and calm down before I type.', why: 'Things typed in anger often get regretted.' },
      { do: 'If something online worries or upsets me, I tell a trusted adult.', why: 'I won\'t be in trouble, and adults can help.' },
    ],
    whyItMatters: [
      'Things typed online can be screenshotted and shared, and they are very hard to delete.',
      'Words on a screen can hurt just as much as words said out loud.',
      'Keeping private things private keeps me and my family safe.',
    ],
    remember: 'Think before I type. Kind, safe and private!',
  },
]
