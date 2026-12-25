/*!
Required Notice: Copyright 2026 Kacper (KWH), https://twobuttons.gamestheory.org/
License: PolyForm Noncommercial 1.0.0, https://github.com/caspar-11-code/two-buttons-dilemma-orginal/blob/main/LICENSE
*/
// Two Buttons: every text (EN, PL, FR), the game, the map, the essays and the scenarios.

const T = {
  en: {
    brand: 'Two Buttons · KWH',
    tagline: 'one choice · KWH',
    pageTitle: 'Two Buttons: a test of who you become when no one is watching',
    pageDesc: 'An interactive moral dilemma game based on game theory and behavioral research. Choose red or blue. 16 questions that challenge whoever you think you are.',
    skipLink: 'Skip to the game',
    navLabel: 'Sections',
    langLabel: 'Language',
    homeLabel: 'All games on gamestheory.org',
    themeToLight: 'Switch to the light look',
    themeToDark: 'Switch to the dark look',
    soundOn: 'Sound is on, click to mute',
    soundOff: 'Sound is off, click to turn it on',
    tabGame: 'Game',
    tabProfile: 'Profile',
    tabResearch: 'Research',
    dilEyebrow: 'Ten scenarios',
    dilTitle: 'The same dilemma<br><em>with stakes you recognize</em>',
    dilStart: 'Start here',
    dilNext: 'Next up',
    dilOr: 'or',
    dilGo: 'Read and choose',
    dilThreshold: (p) => `Threshold ${p}%`,
    moreTitle: 'What else is in the game',
    cardQuestions: 'Every round uncovers one question that challenges your choice.',
    cardResearch: 'Surveys, laboratories, history: what people say and what they do.',
    cardEssays: 'Six texts on philosophy, game theory and history.',
    moreGames: 'More on gamestheory.org',
    shareTitle: 'Which button would your friends press?',
    shareButton: 'Send them the dilemma',
    shareText: 'Red or blue? If more than half of humanity picks blue, everyone lives. If not, only the reds survive. Which one do you press?',
    halfLine: 'needed: over 50%',
    votes: (n, text) => `${text} ${n === 1 ? 'vote' : 'votes'}`,
    allBlueAsked: 'All questions about blue are uncovered. Try the other button.',
    allRedAsked: 'All questions about red are uncovered. Try the other button.',
    compareTitle: 'Cooperation in the same situations',
    compareWorld: 'World',
    choseOtherwise: 'chose differently',
    eyebrow: 'A moral dilemma · Game theory experiment',
    title: 'Two <em>buttons</em>.<br>One choice.',
    sub: 'A test of who you become when no one is watching.',
    rulesLabel: 'Rules',
    rule1: 'If more than 50% of humanity picks blue → everyone lives.',
    rule2: 'If 50% or fewer pick blue → blues die, reds live.',
    rule3: 'If everyone picks red → everyone lives.',
    red: 'Red',
    blue: 'Blue',
    privacyNote: 'No one will ever know what you chose',
    hint: 'Each play unlocks a new question challenging your choice. 16 questions total.',
    btnResearch: 'What research shows ↗',
    btnQuestions: 'Your questions ↗',
    statsLabel: 'Your choices in this session',
    statTotal: 'Played',
    statRed: 'Red',
    statBlue: 'Blue',
    statQuestions: 'Questions',
    playAgain: 'Play again',
    seeReality: 'Research ↗',
    backToGame: 'Back to game',
    researchTitle: 'What research shows',
    researchSub: 'A collision between hypothetical morality and humanity\'s documented behavior.',
    questionsTitle: 'Questions you\'ve unlocked',
    questionsSub: 'Each play reveals one new question challenging your choice. Blue plays unlock blue-questioning. Red plays unlock red-questioning.',
    questionsCount: 'Unlocked',
    bluePlays: 'Questions challenging blue',
    redPlays: 'Questions challenging red',
    playLockedBlue: 'Play blue to unlock',
    playLockedRed: 'Play red to unlock',
    newQuestion: 'New question',
    comparison: 'Compared to research',
    yourPattern: 'Your pattern',
    mainPattern: 'The main pattern',
    allUnlocked: 'All 16 questions unlocked',
    allUnlockedHeadline: 'Each choice has its 8 weak points.',
    allUnlockedDetail: 'This game was designed so you couldn\'t win morally. Both blue and red can be dismantled with eight questions that have no clean answer. What does that say about a real situation where you\'d actually have to choose?',
    halfwayInsight: (n) => `You've unlocked ${n} questions. ${16 - n} remain. Each of them challenges a different aspect of your thinking, so all are worth seeing.`,
    closingQuote: 'The question isn\'t “what would you choose”. The question is “what would you choose, knowing most people will choose differently than they claim”.',
    footerText: 'PolyForm Noncommercial 1.0.0',
    footerPrivacy: 'Privacy',

    // Privacy / cookies
    cookieBannerText: 'This site stores a random ID locally (so your vote counts only once) and uses your country code to color the world map. No tracking, no analytics, no third parties.',
    cookieBannerAccept: 'Got it',
    cookieBannerLearn: 'Privacy details',
    privacyTitle: 'Privacy',
    privacyUpdated: 'Last updated · December 2026',
    privacyClose: 'Close',
    privacyBody: `
      <p>This game is a hobby project. It exists to make people think – not to track them. Here's exactly what happens with your data:</p>
      <h3>What we store</h3>
      <ul>
        <li><strong>A random anonymous ID</strong> in your browser's localStorage. It has no link to your name, email, IP address, or anything personal. It exists only to make sure each device casts at most one vote in the global tally.</li>
        <li><strong>Your two-letter country code</strong> (e.g. PL, US, DE), detected automatically by Cloudflare from your connection. Used only to color the world map and country rankings. We never store your city or any precise location. Your IP address is kept for about a minute, only to stop scripts from voting in bulk.</li>
        <li><strong>Your single vote</strong> (red or blue) and your answers in the ten scenarios, one each. They are saved under the random ID above, so that a device cannot vote twice, and added to everyone else's. Nothing in them points to you.</li>
        <li><strong>Your settings</strong> (language, theme, sound) stay in your browser and are never sent anywhere.</li>
      </ul>
      <h3>What we don't do</h3>
      <ul>
        <li>No analytics (no Google Analytics, no Facebook Pixel, no anything similar).</li>
        <li>No third-party cookies.</li>
        <li>No advertising or marketing trackers.</li>
        <li>No data sold or shared with anyone, ever.</li>
      </ul>
      <h3>Your rights</h3>
      <p>You can clear all data at any time by clearing your browser's localStorage for this site. You can also open an issue on GitHub if you want your country's vote count adjusted (though we cannot tell <em>which</em> vote is yours, because we don't know whose random ID is whose).</p>
      <h3>Where the data lives</h3>
      <p>On Cloudflare's infrastructure: their servers around the world deliver the page, and the votes are kept in a Cloudflare database in the European Union. The random IDs of devices that voted up to 25 December 2026 also stay in Cloudflare KV, so that none of them can vote a second time. No third-party services involved.</p>
      <h3>Contact</h3>
      <p>This is a personal project. For privacy questions, open an issue on the GitHub repository linked in the footer.</p>
    `,

    // Global stats – real votes
    liveLabel: 'Live · Real votes worldwide',
    liveExplain: 'This isn\'t just a simulation. Your <em>first</em> click is recorded into the global tally below. Subsequent plays only run the simulation. One person, one vote.',
    liveTotalLabel: 'Total votes',
    liveRedLabel: 'Picked red',
    liveBlueLabel: 'Picked blue',
    liveLoading: 'Loading global tally…',
    liveYourVote: 'Your vote was counted',
    liveAlreadyVoted: 'You already voted',
    liveOffline: 'Global tally offline · simulation still works',
    firstVoteBadge: 'Your real vote',
    firstVoteCounted: (c) => `Your first click was recorded as ${c}. From now on you\'re only running the simulation.`,
    liveResultsHeader: 'Real-world results so far',

    // Provocative threshold question (after several plays)
    thresholdQuestionLabel: 'Sit with this',
    thresholdQuestionRed: 'You picked red. What percentage of humanity choosing blue would have to be guaranteed in advance before you would press blue instead? 70%? 90%? Or never, no matter what?',
    thresholdQuestionBlue: 'You picked blue. What if only 30% of humanity would join you? Still blue? What about 10%? At what point does faith become foolishness? Or is there no such point?',
    cacheDisclaimer: 'Updates may take ~60 seconds to reflect',

    // Progress bar
    progressStatusBelow: (gap) => `Blue is <strong>${gap}%</strong> short of saving humanity. Every vote shifts the line.`,
    progressStatusAt: 'Critical threshold. Every single vote tips the balance.',
    progressStatusPassed: '✦ HUMANITY HAS PASSED THE TEST ✦',
    progressStatusPassedSub: (over) => `Blue exceeds 50% by ${over}%. If the world voted right now, everyone would live.`,

    // Easter eggs
    easterStreakTitle: 'A quiet observation',
    easterStreakBody: 'You\'ve picked red ten times in a row. Why are you still playing if you already know the answer?',
    easterBothTitle: 'Hidden question · #17',
    easterBothBody: 'You tried to press both. Like trying to live and die at once. The dilemma assumed you\'d choose. What if the most honest answer is to refuse?',
    easterNightTitle: 'Question · #18 · Night unlock',
    easterNightBody: 'It\'s 3:33 in your time zone. You should be sleeping. Or maybe the question is: who do you become at 3:33, when no one is watching, when the world is asleep, when even your own performance has gone quiet? Same red and blue. Different you.',
    easterFoundLabel: 'Hidden discovery',
    easterDismiss: 'Close',

    // Essays “Deeper”
    essaysButton: 'Essays ↗',
    essaysListTitle: 'Essays · Deeper',
    essaysListSub: 'Six texts that go further than the game. Philosophy, game theory, history. Each is a different angle, uncomfortable for every side in a different place.',
    essaysListLocked: 'Essays unlock after discovering all 16 questions and casting your vote.',
    essaysListLockedProgress: (q, hasVoted) => `${q}/16 questions · vote ${hasVoted ? 'cast' : 'not yet cast'}`,
    essaysSkipLabel: 'Or skip the game',
    essaysSkipExplain: 'The 16 questions exist for a reason: they make you doubt your choice. Skipping them is fine, but you\'ll get less out of the essays. We won\'t stop you.',
    essaysSkipNeedVote: 'You still need to cast a vote first. The essays exist as a follow-up to your decision, not a substitute for it.',
    essaysSkipBtn: 'Show me the essays anyway →',

    // Help
    helpTitle: 'How this works',
    helpUpdated: 'A short guide',
    helpClose: 'Got it',
    helpBody: `
      <h3>The basic idea</h3>
      <p>You have two buttons: <strong>red</strong> and <strong>blue</strong>. Imagine every person on Earth has the same two buttons. The rules:</p>
      <ul>
        <li>If <strong>more than 50%</strong> of humanity picks blue – everyone lives.</li>
        <li>If <strong>50% or fewer</strong> pick blue – everyone who picked blue dies. Reds live.</li>
        <li>If <strong>everyone</strong> picks red – everyone lives.</li>
      </ul>
      <p>Red is the safe choice. Blue is an act of trust in other people.</p>

      <h3>Your first click is real</h3>
      <p>Your <strong>first click</strong> on red or blue is recorded in the global counter. Every device casts at most one vote. After that, you can keep clicking – but those clicks only run a simulation. The world map and statistics show real votes from real people.</p>

      <h3>What you unlock by playing</h3>
      <ul>
        <li><strong>16 questions</strong> – every game reveals one new question that challenges your choice. Eight challenge red. Eight challenge blue. Hidden until you play.</li>
        <li><strong>Your moral profile</strong> – after 5 rounds, the game generates your archetype (Calculator, Believer, Hesitant, etc). Includes a shareable image.</li>
        <li><strong>Six essays</strong> – unlocked after all 16 questions are revealed and your vote is cast. Philosophy, game theory, history. About 3 min each.</li>
      </ul>

      <h3>The world map</h3>
      <p>The live results section shows how different countries vote (on a phone, click <em>“Show world map”</em> first). Each circle is a country: its color shows which side leads, its size shows how many people voted. Point at a circle or tap it for details. Next to the map: the most cooperative and the most self-interested countries.</p>

      <h3>Your profile</h3>
      <p>The <em>“Test yourself”</em> card shows your progress. After 5 rounds you'll get your moral type with a quote, statistics, and a downloadable image (1200×630 PNG, perfect for social media). You will find it under <em>Profile</em> at the top of the page.</p>

      <h3>Sound</h3>
      <p>The speaker icon at the top toggles all sound. By default it's on. You'll hear: short clicks when you choose, dramatic descending tone when blue dies, ascending chord when blue wins. No music, no ambient noise.</p>

      <h3>Language and look</h3>
      <p>Three languages: English, Polish and French, switchable in the top right. The site picks the language of your browser and remembers your own choice. The sun icon turns the light look on, the moon brings the dark one back.</p>

      <h3>Privacy</h3>
      <p>This site stores a random anonymous ID in your browser (so each device votes once) and uses your country code from Cloudflare for the map. No tracking, no analytics, no third parties. Click <em>Privacy</em> in the footer for full details.</p>

      <h3>Stuck? Tips:</h3>
      <ul>
        <li>If you don't want to play 16 rounds – vote at least once, then click “Essays” and you'll see an option to skip directly to them.</li>
        <li>Questions come one by one, always about the color you have just pressed. To uncover all 16, play both sides.</li>
        <li>If something looks broken, hard refresh (Ctrl+Shift+R / Cmd+Shift+R). Cache may be stale.</li>
      </ul>

      <h3>Why does this exist?</h3>
      <p>The dilemma isn't abstract. It's the exact structure of climate cooperation, vaccinations, taxes, and every collective action problem in real life. Most people <em>say</em> they'd cooperate but <em>act</em> otherwise. The game is a tool to notice the gap between your stated values and your actual behavior – when no one is watching.</p>
    `,
    essaysReadTime: 'min read',
    essaysRead: 'Read →',
    essaysBack: '← Back to essays',
    essaysNext: 'Next essay →',
    essaysSourcesLabel: 'Sources and further reading',

    essays: [
      {
        id: 'kant-mill',
        number: 1,
        title: 'Kant vs Mill',
        eyebrow: 'Philosophy · deontological vs utilitarian ethics',
        readTime: 3,
        content: `<p>Two of the greatest moral philosophers of the 19th century would have answered this dilemma in completely opposite ways. And both would be right – within their own systems.</p>

<h3>Kant: blue is the only possible answer</h3>
<p>The categorical imperative goes roughly: <em>“act only according to that maxim by which you can at the same time will that it should become a universal law.”</em> When you pick red, you're saying in effect: <em>“I want everyone to save themselves at the cost of risk to others.”</em> But if everyone chose that way, the risk would vanish – everyone would survive. Kant would say: <strong>the logic of your choice undoes its own justification</strong>.</p>
<p>Kant's second formulation cuts even deeper: <em>“treat humanity always as an end, never merely as a means.”</em> Picking red means treating other people's lives as acceptable losses for your safety. Blue is the only choice in which no one becomes collateral to your calculation.</p>

<h3>Mill: red is rationally correct</h3>
<p>John Stuart Mill, father of utilitarianism, sees it differently. What matters is <strong>aggregate good</strong>. If the probability that more than 50% of humanity will pick blue is low – and every empirical study says it is – then the expected value of blue for you is negative. You lose your life, and your single vote saves no one, because there won't be enough blues anyway.</p>
<p>Mill says: <strong>your individual sacrifice doesn't change the math</strong>. Given that, the rational decision is red – it minimises suffering (yours) and creates no additional good (too few blues either way).</p>

<h3>Where they part</h3>
<p>Kant judges <em>intent</em>. Mill judges <em>consequences</em>. If a blue choice turns out to be a catastrophe (all blues die), Mill says: “you chose wrongly.” Kant says: “you chose well, the world failed you.”</p>
<p>This distinction isn't academic. Every consequential moral decision in your life – voting, whistleblowing, putting yourself at risk for a stranger – requires a choice: <strong>do I judge myself by intent, or by outcome?</strong></p>

<h3>A third way: virtue</h3>
<p>Aristotle would say both are wrong to try to compress morality into a rule or a formula. The question isn't “what's right in this situation,” but “what kind of person do I want to be?” Blue or red – which choice fits the person you're trying to become?</p>
<p>That's a question no study or simulation can answer for you.</p>`,
        sources: [
          { name: 'Kant – Groundwork of the Metaphysics of Morals (1785)', url: 'https://en.wikipedia.org/wiki/Categorical_imperative' },
          { name: 'Mill – Utilitarianism (1863)', url: 'https://en.wikipedia.org/wiki/Utilitarianism_(book)' },
          { name: 'Stanford Encyclopedia – Deontological Ethics', url: 'https://plato.stanford.edu/entries/ethics-deontological/' }
        ]
      },
      {
        id: 'schelling',
        number: 2,
        title: 'Schelling and the focal point',
        eyebrow: 'Game theory · why red feels “obvious”',
        readTime: 3,
        content: `<p>Thomas Schelling won the Nobel Prize in economics in 2005 for showing that people can coordinate <strong>without communication</strong>. The experiment was simple: two strangers must meet in New York on some day. They can't contact each other. Where do they go, and at what time?</p>
<p>Most answer without hesitation: <strong>Grand Central Station, at noon</strong>. Because it's “obvious.” Schelling called this a <em>focal point</em> – a coordination point people converge on by themselves when no other coordination is available.</p>

<h3>Red is the focal point of two buttons</h3>
<p>In our dilemma, red is the <em>dominant strategy</em> in game-theoretic terms – it wins or ties in every possible scenario. But something more important is also true: it's <strong>obvious</strong>. Everyone sees it as safe. Everyone assumes others see it as safe. So everyone picks it – and is right, because everyone else picks it.</p>
<p>The same self-reinforcing belief that “everyone will pick red” produces the reality in which everyone picks red. <strong>Blue requires an assumption no one has grounds to make</strong>: that more than half of unknown people will trust other unknown people.</p>

<h3>Every social movement has been a fight over the focal point</h3>
<p>Think about women's suffrage in the 19th century. The first women voting in New Zealand (1893) didn't change the math – they shifted the focal point. They showed that “women don't vote” wasn't a law of nature, just a default expectation. When the expectation broke, coordination suddenly pushed in the other direction.</p>
<p>The same with LGBT rights, vaccinations, smoking in restaurants, masks in Asia. <strong>Most social change is focal point shifts</strong>, not changes in fundamental morality.</p>

<h3>Why they usually fail</h3>
<p>Schelling also showed focal points are stable. Changing one requires enormous energy and usually coordination from leaders, institutions, media. <strong>A single individual “blue vote” never shifts the focal point</strong> – it can at best be a brick in the foundation of a new one.</p>
<p>This is why heroic individual sacrifice rarely works. The world doesn't need your blue vote as a moral gesture. The world needs a million blue votes <em>simultaneously</em>, ideally with PR and institutional backing. Anything else is romance.</p>

<h3>The brutal conclusion</h3>
<p>So if you pick blue in the real world – in elections, in taxes, on climate – and lose, that <strong>doesn't mean you chose wrongly</strong>. It means the focal point isn't ready yet. Your task is double: pick blue, <em>and</em> work to shift everyone else's expectations. Either alone is insufficient.</p>`,
        sources: [
          { name: 'Schelling – The Strategy of Conflict (1960)', url: 'https://en.wikipedia.org/wiki/Thomas_Schelling' },
          { name: 'Focal point (Schelling) – Wikipedia', url: 'https://en.wikipedia.org/wiki/Focal_point_(game_theory)' },
          { name: 'Nobel Prize 2005 – citation', url: 'https://www.nobelprize.org/prizes/economic-sciences/2005/summary/' }
        ]
      },
      {
        id: 'climate-vaccines-taxes',
        number: 3,
        title: 'Climate, vaccines, taxes',
        eyebrow: 'Politics · your choice returns, every day',
        readTime: 3,
        content: `<p>The two-button dilemma isn't abstract. It's the structure of every global coordination problem – and you're choosing within it daily, without knowing.</p>

<h3>Climate – country as player</h3>
<p>Germany cuts emissions? Other countries should too. If everyone cuts – everyone wins (climate target met, planet stays habitable). If only Germany cuts – they lose economically, climate changes anyway (because China, US, India picked red).</p>
<p>Each country individually has <strong>incentive to pick red</strong> – protect their economy, wait for others to do the work. Together – everyone loses. That's why the Paris Agreement has such pathetic implementation statistics. Everyone signed, but everyone says “my sacrifices must be proportional to others',” and no one jumps first.</p>

<h3>Vaccines – free riders</h3>
<p>Herd immunity requires roughly 70-95% vaccinated (depending on disease). Once that threshold's hit, <strong>even unvaccinated are protected</strong>, because the virus can't spread. That's blue winning.</p>
<p>But for an individual the logic is different. If 70% of others are vaccinated, I can skip the vaccine and piggyback on their immunity. Less risk (vaccine side effects), same protection. That's red.</p>
<p>When too many people think this way, herd immunity collapses. <strong>Measles returns, having been eradicated by 2000</strong>. Individual red collectively kills its own children.</p>

<h3>Taxes – culture of blue</h3>
<p>Everyone pays taxes honestly? Working state, infrastructure, healthcare, education. Blue victory.</p>
<p>Every individual has incentive to game it – under-report income, hide transactions, route through foreign accounts. Calculation simple: 0% chance of detection × 0% penalty = 0% cost. Pure savings.</p>
<p>Scandinavia works not because Scandinavians are morally superior. It works because <strong>they built a culture of blue</strong> – control systems, social norms, transparency (in Norway anyone can look up your salary and what you paid). Blue there isn't an act of heroism, just the default focal point.</p>

<h3>What this game won't teach you</h3>
<p>Here a single decision is isolated – you click, the result tallies. In real life, <strong>none of these choices are isolated</strong>. Each is built on culture, norms, institutions, trust which either exist or don't.</p>
<p>That's why people who click blue in the abstract still optimise their taxes, still fly, still externalise social costs in real life. Not from hypocrisy – from calculation in an environment where the focal point is red.</p>
<p>Want to change your choice? Change the environment in which you choose first.</p>`,
        sources: [
          { name: 'Tragedy of the commons – Hardin (1968)', url: 'https://en.wikipedia.org/wiki/Tragedy_of_the_commons' },
          { name: 'Public goods game – experiments', url: 'https://en.wikipedia.org/wiki/Public_goods_game' },
          { name: 'Fehr & Gächter – punishment in cooperation games (2000)', url: 'https://www.nature.com/articles/415137a' },
          { name: 'Stiglitz – global public goods', url: 'https://www8.gsb.columbia.edu/faculty/jstiglitz/' }
        ]
      },
      {
        id: 'switzerland',
        number: 4,
        title: 'Why Switzerland works',
        eyebrow: 'Institutions · why “strong leader” always loses to procedures',
        readTime: 3,
        content: `<p>Switzerland hasn't had a coup in 175 years. No civil war since 1847. Functions in the middle of Europe, surrounded by four imperial neighbours (historically), with four official languages and six major religions – and nobody finds this remarkable.</p>
<p>It's not an accident. It's the cleanest demonstration that <strong>enforced blue beats voluntary red</strong>.</p>

<h3>What the Swiss did differently</h3>
<p>They have no strong leader. The Federal Council consists of seven people, each rotating into the presidential role for a year. Most Swiss can't name their presidents.</p>
<p>They have referenda for every major change. Citizens vote 4 times a year on specific bills. Canton St. Gallen can have different laws than Geneva.</p>
<p>Their army is a militia. Every man under 30 has a gun at home (seriously). But gun violence is lower than most of Europe. Because <strong>guns aren't the problem</strong> – culture is.</p>

<h3>What this has to do with two buttons</h3>
<p>A situation where everyone <em>has to</em> pick blue – because the system, law, courts, institutions force it – is stable in a way voluntary blue never will be.</p>
<p>Pakistan is full of people who'd individually click blue. But when a general clicks red and seizes power, everyone else loses the choice. Myanmar, Egypt, Congo – these aren't countries where people are morally worse. They're countries where <strong>mechanisms forcing blue are missing</strong>.</p>
<p>Democracy, separation of powers, independent courts, free media – these are technologies that force blue coordination. Without them any single player (general, oligarch, politician) can always click red and destroy everyone else's outcome.</p>

<h3>The “if only we had a good leader” trap</h3>
<p>You still hear the argument: “Poland / USA / Germany / whatever – we need a <em>strong leader</em>, someone who'll really sort things out.”</p>
<p>Every such argument is a request for a single player who could click red and force their choice against the system. Sounds attractive when <em>your</em> beliefs are the strong leader – but is catastrophic when the next strong leader is on the opposite side.</p>
<p>Switzerland doesn't need a strong leader. Because the system already forces each person individually toward blue. <strong>It's the only durable cooperation technology humanity has invented</strong>.</p>

<h3>Why it's hard to copy</h3>
<p>Unfortunately. Swiss federalism is the result of 700 years of history, religious war trauma, mountainous geography that made centralisation hard, plus neutrality that spared them both world wars. You can't just import it.</p>
<p>But one thing is learnable: <strong>don't trust anyone who promises a single person will solve your problems</strong>. If the solution requires one strong player, that means the system is weak – and sooner or later that player will be someone you didn't want.</p>`,
        sources: [
          { name: 'Swiss federalism – Wikipedia', url: 'https://en.wikipedia.org/wiki/Switzerland' },
          { name: 'Direct democracy in Switzerland', url: 'https://en.wikipedia.org/wiki/Voting_in_Switzerland' },
          { name: 'Acemoglu & Robinson – “Why Nations Fail” (2012)', url: 'https://en.wikipedia.org/wiki/Why_Nations_Fail' },
          { name: 'Fukuyama – “Origins of Political Order”', url: 'https://en.wikipedia.org/wiki/The_Origins_of_Political_Order' }
        ]
      },
      {
        id: 'warsaw-uprising',
        number: 5,
        title: 'The Warsaw Uprising and calculation',
        eyebrow: 'History · when blue is the only choice, despite everything',
        readTime: 3,
        content: `<p>August 1st, 1944. Polish Home Army command issues “Operation Tempest” – uprising in Warsaw. 200,000 people facing the German army. The Soviet Red Army stands on the other side of the Vistula river. And waits.</p>
<p>63 days later, Warsaw lies in ruins. 18,000 Home Army soldiers dead, 25,000 wounded, 180,000 civilians dead. The city razed – Germans systematically blew up every building after capitulation.</p>
<p>From a pure utilitarian calculation: <strong>the uprising was a catastrophe</strong>. Mill would say: it shouldn't have started. Too many casualties, too few chances, wrong moment.</p>

<h3>But Mill is wrong here</h3>
<p>Colonel Antoni Chruściel “Monter,” uprising commander, knew the statistics. Knew about the Soviets across the river. Knew the Allies wouldn't help effectively. Knew the chances of winning were slim.</p>
<p>He chose blue.</p>
<p>Because the argument for the uprising wasn't utilitarian. The argument was: <strong>“Poland must liberate itself, or it will never really be Polish.”</strong> It wasn't a cost-benefit calculation. It was a decision about who we want to be as a nation.</p>

<h3>What's blue here, what's red</h3>
<p>Red in 1944: wait. Let the Soviets liberate. Thousands of Poles will survive, the city will stand. Let someone else pay the price.</p>
<p>Blue: now, despite everything. Without guarantees. Without calculations. Because some things are more important than survival.</p>
<p>The two-button game was inverted here: <strong>the insurgents knew blue would lose</strong>. They picked it anyway. This wasn't a game where “someone has to trust.” This was a decision that some values exist for which probability calculations don't matter.</p>

<h3>Why it still hurts</h3>
<p>80 years later, Poles still argue about it. Was the uprising heroism or madness? Did the High Command have moral right to send young people to die? Did it accelerate Warsaw's fall, or – opposite – prove Poland exists?</p>
<p>There's no clean answer. <strong>Because every answer chooses between two moral systems that are fundamentally contradictory</strong>.</p>
<p>Mill: the sacrifices made no sense. They didn't help. Suspending the uprising would have saved 200,000 lives.</p>
<p>Kant: the sacrifices were an act of dignity. They showed the world Poland decides for itself. Without them, Poland would be a country that waited to be liberated by others. Maybe safer, but a different nation.</p>

<h3>Connection to two buttons</h3>
<p>Every person clicking blue in the game who got defeated – stands in the same line as the Warsaw insurgents. The statistics say it was pointless. Mill says it was pointless. But if history is so, then no liberation movement in history was right in its first generation.</p>
<p><strong>Blue in the face of certain defeat isn't a calculation error</strong>. It's a declaration that some values exceed survival. You can call it madness. You can call it sanctity. Hard to hold both at once.</p>
<p>But one thing is sure: a country that never has such people stops existing too – just slower and more quietly.</p>`,
        sources: [
          { name: 'Warsaw Uprising Museum', url: 'https://www.1944.pl/en' },
          { name: 'Norman Davies – “Rising \'44”', url: 'https://en.wikipedia.org/wiki/Rising_%2744:_The_Battle_for_Warsaw' },
          { name: 'Warsaw Uprising – historical debate', url: 'https://en.wikipedia.org/wiki/Warsaw_Uprising' }
        ]
      },
      {
        id: 'forced-collective',
        number: 6,
        title: 'When “the collective” kills',
        eyebrow: 'History · the dark side of forced blue',
        readTime: 3,
        content: `<p>Blue as a choice looks beautiful in the abstract. Collective action, solidarity, saving everyone. Most leftist political thought is built on the assumption that more coordination = more good.</p>
<p>But 20th century history shows something uncomfortable: <strong>forced blue is often worse than voluntary red</strong>. Sometimes by orders of magnitude.</p>

<h3>The Great Leap Forward, China, 1958-1962</h3>
<p>Mao Zedong proclaimed: every village becomes a commune, everyone works for the collective, private fields disappear, private stoves disappear, everyone gives their things to the common good. This was meant to be blue's triumph – coordination that would lift China out of poverty within a decade.</p>
<p>Result: <strong>15-55 million dead from starvation</strong> (estimates vary). The worst famine in human history. Not from drought – from policy. Peasants burned their tools because they were being requisitioned. Adults died in the fields because nobody had motivation to farm land they didn't own.</p>

<h3>Pol Pot and Year Zero, Cambodia, 1975-1979</h3>
<p>The Khmer Rouge proclaimed: collective agrarian society, everything from scratch. Cities were emptied in 24 hours – millions on foot to the countryside. Money was abolished. Religion abolished. Intelligentsia abolished (literally – those who wore glasses died). Family abolished.</p>
<p>Result in 4 years: <strong>1.5-2 million dead</strong>, out of a population of 8 million. One in four Cambodians. This was meant to be the triumph of equality and the collective.</p>

<h3>Soviet collectivisation, USSR, 1929-1933</h3>
<p>Stalin proclaimed: private farms vanish, everything becomes a kolkhoz. Kulaks (wealthier peasants) – class enemy. Their property confiscated, they themselves exiled or killed.</p>
<p>The Holodomor in Ukraine – <strong>3-7 million dead</strong> in 1932-33. Grain was exported to the West while Ukrainians starved. This was meant to be social progress.</p>

<h3>The pattern repeats</h3>
<p>All three cases share the same structure:</p>
<ul>
<li>Blue is officially mandatory (collective ownership, collective good)</li>
<li>Anyone choosing red (hiding grain, fleeing, keeping tools) is a “traitor of the cause”</li>
<li>The system permits no voluntary blue – only enforced blue</li>
<li>Result: <strong>mass death, far greater than any red world would produce</strong></li>
</ul>

<h3>Why this happens</h3>
<p>Voluntary blue requires trust, which is built slowly. It requires institutions that enforce rules without crushing people. It requires accepting that some won't cooperate – and that's OK.</p>
<p><strong>Forced blue is an attempt to achieve trust's outcome without building trust</strong>. Except trust can't be forced. The attempt always produces the same thing: terror, denunciations, death of those who “don't get it.”</p>

<h3>Connection to two buttons</h3>
<p>Blue in the game is uncomfortable: it requires trust, you risk your life. But at least it's <strong>your choice</strong>. You can pick red and no one kills you for it.</p>
<p>Forced blue removes the choice. It sounds like solving the coordination problem (“everyone just <em>has to</em> pick blue!”), but is worse than the problem. It trades statistical risk of death for certain death for those the system deems “insufficiently blue.”</p>
<p>Every person clicking blue in the game and thinking “if only we could <em>force</em> everyone to blue” – is at the start of the road to the Great Famine. Uncomfortable, but true.</p>
<p><strong>Trust that can't be voluntarily chosen isn't trust.</strong></p>`,
        sources: [
          { name: 'Great Leap Forward – Wikipedia', url: 'https://en.wikipedia.org/wiki/Great_Leap_Forward' },
          { name: 'Pol Pot and the Khmer Rouge', url: 'https://en.wikipedia.org/wiki/Khmer_Rouge' },
          { name: 'Holodomor (Ukrainian famine)', url: 'https://en.wikipedia.org/wiki/Holodomor' },
          { name: 'Hayek – “The Road to Serfdom” (1944)', url: 'https://en.wikipedia.org/wiki/The_Road_to_Serfdom' },
          { name: 'Frank Dikötter – “Mao\'s Great Famine”', url: 'https://en.wikipedia.org/wiki/Mao%27s_Great_Famine' }
        ]
      }
    ],

    // Self-test CTA
    selfTestTitle: 'Test yourself · earn your badge',
    selfTestSub: 'Play 5 rounds. We\'ll show you who you are. Share the result.',
    selfTestSubReady: 'Your moral profile is ready. Tap to see and share.',
    selfTestSubProgress: (n) => `${5 - n} more ${5 - n === 1 ? 'round' : 'rounds'} to unlock your profile.`,

    // Personality types
    personalityEyebrow: 'Your moral profile',
    personalityLockedTitle: 'Profile locked',
    personalityLockedSub: 'Play at least 5 rounds to unlock your moral type and shareable badge.',
    personalityLockedProgress: (n) => `${n} / 5 rounds played`,
    personalityCopyLink: 'Copy result',
    personalityDownload: 'Download image',
    personalityCopied: 'Copied!',
    personalityShareText: (name) => `I'm ${name} according to gamestheory.org. What about you?`,
    personalityStatRounds: 'Rounds played',
    personalityStatRed: 'Red',
    personalityStatBlue: 'Blue',
    personalityBack: 'Back to game',
    personalityButtonShort: 'Your profile',
    imageRoundsLabel: 'ROUNDS',
    imageRedLabel: 'RED',
    imageBlueLabel: 'BLUE',
    imageTagline: 'A test of who you become when no one is watching',

    // The 8 personality archetypes
    archetypes: {
      calculator: {
        name: 'The <em>Calculator</em>',
        tagline: 'Cold logic, no illusions.',
        quote: '“I trust my math, not my species.”',
        desc: 'You picked red almost every time. Game theory says you\'re right – red is the dominant strategy. But you didn\'t hesitate, didn\'t even flinch. That\'s not just rationality, that\'s a worldview: trust your math, not your species.'
      },
      pragmatist: {
        name: 'The <em>Pragmatist</em>',
        tagline: 'Mostly safe, occasionally hopeful.',
        quote: '“I do the math, but a part of me still hopes.”',
        desc: 'You leaned red but tried blue at least once. You understand the math, but a part of you wonders what would happen if you took the leap. That tension is where most people actually live.'
      },
      hesitant: {
        name: 'The <em>Hesitant</em>',
        tagline: 'Torn between two worlds.',
        quote: '“Certainty would be a lie. So I sit with the question.”',
        desc: 'Almost 50/50. You don\'t have a clean answer – and that\'s honest. Most people who claim certainty are performing. You sat with the discomfort of a real dilemma. That\'s rarer than you think.'
      },
      believer: {
        name: 'The <em>Believer</em>',
        tagline: 'Faith in people over guarantee.',
        quote: '“I\'d rather be wrong with hope than right alone.”',
        desc: 'You picked blue more often than red. You bet on humanity even knowing the math. Maybe you\'re an idealist. Maybe you just refuse to be the kind of person who saves themselves while others die. Either way, you chose meaning over odds.'
      },
      martyr: {
        name: 'The <em>Martyr</em>',
        tagline: 'All in. Every time.',
        quote: '“If I have to choose between living alone and dying with others, I already chose.”',
        desc: 'Almost every click was blue. Either you have radical faith in collective action – or you\'ve decided the moral cost of choosing red is too high to bear. In real life, your kind is rare. Movements are built on people like you.'
      },
      performer: {
        name: 'The <em>Performer</em>',
        tagline: 'Says one thing, does another.',
        quote: '“I find out who I am one click at a time.”',
        desc: 'You picked blue then red, then blue again. Maybe you\'re testing the game. Maybe you\'re testing yourself. Either way, your behavior reveals what surveys hide: even our best intentions don\'t survive contact with cost.'
      },
      observer: {
        name: 'The <em>Observer</em>',
        tagline: 'Watching, but not yet committed.',
        quote: '“Before I act, I want to understand what acting means.”',
        desc: 'You\'re still finding your pattern. You haven\'t yet shown your hand – and maybe that\'s the most honest place to be. Keep playing. The pattern will reveal itself.'
      }
    },

    // Map
    mapToggleShow: 'Show world map ↗',
    mapToggleHide: 'Hide map',
    mapHeader: 'Cooperation across countries',
    mapLegendRed: '≤25% blue',
    mapLegendBlue: '≥75% blue',
    mapNoData: 'No data yet',
    mapTopBlue: 'Most cooperative',
    mapTopRed: 'Most self-interested',
    mapMinVotes: 'min. 5 votes',
    mapTooltipBlue: 'blue',

    // Result messages
    resultRedBlueWon: { title: 'You live.', sub: 'Humanity chose trust. The blues saved everyone, including you.', mood: 'shame', detail: (p) => `${p}% chose blue. You were saved by people you didn't trust. No one will know, but you will.` },
    resultRedAllRed: { title: 'You live.', sub: 'Everyone picked red. Nobody died.', mood: 'neutral', detail: () => 'Perfect coordination through distrust. Everyone thought just like you. No one risked anything for anyone, but everyone lives. Is that a victory?' },
    resultRedBlueDied: { title: 'You live.', sub: (p) => `${p}% picked blue. They\'re all dead now.`, mood: 'heavy', detail: () => 'Your calculation was correct. Billions just died because they trusted. You were right. Does that help you sleep?' },
    resultBlueWon: { title: 'You all live.', sub: (p) => `Everyone. ${p}% picked blue.`, mood: 'triumph', detail: () => 'You trusted, and you were right. Humanity passed the test. This is a rare scenario, but it just happened. Would you risk it again next time?' },
    resultBlueDied: { title: 'You\'re dead.', sub: (p) => `Only ${p}% picked blue. Not enough.`, mood: 'death', detail: () => 'Reds live. You died for an idea most didn\'t share. Your death saved no one. No one will ever know you chose blue.' },

    // Research comparison
    comparisonBlue: 'In a meta-analysis of 130 prisoner\'s dilemma experiments (Sally 1995), the average cooperation rate was ~47%. You picked blue, like almost half of the participants. In real-stake scenarios, cooperation drops far below it.',
    comparisonRed: 'In a meta-analysis of 130 prisoner\'s dilemma experiments (Sally 1995), the average cooperation rate was ~47%, which means ~53% choose to defect. You\'re in that majority. This is the statistical norm, not the exception.',

    // Pattern insights
    patternHigh: (p) => `${p}% blue. That\'s what surveys say. Not what experiments show.`,
    patternMid: (p) => `${p}% blue – close to the cooperation rate in laboratory prisoner\'s dilemmas (~47%).`,
    patternLow: (p) => `${p}% blue. The simulation works: your self-preservation instinct is active.`,
    patternVeryLow: (p) => `${p}% blue. Consistently self-interested. In a survey, you\'d probably say otherwise.`,

    // Verdict in research panel
    verdictHigh: (p) => `You pick blue ${p}% of the time – well above the laboratory average (~47%). Either unusually strong faith in humanity, or awareness this is just a simulation. In real scenarios, most people who say “I'd pick blue” change their answer when the risk becomes real.`,
    verdictMid: (p) => `You pick blue ${p}% of the time – close to laboratory prisoner\'s dilemma rates (~47%). Statistically typical behavior.`,
    verdictLow: (p) => `You pick blue ${p}% of the time – below the lab average. The simulation is real enough to you that your self-preservation instinct activates.`,
    verdictVeryLow: (p) => `You pick blue ${p}% of the time – far below average. Consistently self-interested. In a survey, 95% of people would say “I'd risk myself for others sometimes”. Your choices say otherwise.`,

    // Research data points
    researchData: [
      { label: 'In surveys (declared)', headline: '~70% say “I\'d help a stranger in danger”', detail: 'Hypothetical surveys are choices without cost. People consistently declare high altruism.' },
      { label: 'In the laboratory (prisoner\'s dilemma)', headline: '~47% choose cooperation', detail: 'Sally (1995), meta-analysis of 130 experiments. When decisions start having consequences, cooperation drops sharply from declared willingness.' },
      { label: 'In experiments (bystander effect)', headline: '31% help when they think 4 other witnesses are present', detail: 'Darley & Latané (1968). When alone, 85% help; with one other, 62%; with four others, only 31%. “Someone else will do it” – diffusion of responsibility.' },
      { label: 'In history (Holocaust, occupied Europe)', headline: 'Far below 1% of population actively hid Jews', detail: 'Oliner & Oliner (1988). When the stakes are real death, the percentage of those willing to sacrifice is microscopic.' },
      { label: 'In reality (COVID mask compliance)', headline: 'Japan ~85% / Germany ~65% / US ~50%', detail: 'Same dilemma, same virus, different outcomes (self-reported, varying by period). Cooperation isn\'t a constant of “humanity” – it depends on culture and institutional trust.' },
      { label: 'In economics (public goods game)', headline: 'Cooperation: ~50% → ~10% after 10 rounds', detail: 'Fehr & Gächter (2000). Without punishment for free riders, cooperation decays – out of frustration, not greed.' }
    ],
    mainPatternHeadline: 'The more real the risk, the less cooperation.',
    mainPatternDetail: '70% in surveys. ~47% in the lab. Far below 1% in occupied Europe. Hypothetical morality and real choices are two different systems. When you pick blue in this game, you\'re in the first. If the stakes were real, most people jump to the second.',

    // Scenarios – concrete real-world coordination dilemmas
    scenariosCtaSub: 'Ten situations from real life: a strike, a boycott, an uprising. Same structure as the buttons. Different gut response.',
    scenariosCtaSubInProgress: (n, total) => `${n}/${total} answered. Continue where you left off.`,
    scenariosCtaSubDone: 'You\'ve answered all ten. See your full summary.',
    scenariosListTitle: 'Scenarios',
    scenariosListSub: 'Ten real-world situations with the same structure as the core game: coordination thresholds, asymmetric risk, no clean answer. Each one shows how the world voted.',
    scenariosListBack: '← Back to scenarios',
    scenariosNext: 'Next scenario →',
    scenariosNotVoted: 'Not voted',
    scenariosThresholdLabel: (pct) => `Threshold: ${pct}% must cooperate`,
    scenariosResultHeader: 'How the world voted',
    scenariosResultThresholdMet: (pct, threshold) => `${pct}% chose to cooperate. The threshold was ${threshold}%. Coordination succeeded.`,
    scenariosResultThresholdMissed: (pct, threshold) => `${pct}% chose to cooperate. The threshold was ${threshold}%. Coordination failed.`,
    scenariosYouCooperated: 'You cooperated.',
    scenariosYouDefected: 'You defected.',
    scenariosCount: (n, total) => `${n}/${total} answered`,
    scenariosCompletionTitle: 'Your choice summary',
    scenariosCompletionLockedTitle: 'Not all answered yet',
    scenariosCompletionLockedSub: (n, total) => `You\'ve answered ${n} of ${total} scenarios. Finish them all to see your full summary.`,
    scenariosSignatureLabel: 'YOUR CHOICES SO FAR',
    scenariosSignatureCooperated: (n, answered, total) => `You cooperated in ${n} of ${answered} answered situations (${total} total)`,
    scenariosTopCooperateLabel: 'Where you stood out: cooperation',
    scenariosTopCooperateSub: 'Situations where your cooperation was most ahead of the global average.',
    scenariosTopDefectLabel: 'Where you stood out: self-interest',
    scenariosTopDefectSub: 'Situations where you defected while most players cooperated.',
    scenariosTopNone: 'Nothing notable on this side.',
    scenariosViewSignature: 'See your summary',
    scenariosBackToList: '← Back to scenarios',
    scenariosYourScoreLabel: 'You',
    scenariosNoStatsYet: 'Not enough global data yet to compare.',

    scenarios: {
      strike: {
        title: 'The strike',
        short: 'Workplace · 200 people',
        cooperate: 'Strike',
        defect: 'Go to work',
        context: `Your workplace just fired 12 people for organizing a union – illegally, but the courts will take years. The remaining 200 of you have one shot: a coordinated walkout tomorrow morning.`,
        stakes: `If <strong>more than 60%</strong> of you walk out, the company backs down – fired workers come back, no one loses their job. If fewer walk out, those who struck get fired. Those who showed up keep their jobs.`,
        ask: 'Tomorrow morning – strike, or go to work?',
        cooperateLabel: 'I strike',
        defectLabel: 'I go in',
        interpretCooperateWin: 'You stood with the others and the threshold held. Twelve people kept their jobs because of choices like yours. Easy in hindsight – but the morning of, no one knew which way it would tip.',
        interpretCooperateLose: 'You stood. Not enough others did. Now you\'re looking for work, and the people who showed up to the office that morning are still inside. The math says you made the wrong individual call. Something else might say otherwise.',
        interpretDefectWin: 'You went to work. Others struck – enough of them – and you kept your job. So did everyone else. You benefit from a victory you weren\'t part of. There\'s a name for that in coordination theory: free rider.',
        interpretDefectLose: 'You went to work. Not enough struck. The fired stay fired. You\'re fine – same job, same desk, same paycheck. The 12 are gone. You did the rational thing.'
      },

      evacuation: {
        title: 'The evacuation',
        short: 'Coastal city · hurricane warning',
        cooperate: 'Wait for my district\'s window',
        defect: 'Leave immediately',
        context: `A category 4 hurricane will make landfall in 36 hours. Authorities have published a staged evacuation plan: each district has its own departure window, spread across the next 18 hours. Two highways out. If everyone leaves at once, both jam solid and no one gets out. If people stick to the schedule, the city empties cleanly.`,
        stakes: `If <strong>more than 65%</strong> follow the staged plan and wait for their window, traffic flows and the whole city evacuates in time – including those who left early. If fewer follow the plan, the highways gridlock the moment panic spreads. The people who left immediately are gone before it locks up. The people waiting for their window get caught in the storm in their cars.`,
        ask: 'Do you wait for your scheduled window, or pack the car now?',
        cooperateLabel: 'I wait for my window',
        defectLabel: 'I leave now',
        interpretCooperateWin: 'You waited for your window. Enough others did too. The highways stayed flowing. Your district\'s convoy moved out smoothly two hours later. Even the last district made it. The city emptied without anyone dying in their car. That\'s how good coordination feels – anticlimactic.',
        interpretCooperateLose: 'You waited for your window. Most didn\'t. By the time your district\'s slot came, both highways were a parking lot. You spent six hours moving four kilometers, then the storm hit. The radio is full of names you recognize. The people who panicked early are safe in motels three states over.',
        interpretDefectWin: 'You bolted at the first warning. Most stayed disciplined. The roads stayed clear because the schedule worked, and you got out before anyone noticed. You saved yourself the wait. The cooperators paid the time cost so you didn\'t have to.',
        interpretDefectLose: 'You bolted at the first warning. So did most. By the time the staged plan would have started, the highways were a wall of metal. The wind picks up while you\'re still in traffic, four kilometers from your house. You weren\'t wrong to leave. Everyone else made the same call.'
      },

      shelter: {
        title: 'The shelter',
        short: 'Nuclear shelter · 100 people · 70 spots',
        cooperate: 'Step outside',
        defect: 'Stay inside',
        context: `A radioactive cloud is six hours out. The community shelter holds 100 people but only has filtered air for 70. If everyone crowds in, oxygen runs out within a day and everyone suffocates. If 30 people leave to take their chances on the surface, the rest survive.`,
        stakes: `This one is reversed. <strong>At least 30%</strong> must volunteer to leave. If too many stay, all 100 die. The volunteers face fallout exposure – they may live, may not. The ones who stay are guaranteed safe, but only if enough others leave.`,
        ask: 'Do you step outside, or stay where it\'s safe?',
        cooperateLabel: 'I leave',
        defectLabel: 'I stay',
        interpretCooperateWin: 'You walked out. Enough others did too. The 70 inside lived because of you. Some of you made it through the fallout. Some didn\'t. There\'s no medal. No one outside the shelter ever knew your name.',
        interpretCooperateLose: 'You walked out. Almost no one followed. The shelter sealed with too many inside – they all suffocated within 18 hours. You\'re on the surface, irradiated, alone. Your sacrifice prevented nothing.',
        interpretDefectWin: 'You stayed. Just enough others left that you survived. You owe your life to people who walked out into a poisoned sky so you wouldn\'t. You will not see them again.',
        interpretDefectLose: 'You stayed. So did almost everyone else. The shelter ran out of air. You were one of 100 people who chose certain mutual death over uncertain individual sacrifice. The math was visible. So was the answer.'
      },

      boycott: {
        title: 'The boycott',
        short: 'Retail chain · documented labor abuses',
        cooperate: 'Boycott',
        defect: 'Keep shopping',
        context: `A major retail chain has been caught – repeatedly, with documentation – paying foreign workers below subsistence wages and crushing union efforts with violence. A coordinated boycott is being organized. The store is the cheapest option in your area.`,
        stakes: `If <strong>more than 35%</strong> of regular customers boycott for three months, the company shifts policy publicly to recover sales. If fewer participate, prices rise slightly for those who switched stores, and the company waits out the news cycle.`,
        ask: 'Do you boycott, or keep shopping where it\'s cheap?',
        cooperateLabel: 'I boycott',
        defectLabel: 'I keep shopping',
        interpretCooperateWin: 'You switched stores. Enough others did. The company announced policy reforms in week ten. Whether the reforms are real or PR theatre is its own question. But you were part of why they had to choose.',
        interpretCooperateLose: 'You switched stores. The boycott fizzled. You spent three months paying more for groceries to make a point that, statistically, was not made. The company\'s sales held. Their lawyers are pleased.',
        interpretDefectWin: 'You kept shopping. Others boycotted – enough – and the company changed. You got cheap groceries through the entire campaign and the moral payoff at the end. There is a word for that.',
        interpretDefectLose: 'You kept shopping. So did most. The boycott didn\'t reach threshold. Workers in distant warehouses still earn what they earned before. Your weekly receipts are unchanged. So is your conscience, more or less.'
      },

      whistleblower: {
        title: 'The whistleblower vote',
        short: 'Accounting team · 12 know · joint disclosure',
        cooperate: 'Sign on',
        defect: 'Stay quiet',
        context: `You\'re one of 12 accountants who\'ve found systematic fraud – billions in falsified statements. A joint disclosure to regulators offers legal protection only if at least 7 of you sign. Solo whistleblowers face retaliation: legal harassment, blacklisting, sometimes worse.`,
        stakes: `If <strong>at least 58%</strong> sign together, all 12 of you are protected by whistleblower statutes – the company can\'t retaliate. If fewer sign, those who did face the full force of the company\'s lawyers. Those who stayed quiet are professionally fine.`,
        ask: 'Do you sign the joint disclosure?',
        cooperateLabel: 'I sign',
        defectLabel: 'I don\'t',
        interpretCooperateWin: 'You signed. Eight others did. The disclosure went out with legal cover. The fraud collapsed in court. You\'ll be unemployable in finance for two years, then you\'ll be fine. Some of your colleagues won\'t be.',
        interpretCooperateLose: 'You signed. Five did. The protection threshold wasn\'t met. The company\'s lawyers are filing against you personally. You\'ll be in court for years. The fraud continues. Your colleagues who stayed quiet got promoted.',
        interpretDefectWin: 'You stayed quiet. The seven who signed got protection. The fraud collapsed. You kept your job through the whole thing – quietly, with deniability. Your name doesn\'t appear in any of the news coverage. That\'s exactly what you wanted.',
        interpretDefectLose: 'You stayed quiet. So did most of the others. The disclosure didn\'t go out. The fraud continues. You go to work tomorrow morning and see the same people doing the same thing. You did nothing wrong. Technically.'
      },

      donor: {
        title: 'The bone marrow registry',
        short: 'Population · stem cell donor pool',
        cooperate: 'Register',
        defect: 'Skip it',
        context: `Bone marrow transplants need genetic matches. Most patients with rare types never find a donor. Registration is free, the cheek swab takes 90 seconds – but if matched, you\'ll spend a day in a clinic and feel sore for a week.`,
        stakes: `If <strong>at least 50%</strong> of healthy adults register, almost every patient with leukemia or lymphoma finds a match in time. Below that threshold, matching gets statistically rare – patients with rare types die waiting.`,
        ask: 'Do you register?',
        cooperateLabel: 'I register',
        defectLabel: 'I skip',
        interpretCooperateWin: 'You\'re on the registry. Enough others are too. Most patients get matched in time. Maybe you\'ll get a call in seven years. Maybe you won\'t. The cost was a swab. The payoff is statistical.',
        interpretCooperateLose: 'You\'re on the registry. Few others are. Match rates are still poor. People with rare genetic types still die waiting. Your registration is genuinely useless unless coverage improves. But it\'s harmless to keep.',
        interpretDefectWin: 'You didn\'t register. Enough others did. Patients get matched. The system works without you. You saved 90 seconds and a possible day in a clinic. The math is in your favor.',
        interpretDefectLose: 'You didn\'t register. Coverage stayed below threshold. Patients with rare types continue to die waiting. You\'re individually blameless – the registry isn\'t enforced, the cost is real, the benefit to any one donor is zero. The collective just doesn\'t survive that logic.'
      },

      fishery: {
        title: 'The shared fishery',
        short: 'Coastal village · fishing fleet',
        cooperate: 'Stay within limits',
        defect: 'Catch what you can',
        context: `Your village has fished these waters for generations. The fish stocks are now depleted. Scientists say if everyone catches less than the legal limit, the stocks recover in five years. If too many ignore the limit, the fishery collapses permanently within two seasons.`,
        stakes: `If <strong>more than 70%</strong> stay within the limit, stocks recover and everyone fishes again. If fewer follow the rule, those who restrained themselves lose income for nothing – the collapse happens anyway, and those who fished hard got rich first.`,
        ask: 'Do you fish within the limit, or catch what you can?',
        cooperateLabel: 'Within limits',
        defectLabel: 'Catch what I can',
        interpretCooperateWin: 'You stayed within the limit. Most others did too. The stocks recovered. Your kids will fish these waters. You made less money for five years and got everything back. Slowly.',
        interpretCooperateLose: 'You stayed within the limit. Many didn\'t. The fishery collapsed in 14 months. You earned less than the others during the collapse – they got rich first. Now the waters are empty. Your boat is rotting at the dock and your kids are leaving for the city to find work. You followed the rule. You were poorer for it. Then you were poor with everyone else.',
        interpretDefectWin: 'You fished hard. Most stayed within the limit. The stocks recovered despite your overcatch. You made twice what your neighbors made for five years. You\'re now richer. The math says you played it perfectly.',
        interpretDefectLose: 'You fished hard. So did most. The collapse came in 14 months. You made good money for a year, nothing for the rest of your life. The waters are dead. Your boat is for sale.'
      },

      blacklist: {
        title: 'The blacklist',
        short: 'Industry · sexual harassment claim',
        cooperate: 'Speak up',
        defect: 'Stay quiet',
        context: `A senior executive in your industry has harassed multiple women over the years. There\'s an open call: anyone who has experienced or witnessed it can sign a public letter. The executive is powerful – companies that employ signatories tend to lose contracts.`,
        stakes: `If <strong>at least 50%</strong> of women in the industry who know sign, the social cost of retaliating becomes too high – companies can\'t fire all of them, the executive\'s position becomes untenable. If fewer sign, signatories get quietly informally blacklisted. Those who stayed quiet keep their careers.`,
        ask: 'Do you sign the letter?',
        cooperateLabel: 'I sign',
        defectLabel: 'I don\'t',
        interpretCooperateWin: 'You signed. So did enough others. The letter became unignorable. The executive is gone. You\'re still working – different company, same field. Some of the signatories aren\'t. The math worked. The personal cost was real.',
        interpretCooperateLose: 'You signed. Few others did. The letter died in the news cycle. The executive is still there. You\'re looking for work. The companies that didn\'t officially blacklist you also didn\'t call you back. There\'s no proof, but you\'ve worked in this industry long enough to know.',
        interpretDefectWin: 'You stayed quiet. Enough others signed. The executive is gone. You kept your job, your contracts, your career. Some signatories paid a price for what you also benefited from. Their names are on a public letter. Yours isn\'t.',
        interpretDefectLose: 'You stayed quiet. So did most. The letter never reached threshold. The executive is still there. You still have your career. So does he.'
      },

      climate: {
        title: 'The climate strike',
        short: 'Country · emissions reduction commitment',
        cooperate: 'Cut consumption',
        defect: 'Carry on',
        context: `Climate models show that if 50% of high-emitting populations halve their personal carbon footprint within five years, warming stays survivable. Cutting means real changes: less flying, less meat, smaller cars, smaller homes. Defecting means the convenience you have today.`,
        stakes: `If <strong>at least 50%</strong> halve emissions, the planet stays livable for the next century – slightly diminished, mostly habitable. If fewer cut, the cuts cost the cooperators (less consumption, less travel, less wealth) without preventing the disaster. The defectors live their normal lives until everything fails at once.`,
        ask: 'Do you cut your consumption now, or wait?',
        cooperateLabel: 'I cut',
        defectLabel: 'I keep going',
        interpretCooperateWin: 'You cut. Enough others did. The 1.5°C target slipped, but not by enough to matter. Your kids will live in a slightly poorer, slightly more functional world. You gave up vacations and steaks for that. Most of them won\'t know.',
        interpretCooperateLose: 'You cut. Most didn\'t. The planet warmed past the threshold. Your sacrifices changed nothing. You ate less meat and flew less for nothing measurable. The atmosphere doesn\'t care about intent.',
        interpretDefectWin: 'You kept your normal life. Others cut enough that the planet held. You got vacations, comfort, the full menu – and a livable future. Free riding worked perfectly. The cooperators may or may not feel cheated. They\'re too polite to say.',
        interpretDefectLose: 'You kept consuming. So did most. The threshold passed. The decade of disasters is starting now. You enjoyed two more decades of normal life, and now everyone faces what comes next together. There were warnings.'
      },

      uprising: {
        title: 'The uprising',
        short: 'Occupied city · resistance call',
        cooperate: 'Fight',
        defect: 'Stay home',
        context: `Your city has been occupied for four years. The resistance has called for an armed uprising in two days. Soviet forces are 30 km east – close enough to support, but they\'re waiting. If the uprising holds the city for a week, history is rewritten. If it doesn\'t, the city is destroyed and tens of thousands die.`,
        stakes: `If <strong>at least 50%</strong> of fighting-age civilians take up arms, the city holds long enough that the Soviets must intervene or lose face – political pressure makes them advance. If fewer fight, the resistance is crushed, the city is razed in retaliation. Those who stayed home survive – quieter, smaller, occupied.`,
        ask: 'Do you fight, or stay home with your family?',
        cooperateLabel: 'I fight',
        defectLabel: 'I stay home',
        interpretCooperateWin: 'You fought. Enough others did. The Soviets advanced. The occupation ended. The city is half-destroyed but free. You and your friends will be in textbooks. Some of your friends won\'t make it to those textbooks. You\'re alive. You can\'t shake what you saw.',
        interpretCooperateLose: 'You fought. Not enough did. After 63 days, the city fell. You\'re dead, or you\'re in a camp, or you\'re hiding in rubble while engineers dynamite what\'s left. The Soviets watched from across the river. Historians will still call this a victory of meaning. You don\'t get to read them.',
        interpretDefectWin: 'You stayed home. The fighting was savage but enough did go. The Soviets advanced, the occupation ended. The city is rebuilding. The names of the dead are on a wall you walk past sometimes. Your name isn\'t there.',
        interpretDefectLose: 'You stayed home. So did most. The uprising failed within weeks. The reprisals took 200,000 civilians. You\'re alive only because you weren\'t worth singling out. Your city is rubble. The men who fought are corpses or refugees. You\'ll grow old in the ruins.'
      }
    },

    // Questions
    questionsBlue: [
      'If you truly trusted humanity, the risk would be zero. Were your hands trembling when you clicked?',
      'Soldiers who threw themselves on grenades for their squadmates also “chose blue”. But they knew who they were saving. You\'re choosing for anonymous billions. Same thing – or entirely different?',
      'Blue is a choice of solidarity – or moral performance for yourself? No one will know how you chose. So who are you choosing for?',
      'If this dilemma was only about people you politically disagree with – would you still pick blue?',
      'Kant would say: a moral act is one you\'d choose even knowing you\'ll bear the consequences. Did you choose blue because of that – or because it\'s just a game?',
      'If 99% of humanity were to pick red, your death as a blue would save no one. Would you still pick blue, knowing that in advance?',
      'Real history: far below 1% of populations in occupied Europe actively hid Jews at risk to their lives. You just clicked blue. Are you in that fraction – or do you click differently when there\'s no cost?',
      'You picked blue despite your own suspicions about human nature. Because if you truly believed in the collective, you wouldn\'t need to constantly fix it.'
    ],
    questionsRed: [
      'Perfect logic. But imagine the scenario where a million blues just died, and you live because of your self-interest. How does that feel?',
      'Red is the choice of rational self-interest. Are you ready to call yourself that, looking in the mirror?',
      'If everyone picks red, everyone lives. But someone has to trust first. Are you that someone – or the one who waits for someone else to take the risk?',
      'Resistance fighters chose blue. People who hid refugees chose blue. Are you proud you chose differently than them?',
      'Red is a guarantee of survival. Blue is an act of faith. Are there any moments in your life where you chose faith over guarantee?',
      'You say “we\'re all in this together”. But red separates your fate from everyone else\'s. Do you still feel part of the community?',
      'A possible consequence of red: you live, knowing humanity failed the test. When that happens – is it a victory, or confirmation of your worst suspicions about yourself and others?',
      'If you knew your child chose blue – and you chose red – how would you feel?'
    ]
  },
  pl: {
    brand: 'Dwa przyciski · KWH',
    tagline: 'jeden wybór · KWH',
    pageTitle: 'Dwa przyciski: test tego, kim się stajesz, kiedy nikt nie patrzy',
    pageDesc: 'Interaktywna gra z dylematem moralnym, oparta na teorii gier i badaniach behawioralnych. Wybierz czerwony albo niebieski. 16 pytań, które podważają to, za kogo się uważasz.',
    skipLink: 'Przejdź do gry',
    navLabel: 'Działy',
    langLabel: 'Język',
    homeLabel: 'Wszystkie gry na gamestheory.org',
    themeToLight: 'Włącz jasny wygląd',
    themeToDark: 'Włącz ciemny wygląd',
    soundOn: 'Dźwięk włączony, kliknij, żeby wyłączyć',
    soundOff: 'Dźwięk wyłączony, kliknij, żeby włączyć',
    tabGame: 'Gra',
    tabProfile: 'Profil',
    tabResearch: 'Badania',
    dilEyebrow: 'Dziesięć scenariuszy',
    dilTitle: 'Ten sam dylemat<br><em>w sytuacjach, które znasz</em>',
    dilStart: 'Zacznij tutaj',
    dilNext: 'Następny',
    dilOr: 'czy',
    dilGo: 'Przeczytaj i wybierz',
    dilThreshold: (p) => `Próg ${p}%`,
    moreTitle: 'Co jeszcze znajdziesz w grze',
    cardQuestions: 'Każda runda odkrywa jedno pytanie, które podważa twój wybór.',
    cardResearch: 'Ankiety, laboratoria, historia: co ludzie mówią, a co robią.',
    cardEssays: 'Sześć tekstów o filozofii, teorii gier i historii.',
    moreGames: 'Więcej na gamestheory.org',
    shareTitle: 'Który przycisk nacisnęliby twoi znajomi?',
    shareButton: 'Wyślij im ten dylemat',
    shareText: 'Czerwony czy niebieski? Jeśli ponad połowa ludzkości wybierze niebieski, przeżyją wszyscy. Jeśli nie, przeżyją tylko czerwoni. Co wciskasz?',
    halfLine: 'potrzeba: ponad 50%',
    votes: (n, text) => `${text} ${n === 1 ? 'głos' : (n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'głosy' : 'głosów')}`,
    allBlueAsked: 'Wszystkie pytania o niebieski już odkryte. Spróbuj drugiego przycisku.',
    allRedAsked: 'Wszystkie pytania o czerwony już odkryte. Spróbuj drugiego przycisku.',
    compareTitle: 'Kooperacja w tych samych sytuacjach',
    compareWorld: 'Świat',
    choseOtherwise: 'wybrało inaczej',
    eyebrow: 'Dylemat moralny · eksperyment z teorii gier',
    title: 'Dwa <em>przyciski</em>.<br>Jeden wybór.',
    sub: 'Test tego, kim się stajesz, kiedy nikt nie patrzy.',
    rulesLabel: 'Zasady',
    rule1: 'Jeśli ponad 50% ludzkości wybierze niebieski → wszyscy żyją.',
    rule2: 'Jeśli 50% lub mniej → niebiescy giną, czerwoni żyją.',
    rule3: 'Jeśli wszyscy wybiorą czerwony → wszyscy żyją.',
    red: 'Czerwony',
    blue: 'Niebieski',
    privacyNote: 'Nikt nigdy się nie dowie, co wybrałeś',
    hint: 'Każda gra odsłania nowe pytanie podważające twój wybór. Łącznie 16 pytań.',
    btnResearch: 'Co mówią badania ↗',
    btnQuestions: 'Twoje pytania ↗',
    statsLabel: 'Twoje wybory w tej sesji',
    statTotal: 'Rozegrane',
    statRed: 'Czerwony',
    statBlue: 'Niebieski',
    statQuestions: 'Pytania',
    playAgain: 'Zagraj znowu',
    seeReality: 'Badania ↗',
    backToGame: 'Wróć do gry',
    researchTitle: 'Co mówią badania',
    researchSub: 'Zderzenie hipotetycznej moralności z udokumentowanym zachowaniem ludzi.',
    questionsTitle: 'Pytania, które odsłoniłeś',
    questionsSub: 'Każda gra odkrywa jedno nowe pytanie podważające twój wybór. Niebieski odkrywa pytania o niebieski, czerwony pytania o czerwony.',
    questionsCount: 'Odkryte',
    bluePlays: 'Pytania kwestionujące niebieski',
    redPlays: 'Pytania kwestionujące czerwony',
    playLockedBlue: 'Zagraj na niebieskim, żeby odkryć',
    playLockedRed: 'Zagraj na czerwonym, żeby odkryć',
    newQuestion: 'Nowe pytanie',
    comparison: 'Porównanie z badaniami',
    yourPattern: 'Twój wzorzec',
    mainPattern: 'Wzorzec główny',
    allUnlocked: 'Wszystkie 16 pytań odkryte',
    allUnlockedHeadline: 'Każdy wybór ma swoje 8 punktów słabych.',
    allUnlockedDetail: 'To była gra zaprojektowana tak, żebyś nie mógł wygrać moralnie. Zarówno niebieski, jak i czerwony można rozłożyć ośmioma pytaniami, na które nie ma czystej odpowiedzi. Co to mówi o sytuacji, w której naprawdę musiałbyś wybrać?',
    halfwayInsight: (n) => `Odkryłeś już ${n} pytań. Zostało ${16 - n}. Każde podważa inny aspekt twojego myślenia, więc warto poznać wszystkie.`,
    closingQuote: 'Pytanie nie brzmi „co byś wybrał”. Pytanie brzmi „co byś wybrał, wiedząc, że większość wybierze odwrotnie, niż deklaruje”.',
    footerText: 'PolyForm Noncommercial 1.0.0',
    footerPrivacy: 'Prywatność',

    // Prywatność / ciasteczka
    cookieBannerText: 'Ta strona zapisuje lokalnie losowy identyfikator (żeby twój głos liczył się tylko raz) i używa kodu twojego kraju do pokolorowania mapy świata. Bez śledzenia, bez analityki, bez stron trzecich.',
    cookieBannerAccept: 'Rozumiem',
    cookieBannerLearn: 'Szczegóły',
    privacyTitle: 'Prywatność',
    privacyUpdated: 'Ostatnia aktualizacja · grudzień 2026',
    privacyClose: 'Zamknij',
    privacyBody: `
      <p>Ta gra to projekt hobbystyczny. Istnieje po to, żeby skłonić ludzi do myślenia – a nie żeby ich śledzić. Oto, co dokładnie dzieje się z twoimi danymi:</p>
      <h3>Co przechowujemy</h3>
      <ul>
        <li><strong>Losowy anonimowy identyfikator</strong> w localStorage twojej przeglądarki. Nie ma żadnego powiązania z twoim imieniem, mailem, adresem IP ani niczym osobistym. Istnieje tylko po to, żeby każde urządzenie oddało maksymalnie jeden głos w globalnej statystyce.</li>
        <li><strong>Dwuliterowy kod twojego kraju</strong> (np. PL, US, DE), wykryty automatycznie przez Cloudflare z twojego połączenia. Używany tylko do kolorowania mapy świata i rankingów krajów. Nigdy nie przechowujemy twojego miasta ani żadnej dokładnej lokalizacji. Adres IP zostaje na około minutę, tylko po to, żeby skrypty nie głosowały hurtem.</li>
        <li><strong>Twój pojedynczy głos</strong> (czerwony lub niebieski) i odpowiedzi w dziesięciu scenariuszach, po jednej w każdym. Są zapisane pod losowym identyfikatorem, żeby urządzenie nie głosowało dwa razy, i dodane do głosów wszystkich innych. Nic w nich nie wskazuje na ciebie.</li>
        <li><strong>Twoje ustawienia</strong> (język, motyw, dźwięk) zostają w przeglądarce i nigdzie nie są wysyłane.</li>
      </ul>
      <h3>Czego nie robimy</h3>
      <ul>
        <li>Brak analityki (nie używamy Google Analytics, Facebook Pixel, ani niczego podobnego).</li>
        <li>Brak ciasteczek stron trzecich.</li>
        <li>Brak trackerów reklamowych ani marketingowych.</li>
        <li>Żadne dane nie są sprzedawane ani udostępniane komukolwiek.</li>
      </ul>
      <h3>Twoje prawa</h3>
      <p>Możesz wyczyścić wszystkie dane w dowolnym momencie, czyszcząc localStorage tej strony w swojej przeglądarce. Możesz też otworzyć zgłoszenie na GitHubie, jeśli chcesz, żeby liczba głosów z twojego kraju została skorygowana (choć nie wiemy, <em>który</em> głos jest twój, bo nie wiemy, czyj jest który losowy identyfikator).</p>
      <h3>Gdzie żyją dane</h3>
      <p>Na infrastrukturze Cloudflare: stronę wysyłają ich serwery na całym świecie, a głosy są w bazie danych Cloudflare na terenie Unii Europejskiej. Losowe identyfikatory urządzeń, które głosowały do 25 grudnia 2026, zostają też w Cloudflare KV, żeby żadne z nich nie zagłosowało drugi raz. Żadne usługi stron trzecich nie są zaangażowane.</p>
      <h3>Kontakt</h3>
      <p>To jest projekt osobisty. W kwestii prywatności otwórz zgłoszenie w repozytorium GitHub linkowanym w stopce.</p>
    `,

    // Globalne statystyki – realne głosy
    liveLabel: 'Na żywo · Realne głosy z całego świata',
    liveExplain: 'To nie tylko symulacja. Twój <em>pierwszy</em> klik trafia do globalnej statystyki poniżej. Każda kolejna gra to już tylko symulacja. Jedna osoba, jeden głos.',
    liveTotalLabel: 'Wszystkich głosów',
    liveRedLabel: 'Wybrało czerwony',
    liveBlueLabel: 'Wybrało niebieski',
    liveLoading: 'Ładowanie globalnych statystyk…',
    liveYourVote: 'Twój głos został zarejestrowany',
    liveAlreadyVoted: 'Już głosowałeś',
    liveOffline: 'Globalne statystyki niedostępne · symulacja działa',
    firstVoteBadge: 'Twój realny głos',
    firstVoteCounted: (c) => `Twój pierwszy klik został zapisany jako ${c}. Od teraz tylko uruchamiasz symulację.`,
    liveResultsHeader: 'Realne wyniki ze świata',

    // Pytanie prowokacyjne (po kilku grach)
    thresholdQuestionLabel: 'Zatrzymaj się przy tym',
    thresholdQuestionRed: 'Wybrałeś czerwony. Jaki procent ludzkości wybierającej niebieski musiałby być zagwarantowany z góry, żebyś nacisnął niebieski zamiast czerwonego? 70%? 90%? Czy nigdy, bez względu na wszystko?',
    thresholdQuestionBlue: 'Wybrałeś niebieski. A gdyby tylko 30% ludzkości miało do ciebie dołączyć? Nadal niebieski? A 10%? W którym momencie wiara w ludzkość staje się głupotą? A może takiego momentu nie ma?',
    cacheDisclaimer: 'Aktualizacja może zająć ~60 sekund',

    // Pasek postępu
    progressStatusBelow: (gap) => `Niebieski jest <strong>${gap}%</strong> od uratowania ludzkości. Każdy głos przesuwa linię.`,
    progressStatusAt: 'Próg krytyczny. Każdy pojedynczy głos przeważa szalę.',
    progressStatusPassed: '✦ LUDZKOŚĆ PRZESZŁA TEST ✦',
    progressStatusPassedSub: (over) => `Niebieski przekracza próg 50% o ${over}%. Gdyby świat głosował teraz, wszyscy by przeżyli.`,

    // Easter eggi
    easterStreakTitle: 'Ciche spostrzeżenie',
    easterStreakBody: 'Wybrałeś czerwony dziesięć razy z rzędu. Dlaczego jeszcze grasz, skoro już znasz odpowiedź?',
    easterBothTitle: 'Ukryte pytanie · #17',
    easterBothBody: 'Próbowałeś wcisnąć oba. Jak próba życia i śmierci jednocześnie. Dylemat zakładał, że wybierzesz. A może najuczciwszą odpowiedzią jest odmowa?',
    easterNightTitle: 'Pytanie · #18 · Odblokowane nocą',
    easterNightBody: 'Jest 3:33 w twojej strefie czasowej. Powinieneś spać. A może pytanie brzmi: kim się stajesz o 3:33, kiedy nikt nie patrzy, kiedy świat śpi, kiedy nawet twój własny występ ucichł? Ten sam czerwony i niebieski. Inny ty.',
    easterFoundLabel: 'Ukryte odkrycie',
    easterDismiss: 'Zamknij',

    // Eseje „Głębiej”
    essaysButton: 'Eseje ↗',
    essaysListTitle: 'Eseje · Głębiej',
    essaysListSub: 'Sześć tekstów, które idą głębiej niż gra. Filozofia, teoria gier, historia. Każdy to inny kąt, dla każdej strony niewygodny w innym miejscu.',
    essaysListLocked: 'Eseje odblokowują się po odkryciu wszystkich 16 pytań i oddaniu głosu.',
    essaysListLockedProgress: (q, hasVoted) => `${q}/16 pytań · głos ${hasVoted ? 'oddany' : 'jeszcze nieoddany'}`,
    essaysSkipLabel: 'Albo pomiń zabawę',
    essaysSkipExplain: '16 pytań istnieje nie bez powodu: mają sprawić, że zwątpisz w swój wybór. Pominięcie ich jest OK, ale wyniesiesz z esejów mniej. Nie zatrzymamy cię.',
    essaysSkipNeedVote: 'Najpierw musisz oddać głos. Eseje istnieją jako dalszy ciąg twojej decyzji, nie zamiennik.',
    essaysSkipBtn: 'Pokaż mi eseje mimo wszystko →',

    // Pomoc
    helpTitle: 'Jak to działa',
    helpUpdated: 'Krótki przewodnik',
    helpClose: 'Rozumiem',
    helpBody: `
      <h3>Podstawowa idea</h3>
      <p>Masz dwa przyciski: <strong>czerwony</strong> i <strong>niebieski</strong>. Wyobraź sobie, że każda osoba na Ziemi ma te same dwa przyciski. Zasady:</p>
      <ul>
        <li>Jeśli <strong>ponad 50%</strong> ludzkości wybierze niebieski – wszyscy przeżyją.</li>
        <li>Jeśli <strong>50% lub mniej</strong> wybierze niebieski – wszyscy, którzy wybrali niebieski, giną. Czerwoni żyją.</li>
        <li>Jeśli <strong>wszyscy</strong> wybiorą czerwony – wszyscy przeżyją.</li>
      </ul>
      <p>Czerwony to bezpieczny wybór. Niebieski to akt zaufania do innych ludzi.</p>

      <h3>Twój pierwszy klik jest prawdziwy</h3>
      <p>Twój <strong>pierwszy klik</strong> w czerwony lub niebieski jest zapisywany w globalnym liczniku. Każde urządzenie oddaje maksymalnie jeden głos. Potem możesz klikać dalej – ale te kliknięcia tylko uruchamiają symulację. Mapa świata i statystyki pokazują prawdziwe głosy prawdziwych ludzi.</p>

      <h3>Co odblokowujesz, grając</h3>
      <ul>
        <li><strong>16 pytań</strong> – każda gra odkrywa jedno nowe pytanie podważające twój wybór. Osiem podważa czerwony. Osiem podważa niebieski. Ukryte, dopóki nie zagrasz.</li>
        <li><strong>Twój profil moralny</strong> – po 5 rundach gra generuje twój archetyp (Kalkulator, Wierzący, Niezdecydowany itd). Zawiera obrazek do udostępnienia.</li>
        <li><strong>Sześć esejów</strong> – odblokowane po odkryciu wszystkich 16 pytań i oddaniu głosu. Filozofia, teoria gier, historia. Około 3 minut każdy.</li>
      </ul>

      <h3>Mapa świata</h3>
      <p>Część z wynikami na żywo pokazuje, jak głosują różne kraje (na telefonie kliknij najpierw <em>„Pokaż mapę świata”</em>). Każde kółko to kraj: kolor mówi, która strona prowadzi, a wielkość, ile osób zagłosowało. Najedź na kółko albo go dotknij, żeby zobaczyć szczegóły. Obok mapy: kraje najbardziej kooperatywne i najbardziej egoistyczne.</p>

      <h3>Twój profil</h3>
      <p>Karta <em>„Sprawdź siebie”</em> pokazuje twój postęp. Po 5 rundach otrzymasz swój typ moralny z cytatem, statystykami i obrazkiem do pobrania (1200×630 PNG, idealny do social media). Znajdziesz go potem u góry strony, pod przyciskiem <em>Profil</em>.</p>

      <h3>Dźwięk</h3>
      <p>Ikona głośnika u góry przełącza wszystkie dźwięki. Domyślnie są włączone. Usłyszysz: krótkie kliknięcia przy wyborze, dramatyczny opadający ton, kiedy niebieski ginie, wstępujący akord, kiedy niebieski wygrywa. Bez muzyki, bez tła.</p>

      <h3>Język i wygląd</h3>
      <p>Trzy języki: polski, angielski i francuski, przełączane w prawym górnym rogu. Strona bierze język z przeglądarki i pamięta twój własny wybór. Ikona słońca włącza jasny wygląd, a księżyc wraca do ciemnego.</p>

      <h3>Prywatność</h3>
      <p>Ta strona przechowuje losowy anonimowy identyfikator w twojej przeglądarce (żeby każde urządzenie głosowało raz) i używa kodu kraju z Cloudflare do mapy. Bez śledzenia, bez analityki, bez stron trzecich. Wszystkie szczegóły są w stopce, pod <em>Prywatność</em>.</p>

      <h3>Utknąłeś? Wskazówki:</h3>
      <ul>
        <li>Jeśli nie chcesz grać 16 rund – zagłosuj przynajmniej raz, potem kliknij „Eseje” i zobaczysz opcję pominięcia gry.</li>
        <li>Pytania odkrywają się po kolei, zawsze o kolorze, który właśnie naciskasz. Żeby odkryć wszystkie 16, graj po obu stronach.</li>
        <li>Jeśli coś wygląda na zepsute, odśwież stronę z pominięciem pamięci przeglądarki (Ctrl+Shift+R / Cmd+Shift+R).</li>
      </ul>

      <h3>Po co to wszystko?</h3>
      <p>Dylemat nie jest abstrakcyjny. To dokładnie struktura kooperacji klimatycznej, szczepień, podatków i każdego problemu zbiorowego działania w prawdziwym życiu. Większość ludzi <em>mówi</em>, że by współpracowała, ale <em>działa</em> inaczej. Gra jest narzędziem, żeby zauważyć przepaść między tym, co głosisz, a tym, jak naprawdę działasz, kiedy nikt nie patrzy.</p>
    `,
    essaysReadTime: 'min czytania',
    essaysRead: 'Czytaj →',
    essaysBack: '← Wróć do esejów',
    essaysNext: 'Następny esej →',
    essaysSourcesLabel: 'Źródła i lektury dalsze',

    essays: [
      {
        id: 'kant-mill',
        number: 1,
        title: 'Kant kontra Mill',
        eyebrow: 'Filozofia · etyka deontologiczna vs utylitarna',
        readTime: 3,
        content: `<p>Dwóch największych filozofów moralnych XIX wieku odpowiedziałoby zupełnie inaczej na ten sam dylemat. I obaj mają rację – z perspektywy swojego systemu.</p>

<h3>Kant: niebieski jest jedyną możliwą odpowiedzią</h3>
<p>Imperatyw kategoryczny brzmi w przybliżeniu: <em>„postępuj tylko według takiej zasady, co do której mógłbyś chcieć, żeby stała się prawem powszechnym.”</em> Wybierając czerwony, mówisz w istocie: <em>„chcę, żeby każdy ratował siebie kosztem ryzyka dla innych.”</em> Ale gdyby każdy tak wybrał, ryzyko by zniknęło – wszyscy żyliby. Kant powiedziałby: <strong>logika twojego wyboru obala twoje uzasadnienie</strong>.</p>
<p>Druga formuła Kanta jest jeszcze ostrzejsza: <em>„traktuj człowieczeństwo zawsze jako cel, nigdy wyłącznie jako środek.”</em> Wybierając czerwony, traktujesz cudze życie jako akceptowalną stratę dla swojego bezpieczeństwa. Niebieski jest jedynym wyborem, w którym nikt nie staje się ofiarą twojej kalkulacji.</p>

<h3>Mill: czerwony jest racjonalnie poprawny</h3>
<p>John Stuart Mill, ojciec utylitaryzmu, patrzy inaczej. Liczy się <strong>sumaryczne dobro</strong>. Jeśli prawdopodobieństwo, że ponad 50% ludzkości wybierze niebieski jest niskie – a wszystkie badania empiryczne mówią, że jest niskie – to oczekiwana wartość niebieskiego dla ciebie jest ujemna. Tracisz życie, a swoim głosem nikogo nie ratujesz, bo i tak nie wystarczy.</p>
<p>Mill powie: <strong>twoje pojedyncze poświęcenie nie zmienia matematyki</strong>. Skoro tak, racjonalna decyzja to czerwony – minimalizuje cierpienie (twoje), nie generuje dodatkowego dobra (i tak za mało niebieskich, żeby ratować wszystkich).</p>

<h3>Gdzie się rozchodzą</h3>
<p>Kant ocenia <em>intencję</em>. Mill ocenia <em>konsekwencje</em>. Jeśli wybór niebieski okazuje się katastrofą (wszyscy niebiescy giną), Mill mówi: „źle wybrałeś”. Kant mówi: „wybrałeś dobrze, świat zawiódł ciebie.”</p>
<p>To rozróżnienie nie jest akademickie. Każda istotna decyzja moralna w twoim życiu – głos w wyborach, ujawnienie nadużyć, ryzyko dla obcego – wymaga wyboru: <strong>czy oceniam siebie według intencji, czy według skutków?</strong></p>

<h3>Trzecia droga: cnota</h3>
<p>Arystoteles by powiedział, że obaj się mylą, próbując zdekompresować moralność do reguły lub wzoru. Pytanie nie brzmi „co jest dobrze w tej sytuacji”, tylko „jaki człowiek chcę być?”. Niebieski czy czerwony – który wybór bardziej pasuje do osoby, którą próbujesz się stać?</p>
<p>To jest pytanie, na które żadne badanie ani symulacja nie odpowie za ciebie.</p>`,
        sources: [
          { name: 'Kant – Uzasadnienie metafizyki moralności (1785)', url: 'https://pl.wikipedia.org/wiki/Imperatyw_kategoryczny' },
          { name: 'Mill – Utylitaryzm (1863)', url: 'https://pl.wikipedia.org/wiki/Utylitaryzm' },
          { name: 'Stanford Encyclopedia – Deontological Ethics', url: 'https://plato.stanford.edu/entries/ethics-deontological/' }
        ]
      },
      {
        id: 'schelling',
        number: 2,
        title: 'Schelling i punkt skupienia',
        eyebrow: 'Teoria gier · dlaczego czerwony jest „oczywisty”',
        readTime: 3,
        content: `<p>Thomas Schelling dostał Nobla z ekonomii w 2005 roku za pokazanie, że ludzie potrafią koordynować się <strong>bez komunikacji</strong>. Eksperyment był prosty: dwie osoby, które się nie znają, mają spotkać się w Nowym Jorku któregoś dnia. Nie mogą się skontaktować. Gdzie pójdą i o której?</p>
<p>Większość bez wahania odpowiada: <strong>Grand Central Station, w południe</strong>. Bo to „oczywiste”. Schelling nazwał to <em>focal point</em> – punkt skupienia, do którego ludzie zbiegają się sami z siebie, kiedy nie mają innej koordynacji.</p>

<h3>Czerwony jest focal pointem dwóch przycisków</h3>
<p>W naszym dylemacie czerwony to <em>strategia dominująca</em> w teorii gier – wygrywa lub remisuje w każdym możliwym scenariuszu. Ale ważniejsze jest co innego: jest <strong>oczywisty</strong>. Każdy go widzi jako bezpieczny. Każdy zakłada, że inni też tak go widzą. Więc każdy go wybiera – i ma rację, bo i tak inni wybiorą tak samo.</p>
<p>To samo wzmacniające się przekonanie, że „wszyscy wybiorą czerwony”, produkuje rzeczywistość, w której wszyscy wybierają czerwony. <strong>Niebieski wymaga założenia, którego nikt nie ma podstaw zrobić</strong>: że ponad połowa nieznanych ludzi zaufa innym nieznanym ludziom.</p>

<h3>Każdy ruch społeczny był walką o focal point</h3>
<p>Pomyśl o emancypacji kobiet w XIX wieku. Pierwsze sufrażystki głosujące w Nowej Zelandii (1893) nie zmieniły matematyki – zmieniły focal point. Pokazały, że „kobiety nie głosują” nie jest prawem natury, tylko domyślnym oczekiwaniem. Kiedy oczekiwanie się przełamało, nagle koordynacja zaczęła pchać w drugą stronę.</p>
<p>To samo z prawami osób LGBT, ze szczepieniami, z paleniem w restauracjach, z noszeniem masek w Azji. <strong>Większość zmian społecznych to przesunięcia focal pointów</strong>, nie zmiany fundamentalnej moralności.</p>

<h3>Czemu zwykle przegrywają</h3>
<p>Schelling pokazał też, że focal points są stabilne. Zmiana wymaga ogromnej energii i zwykle koordynacji ze strony liderów, instytucji, mediów. <strong>Sam pojedynczy „niebieski głos” nigdy nie zmieni focal pointa</strong> – może być co najwyżej cegłą w fundamentach nowego.</p>
<p>To dlatego heroiczne jednostkowe poświęcenie tak rzadko działa. Świat nie potrzebuje twojego niebieskiego głosu jako moralnego gestu. Świat potrzebuje miliona niebieskich głosów <em>jednocześnie</em>, najlepiej z odpowiednim PR-em i instytucjonalnym wsparciem. Cała reszta to romantyzm.</p>

<h3>Brutalna konkluzja</h3>
<p>Jeśli więc wybierasz niebieski w prawdziwym świecie – w głosowaniach, w podatkach, w klimacie – i przegrywasz, to <strong>nie znaczy, że źle wybrałeś</strong>. Znaczy, że focal point nie jest jeszcze gotowy. Twoje zadanie jest dwojakie: wybrać niebieski, <em>i</em> pracować nad zmianą oczekiwań innych. Tylko jedno z nich nie wystarczy.</p>`,
        sources: [
          { name: 'Schelling – The Strategy of Conflict (1960)', url: 'https://pl.wikipedia.org/wiki/Thomas_Schelling' },
          { name: 'Focal point (Schelling) – Wikipedia', url: 'https://en.wikipedia.org/wiki/Focal_point_(game_theory)' },
          { name: 'Nobel Prize 2005 – uzasadnienie', url: 'https://www.nobelprize.org/prizes/economic-sciences/2005/summary/' }
        ]
      },
      {
        id: 'climate-vaccines-taxes',
        number: 3,
        title: 'Klimat, szczepienia, podatki',
        eyebrow: 'Polityka · twój wybór wraca, codziennie',
        readTime: 3,
        content: `<p>Dylemat dwóch przycisków nie jest abstrakcyjny. To dokładnie problem każdej globalnej koordynacji – i wybierasz w nim codziennie, bez świadomości.</p>

<h3>Klimat – kraj jako gracz</h3>
<p>Polska redukuje emisje? Inne kraje też powinny. Jeśli redukują wszyscy – wszyscy żyją (cel klimatyczny osiągnięty, planeta nadal nadająca się do życia). Jeśli redukuje tylko Polska – przegrywamy gospodarczo, klimat i tak się zmienia (bo Chiny, USA, Indie wybrały czerwony).</p>
<p>Każdy kraj indywidualnie ma <strong>incentive, żeby wybrać czerwony</strong> – chronić swoją gospodarkę, czekać, aż inni zrobią pracę. Wszyscy razem – przegrywamy. To dlatego porozumienie paryskie ma tak żałosne statystyki realizacji. Każdy podpisał, ale każdy mówi: „moje ofiary muszą być proporcjonalne do innych”, i nikt pierwszy nie skacze.</p>

<h3>Szczepienia – pasażer na gapę</h3>
<p>Herd immunity wymaga około 70-95% zaszczepionych (zależnie od choroby). Gdy ten próg zostanie osiągnięty, <strong>nawet niezaszczepieni są chronieni</strong>, bo wirus nie ma jak się przenosić. To jest niebieski wygrany.</p>
<p>Ale dla pojedynczej osoby logika jest inna. Jeśli 70% innych się zaszczepiło, ja mogę pominąć szczepienie i jechać na piggyback ich odporności. Ryzykuję mniej (skutki uboczne szczepionki), zyskuję ochronę. To jest czerwony.</p>
<p>Kiedy zbyt wiele osób tak myśli, herd immunity się załamuje. <strong>Powraca odra, która była wytępiona w 2000 roku</strong>. Indywidualny czerwony zbiorowo zabija własne dzieci.</p>

<h3>Podatki – kultura niebieskiego</h3>
<p>Wszyscy płacą podatki uczciwie? Mamy działające państwo, infrastrukturę, służbę zdrowia, edukację. Zwycięstwo niebieskiego.</p>
<p>Każdy indywidualnie ma incentive, żeby kombinować – zaniżyć dochód, ukryć transakcje, przerzucić na zagraniczne konto. Kalkulacja prosta: 0% szans wykrycia × 0% kary = 0% kosztu. Pełna oszczędność.</p>
<p>Skandynawia działa nie dlatego, że Skandynawowie są moralnie lepsi. Działa, bo <strong>wytworzyli kulturę niebieskiego</strong> – system kontroli, normy społeczne, transparentność (w Norwegii każdy może zobaczyć ile zarabiasz i ile płacisz). Niebieski tam nie jest aktem heroizmu, tylko domyślnym focal pointem.</p>

<h3>Czego ta gra cię nie nauczy</h3>
<p>Tu pojedyncza decyzja jest izolowana – kliknąłeś, wynik się zliczył. W prawdziwym życiu <strong>żaden z tych wyborów nie jest izolowany</strong>. Każdy buduje się na kulturze, normach, instytucjach, zaufaniu, które albo istnieje, albo nie.</p>
<p>To dlatego osoby, które klikają niebieski w abstrakcji, w prawdziwym życiu wciąż optymalizują podatki, wciąż latają samolotami, wciąż obchodzą społeczne koszty. Nie z hipokryzji – z kalkulacji w środowisku, gdzie focal point to czerwony.</p>
<p>Chcesz zmienić swój wybór? Najpierw zmień środowisko, w którym wybierasz.</p>`,
        sources: [
          { name: 'Tragedy of the commons – Hardin (1968)', url: 'https://pl.wikipedia.org/wiki/Tragedia_wsp%C3%B3lnego_pastwiska' },
          { name: 'Public goods game – eksperymenty', url: 'https://en.wikipedia.org/wiki/Public_goods_game' },
          { name: 'Fehr & Gächter – kary w grach kooperacyjnych (2000)', url: 'https://www.nature.com/articles/415137a' },
          { name: 'Stiglitz – globalne wspólne dobra', url: 'https://www8.gsb.columbia.edu/faculty/jstiglitz/' }
        ]
      },
      {
        id: 'switzerland',
        number: 4,
        title: 'Dlaczego Szwajcaria działa',
        eyebrow: 'Instytucje · dlaczego „silny przywódca” zawsze przegrywa z procedurami',
        readTime: 3,
        content: `<p>Szwajcaria nie miała zamachu stanu od 175 lat. Nie miała wojny domowej od 1847 roku. Funkcjonuje w środku Europy, otoczona przez czterech imperialnych sąsiadów (kiedyś), z czterema oficjalnymi językami i sześcioma głównymi religiami – i nikogo to nie wzrusza.</p>
<p>To nie jest przypadek. To jest <strong>najczystsza demonstracja, że wymuszony niebieski przebija dobrowolnego czerwonego</strong>.</p>

<h3>Co Szwajcarzy zrobili inaczej</h3>
<p>Nie mają silnego przywódcy. Federalna Rada składa się z siedmiu osób, każda przez rok rotacyjnie pełni funkcję prezydenta. Większość Szwajcarów nie potrafi wymienić nazwisk swoich prezydentów.</p>
<p>Mają referendum dla każdej większej zmiany. Obywatele głosują 4 razy w roku nad konkretnymi ustawami. Kanton St. Gallen może mieć inne prawo niż Genewa.</p>
<p>Ich armia to milicja. Każdy mężczyzna do 30 roku życia ma broń w domu (poważnie). Ale przemoc z bronią palną jest niższa niż w większości Europy. Bo <strong>broń to nie problem</strong> – problem to kultura, w której broni używasz.</p>

<h3>Co to ma wspólnego z dwoma przyciskami</h3>
<p>Sytuacja w której każdy musi wybierać niebieski – bo system, prawo, sąd, instytucje go do tego zmuszają – jest stabilna w sposób, w jaki dobrowolny niebieski nigdy nie będzie.</p>
<p>Pakistan jest pełen ludzi gotowych klikać niebieski osobiście. Ale kiedy generał klika czerwony i bierze władzę, wszyscy inni tracą wybór. Myanmar, Egipt, Kongo – to nie są kraje, gdzie ludzie są moralnie gorsi. To kraje, gdzie <strong>brakuje mechanizmów wymuszających niebieski</strong>.</p>
<p>Demokracja, podział władzy, niezależne sądownictwo, wolne media – to wszystko są technologie zmuszające do koordynacji niebieskiego. Bez nich pojedynczy gracz (generał, oligarcha, polityk) zawsze może kliknąć czerwony i zniszczyć wynik wszystkich pozostałych.</p>

<h3>Pułapka „gdyby tylko mieli dobrego przywódcę”</h3>
<p>Wciąż słychać argument: „Polska / USA / Niemcy / cokolwiek – potrzebujemy <em>silnego przywódcy</em>, kogoś kto naprawdę zrobi porządek.”</p>
<p>Każdy taki argument jest prośbą o pojedynczego gracza, który mógłby kliknąć czerwony i przeforsować swój wybór wbrew systemu. Brzmi atrakcyjnie, kiedy <em>twoje</em> przekonania są silnym przywódcą – ale jest katastrofą, kiedy następny silny przywódca jest po przeciwnej stronie.</p>
<p>Szwajcaria nie potrzebuje silnego przywódcy. Bo system już zmusza każdego z osobna do niebieskiego. <strong>To jest jedyna trwała technologia kooperacji jaką ludzkość wynalazła</strong>.</p>

<h3>Dlaczego trudno tego skopiować</h3>
<p>Niestety. Federalizm szwajcarski to wynik 700 lat historii, traumy religijnych wojen, geografii górskiej, która utrudnia centralizację, oraz neutralności, która oszczędziła im obu wojen światowych. Nie da się tego po prostu zaimportować.</p>
<p>Ale można uczyć się jednej rzeczy: <strong>nie ufaj nikomu, kto obiecuje, że pojedynczy człowiek rozwiąże twoje problemy</strong>. Jeśli rozwiązanie wymaga jednego silnego gracza, to znaczy, że system jest słaby – i prędzej czy później ten gracz okaże się tym, kogo nie chciałeś.</p>`,
        sources: [
          { name: 'Federalizm szwajcarski – Wikipedia', url: 'https://pl.wikipedia.org/wiki/Szwajcaria' },
          { name: 'Demokracja bezpośrednia w Szwajcarii', url: 'https://en.wikipedia.org/wiki/Voting_in_Switzerland' },
          { name: 'Acemoglu & Robinson – „Why Nations Fail” (2012)', url: 'https://en.wikipedia.org/wiki/Why_Nations_Fail' },
          { name: 'Fukuyama – „Origins of Political Order”', url: 'https://en.wikipedia.org/wiki/The_Origins_of_Political_Order' }
        ]
      },
      {
        id: 'warsaw-uprising',
        number: 5,
        title: 'Powstanie Warszawskie a kalkulacja',
        eyebrow: 'Historia · kiedy niebieski to jedyny wybór, mimo wszystko',
        readTime: 3,
        content: `<p>1 sierpnia 1944. Komenda Główna Armii Krajowej wydaje rozkaz „Burza” – powstanie w Warszawie. 200 tysięcy ludzi naprzeciwko niemieckiej armii. Sowiecka Armia Czerwona stoi po drugiej stronie Wisły i czeka.</p>
<p>63 dni później Warszawa leży w gruzach. 18 tysięcy żołnierzy AK zabitych, 25 tysięcy rannych, 180 tysięcy cywili zabitych. Miasto zrównane z ziemią – Niemcy systematycznie wysadzili każdy budynek po kapitulacji.</p>
<p>Z punktu widzenia czystej kalkulacji utylitarystycznej: <strong>powstanie było katastrofą</strong>. Mill by powiedział: nie powinno się zacząć. Zbyt wiele ofiar, zbyt mało szans, zły moment.</p>

<h3>Ale Mill nie ma tu racji</h3>
<p>Pułkownik Antoni Chruściel „Monter”, dowódca powstania, znał statystyki. Wiedział o Sowietach po drugiej stronie. Wiedział, że alianci nie pomogą skutecznie. Wiedział, że szans na zwycięstwo jest niewiele.</p>
<p>Wybrał niebieski.</p>
<p>Bo argument za powstaniem nie był utylitarystyczny. Argument brzmiał: <strong>„Polska musi sama się wyzwolić, albo nigdy nie będzie naprawdę polska.”</strong> To nie była kalkulacja kosztów i korzyści. To była decyzja o tym, kim chcemy być jako naród.</p>

<h3>Co tu jest niebieskim, co czerwonym</h3>
<p>Czerwony w 1944: poczekać. Niech Sowieci wyzwalają. Tysiące Polaków przeżyje, miasto zostanie. Niech ktoś inny zapłaci cenę.</p>
<p>Niebieski: teraz, mimo wszystko. Bez gwarancji. Bez kalkulacji. Bo niektóre rzeczy są ważniejsze od przeżycia.</p>
<p>Gra dwóch przycisków była tu odwrotna od symulacji: <strong>powstańcy wiedzieli, że niebieski przegra</strong>. Wybrali go i tak. To nie była gra, w której „ktoś musi zaufać”. To była decyzja o tym, że są wartości, dla których kalkulacja prawdopodobieństw nie ma znaczenia.</p>

<h3>Dlaczego to wciąż boli</h3>
<p>80 lat później Polacy nadal się o to kłócą. Czy powstanie było bohaterstwem czy szaleństwem? Czy Komenda Główna miała moralne prawo posłać młodych ludzi na śmierć? Czy przyspieszyło to upadek Warszawy, czy odwrotnie – udowodniło, że Polska istnieje?</p>
<p>Nie ma czystej odpowiedzi. <strong>Bo każda odpowiedź wybiera między dwoma systemami moralnymi, które są fundamentalnie sprzeczne</strong>.</p>
<p>Mill: ofiary nie miały sensu. Nie pomogły. Wstrzymanie powstania uratowałoby 200 tysięcy ludzi.</p>
<p>Kant: ofiary były aktem godności. Pokazały światu, że Polska sama o sobie decyduje. Bez nich Polska byłaby krajem, który czekał na cudze wyzwolenie. Może bezpieczniejszym, ale innym narodem.</p>

<h3>Co to ma do dwóch przycisków</h3>
<p>Każda osoba klikająca niebieski w grze, która została pokonana – staje w jednym szeregu z powstańcami. Statystyki mówią, że to było bezsensowne. Mill mówi, że to było bezsensowne. Ale jeśli historia tak jest, to żaden ruch wolnościowy w historii nie miał racji w pierwszym pokoleniu.</p>
<p><strong>Niebieski w obliczu pewnej przegranej to nie jest błąd kalkulacji</strong>. To jest oświadczenie, że są wartości większe od przeżycia. Możesz uważać to za szaleństwo. Możesz uważać to za świętość. Trudno mieć obie odpowiedzi naraz.</p>
<p>Ale jedna rzecz jest pewna: kraj, który nigdy nie ma takich ludzi, też przestaje istnieć – tylko wolniej i ciszej.</p>`,
        sources: [
          { name: 'Powstanie Warszawskie – Muzeum', url: 'https://www.1944.pl/' },
          { name: 'Norman Davies – „Powstanie ’44”', url: 'https://pl.wikipedia.org/wiki/Powstanie_%2744' },
          { name: 'Spór o sens powstania – debata historyków', url: 'https://pl.wikipedia.org/wiki/Powstanie_warszawskie' }
        ]
      },
      {
        id: 'forced-collective',
        number: 6,
        title: 'Gdy „kolektyw” zabija',
        eyebrow: 'Historia · ciemna strona przymuszonego niebieskiego',
        readTime: 3,
        content: `<p>Niebieski jako wybór wygląda pięknie w abstrakcji. Działanie zbiorowe, solidarność, ratowanie wszystkich. Większość lewicowej myśli politycznej jest zbudowana na założeniu, że więcej koordynacji = więcej dobra.</p>
<p>Ale historia XX wieku pokazuje coś niewygodnego: <strong>wymuszony niebieski jest często gorszy od dobrowolnego czerwonego</strong>. Czasem o rzędy wielkości.</p>

<h3>Wielki Skok Naprzód, Chiny, 1958-1962</h3>
<p>Mao Zedong ogłosił: każda wieś ma stać się komuną, każdy ma pracować dla kolektywu, prywatne pole znika, prywatny piec znika, każdy oddaje swoje rzeczy do wspólnego dobra. To miał być triumf niebieskiego – koordynacja, która wyciągnie Chiny z biedy w ciągu dekady.</p>
<p>Wynik: <strong>15-55 milionów martwych z głodu</strong> (szacunki różnią się). Najgorszy głód w historii ludzkości. Nie z powodu suszy – z powodu polityki. Wieśniacy palili swoje narzędzia, bo zostały zarekwirowane. Dorośli ludzie umierali w polach, bo nikt nie miał motywacji do uprawiania ziemi, której nie był właścicielem.</p>

<h3>Pol Pot i Rok Zero, Kambodża, 1975-1979</h3>
<p>Czerwoni Khmerzy ogłosili: kolektywne społeczeństwo agrarne, wszystko od zera. Miasta zostały opróżnione w 24 godziny – milion ludzi pieszo na wieś. Pieniądze zostały zniesione. Religia zniesiona. Inteligencja zniesiona (dosłownie – kto nosił okulary, ten zginął). Rodzina zniesiona.</p>
<p>Wynik w 4 lata: <strong>1.5-2 miliony martwych</strong>, na populacji 8 milionów. Co czwarty Kambodżanin. To miał być triumf równości i kolektywu.</p>

<h3>Kolektywizacja sowiecka, ZSRR, 1929-1933</h3>
<p>Stalin ogłosił: prywatne gospodarstwa znikają, wszystko staje się kołchozem. Kułacy (zamożniejsi chłopi) – wróg klasowy. Ich majątek skonfiskowany, oni sami zesłani lub zabici.</p>
<p>Wielki Głód na Ukrainie (Hołodomor) – <strong>3-7 milionów martwych</strong> w 1932-33. Zboże eksportowano na Zachód, podczas gdy Ukraińcy umierali. To miał być postęp społeczny.</p>

<h3>Wzór się powtarza</h3>
<p>Wszystkie trzy przypadki mają tę samą strukturę:</p>
<ul>
<li>Niebieski jest oficjalnie obowiązkowy (kolektywna własność, kolektywne dobro)</li>
<li>Każdy kto wybiera czerwony (chowa zboże, ucieka, zatrzymuje narzędzia) jest „zdrajcą sprawy”</li>
<li>System nie pozwala na dobrowolny niebieski – tylko na wymuszony</li>
<li>Skutek: <strong>masowa śmierć, znacznie większa niż jakikolwiek czerwony świat</strong> by spowodował</li>
</ul>

<h3>Dlaczego to się dzieje</h3>
<p>Dobrowolny niebieski wymaga zaufania, które buduje się powoli. Wymaga instytucji, które egzekwują reguły bez tłumienia ludzi. Wymaga zgody na to, że niektórzy nie będą współpracować – i to OK.</p>
<p><strong>Wymuszony niebieski to próba osiągnięcia rezultatu zaufania bez budowania zaufania</strong>. Tylko że zaufanie nie da się wymusić siłą. Próba zawsze produkuje to samo: terror, denuncjacje, śmierć tych, którzy „nie rozumieją sprawy”.</p>

<h3>Co to ma do dwóch przycisków</h3>
<p>Niebieski w grze jest niewygodny: wymaga zaufania, ryzykujesz życiem. Ale co najmniej jest <strong>twoim wyborem</strong>. Możesz wybrać czerwony i nikt cię nie zabije.</p>
<p>Wymuszony niebieski usuwa wybór. To brzmi jak rozwiązanie problemu koordynacji („po prostu wszyscy muszą wybrać niebieski!”), ale jest gorsze niż problem. Zamienia statystyczne ryzyko śmierci na pewną śmierć dla tych, których system uzna za „niewystarczająco niebieskich”.</p>
<p>Każda osoba, która klika niebieski w grze i myśli „gdyby tylko można było <em>zmusić</em> wszystkich do niebieskiego” – jest na początku drogi do Wielkiego Głodu. Niewygodne, ale prawdziwe.</p>
<p><strong>Zaufanie, którego nie można dobrowolnie wybrać, nie jest zaufaniem.</strong></p>`,
        sources: [
          { name: 'Wielki Skok Naprzód – Wikipedia', url: 'https://pl.wikipedia.org/wiki/Wielki_skok_naprz%C3%B3d' },
          { name: 'Pol Pot i Czerwoni Khmerzy', url: 'https://pl.wikipedia.org/wiki/Czerwoni_Khmerzy' },
          { name: 'Hołodomor (Wielki Głód na Ukrainie)', url: 'https://pl.wikipedia.org/wiki/Wielki_g%C5%82%C3%B3d_na_Ukrainie' },
          { name: 'Hayek – „Droga do zniewolenia” (1944)', url: 'https://pl.wikipedia.org/wiki/Droga_do_zniewolenia' },
          { name: 'Frank Dikötter – „Maos großer Hunger”', url: 'https://en.wikipedia.org/wiki/Mao%27s_Great_Famine' }
        ]
      }
    ],

    // Self-test CTA
    selfTestTitle: 'Sprawdź siebie · zdobądź odznakę',
    selfTestSub: 'Zagraj 5 rund. Pokażemy ci, kim jesteś. Podziel się wynikiem.',
    selfTestSubReady: 'Twój profil moralny jest gotowy. Kliknij, żeby go zobaczyć i udostępnić.',
    selfTestSubProgress: (n) => `Jeszcze ${5 - n} ${5 - n === 1 ? 'runda' : (5 - n < 5 && 5 - n > 1 ? 'rundy' : 'rund')}, żeby odblokować profil.`,

    // Profil moralny
    personalityEyebrow: 'Twój profil moralny',
    personalityLockedTitle: 'Profil zablokowany',
    personalityLockedSub: 'Zagraj minimum 5 rund, żeby odblokować swój typ moralny i odznakę do udostępnienia.',
    personalityLockedProgress: (n) => `${n} / 5 rund rozegranych`,
    personalityCopyLink: 'Skopiuj wynik',
    personalityDownload: 'Pobierz obrazek',
    personalityCopied: 'Skopiowano!',
    personalityShareText: (name) => `Jestem ${name} według gamestheory.org. A ty?`,
    personalityStatRounds: 'Rund rozegranych',
    personalityStatRed: 'Czerwony',
    personalityStatBlue: 'Niebieski',
    personalityBack: 'Wróć do gry',
    personalityButtonShort: 'Twój profil',
    imageRoundsLabel: 'RUND',
    imageRedLabel: 'CZERWONY',
    imageBlueLabel: 'NIEBIESKI',
    imageTagline: 'Test tego, kim się stajesz, kiedy nikt nie patrzy',

    // 8 archetypów
    archetypes: {
      calculator: {
        name: '<em>Kalkulator</em>',
        nameInstrumental: 'Kalkulatorem',
        tagline: 'Zimna logika, żadnych iluzji.',
        quote: '„Ufam matematyce, nie gatunkowi.”',
        desc: 'Wybierałeś czerwony niemal za każdym razem. Teoria gier mówi, że masz rację – czerwony to strategia dominująca. Ale ty się nie wahałeś, nawet nie drgnąłeś. To nie jest tylko racjonalność, to światopogląd: ufaj matematyce, nie gatunkowi.'
      },
      pragmatist: {
        name: '<em>Pragmatyk</em>',
        nameInstrumental: 'Pragmatykiem',
        tagline: 'Głównie bezpiecznie, czasem z nadzieją.',
        quote: '„Liczę szanse, ale część mnie wciąż ma nadzieję.”',
        desc: 'Skłaniałeś się ku czerwonemu, ale przynajmniej raz spróbowałeś niebieskiego. Rozumiesz matematykę, ale jakaś część ciebie się zastanawia, co by się stało, gdybyś podjął ryzyko. W tym napięciu większość ludzi naprawdę żyje.'
      },
      hesitant: {
        name: '<em>Niezdecydowany</em>',
        nameInstrumental: 'Niezdecydowanym',
        tagline: 'Rozdarty między dwoma światami.',
        quote: '„Pewność byłaby kłamstwem. Wolę zostać z pytaniem.”',
        desc: 'Prawie 50/50. Nie masz czystej odpowiedzi – i to jest uczciwe. Większość ludzi twierdzących, że są pewni, gra rolę. Ty usiadłeś z dyskomfortem prawdziwego dylematu. To rzadsze niż myślisz.'
      },
      believer: {
        name: '<em>Wierzący</em>',
        nameInstrumental: 'Wierzącym',
        tagline: 'Wiara w ludzkość nad gwarancją.',
        quote: '„Wolę mylić się z nadzieją niż mieć rację samotnie.”',
        desc: 'Wybierałeś niebieski częściej niż czerwony. Postawiłeś na ludzkość, mimo że znałeś statystyki. Może jesteś idealistą. Może po prostu odmawiasz bycia kimś, kto ratuje siebie, kiedy inni giną. Tak czy inaczej, wybrałeś znaczenie ponad szanse.'
      },
      martyr: {
        name: '<em>Męczennik</em>',
        nameInstrumental: 'Męczennikiem',
        tagline: 'All in. Za każdym razem.',
        quote: '„Między samotnym życiem a śmiercią z innymi dawno już wybrałem.”',
        desc: 'Niemal każdy klik to niebieski. Albo masz radykalną wiarę w działanie zbiorowe – albo uznałeś, że moralny koszt wyboru czerwonego jest zbyt wysoki. W prawdziwym życiu twój typ jest rzadki. Ruchy społeczne są zbudowane na ludziach jak ty.'
      },
      performer: {
        name: '<em>Aktor</em>',
        nameInstrumental: 'Aktorem',
        tagline: 'Mówi jedno, robi drugie.',
        quote: '„Dowiaduję się, kim jestem, klik po kliku.”',
        desc: 'Wybrałeś niebieski, potem czerwony, potem znów niebieski. Może testujesz grę. Może testujesz siebie. Tak czy inaczej, twoje zachowanie ujawnia to, co ankiety ukrywają: nawet nasze najlepsze intencje nie przeżywają kontaktu z kosztem.'
      },
      observer: {
        name: '<em>Obserwator</em>',
        nameInstrumental: 'Obserwatorem',
        tagline: 'Patrzy, ale jeszcze nie zdecydował.',
        quote: '„Zanim zadziałam, chcę zrozumieć, co znaczy działać.”',
        desc: 'Twój wzorzec jeszcze się nie ujawnił. Nie pokazałeś jeszcze swojej karty – i może to jest najszczersze miejsce. Graj dalej. Wzorzec sam się ujawni.'
      }
    },

    // Mapa
    mapToggleShow: 'Pokaż mapę świata ↗',
    mapToggleHide: 'Ukryj mapę',
    mapHeader: 'Współpraca w różnych krajach',
    mapLegendRed: '≤25% niebieskich',
    mapLegendBlue: '≥75% niebieskich',
    mapNoData: 'Brak danych',
    mapTopBlue: 'Najbardziej kooperatywne',
    mapTopRed: 'Najbardziej egoistyczne',
    mapMinVotes: 'min. 5 głosów',
    mapTooltipBlue: 'niebieskich',

    resultRedBlueWon: { title: 'Żyjesz.', sub: 'Ludzkość wybrała zaufanie. Niebiescy uratowali wszystkich, w tym ciebie.', mood: 'shame', detail: (p) => `${p}% wybrało niebieski. Zostałeś uratowany przez ludzi, którym nie zaufałeś. Nikt się nie dowie, ale ty wiesz.` },
    resultRedAllRed: { title: 'Żyjesz.', sub: 'Wszyscy wybrali czerwony. Nikt nie zginął.', mood: 'neutral', detail: () => 'Idealna koordynacja przez nieufność. Wszyscy myśleli tak samo jak ty. Nikt nie zaryzykował dla nikogo, ale wszyscy żyją. Czy to jest zwycięstwo?' },
    resultRedBlueDied: { title: 'Żyjesz.', sub: (p) => `${p}% wybrało niebieski. Wszyscy oni nie żyją.`, mood: 'heavy', detail: () => 'Twoja kalkulacja była poprawna. Miliardy ludzi właśnie zginęły, bo zaufali. Ty miałeś rację. Czy to ci pomaga zasnąć?' },
    resultBlueWon: { title: 'Żyjecie.', sub: (p) => `Wszyscy. ${p}% wybrało niebieski.`, mood: 'triumph', detail: () => 'Zaufałeś i miałeś rację. Ludzkość zdała test. To rzadki scenariusz, ale właśnie się wydarzył. Czy następnym razem zaryzykujesz znowu?' },
    resultBlueDied: { title: 'Nie żyjesz.', sub: (p) => `Tylko ${p}% wybrało niebieski. Za mało.`, mood: 'death', detail: () => 'Czerwoni żyją. Ty zginąłeś za ideę, której większość nie podzieliła. Twoja śmierć nikogo nie uratowała. Nikt nigdy się nie dowie, że wybrałeś niebieski.' },

    comparisonBlue: 'W meta-analizie 130 eksperymentów z dylematem więźnia (Sally 1995) średni wskaźnik kooperacji to ~47%. Wybrałeś niebieski, tak jak prawie połowa badanych. W realnych scenariuszach z prawdziwą stawką kooperacja spada znacznie niżej.',
    comparisonRed: 'W meta-analizie 130 eksperymentów z dylematem więźnia (Sally 1995) średnia kooperacja to ~47%, czyli ~53% wybiera opcję egoistyczną. Jesteś w tej większości. To statystyczna norma, nie wyjątek.',

    patternHigh: (p) => `${p}% niebieskich. Tak deklarują w ankietach. Tak nie zachowują się w eksperymentach.`,
    patternMid: (p) => `${p}% niebieskich – blisko poziomu kooperacji w laboratoryjnych dylematach więźnia (~47%).`,
    patternLow: (p) => `${p}% niebieskich. Symulacja działa: twój instynkt samozachowawczy jest aktywny.`,
    patternVeryLow: (p) => `${p}% niebieskich. Spójnie egoistycznie. W ankiecie powiedziałbyś prawdopodobnie inaczej.`,

    verdictHigh: (p) => `Wybierasz niebieski w ${p}% rund – wyraźnie powyżej średniej z laboratorium (~47%). To albo wyjątkowo silne zaufanie do ludzkości, albo świadomość, że to tylko symulacja. W realnym scenariuszu większość ludzi mówiących „wybrałbym niebieski” zmienia zdanie, kiedy ryzyko staje się prawdziwe.`,
    verdictMid: (p) => `Wybierasz niebieski w ${p}% rund – zbliżone do laboratoryjnego dylematu więźnia (~47%). Twoje zachowanie jest statystycznie typowe.`,
    verdictLow: (p) => `Wybierasz niebieski w ${p}% rund – poniżej średniej laboratoryjnej. Symulacja jest dla ciebie dostatecznie realna, żeby aktywować instynkt samozachowawczy.`,
    verdictVeryLow: (p) => `Wybierasz niebieski w ${p}% rund – głęboko poniżej średniej. To zachowanie spójnie egoistyczne. W ankiecie 95% ludzi powiedziałoby „czasami zaryzykowałbym dla innych”. Twoje wybory mówią coś innego.`,

    researchData: [
      { label: 'W ankietach (deklaracja)', headline: '~70% mówi „pomógłbym nieznajomemu w niebezpieczeństwie”', detail: 'Ankiety hipotetyczne to wybór bez kosztów. Ludzie konsekwentnie deklarują wysoki poziom altruizmu.' },
      { label: 'W laboratorium (dylemat więźnia)', headline: '~47% wybiera kooperację', detail: 'Sally (1995), meta-analiza 130 eksperymentów. Kiedy decyzja zaczyna mieć konsekwencje, kooperacja spada wyraźnie poniżej deklarowanej gotowości.' },
      { label: 'W eksperymencie (efekt świadka)', headline: '31% pomaga, gdy myśli, że są 4 inni świadkowie', detail: 'Darley & Latané (1968). Sami: 85% pomaga; z jednym innym: 62%; z czterema innymi: 31%. „Ktoś inny to zrobi” – rozproszenie odpowiedzialności.' },
      { label: 'W historii (Holokaust, okupowana Europa)', headline: 'Znacznie poniżej 1% populacji aktywnie ratowało Żydów', detail: 'Oliner & Oliner (1988). Kiedy stawka to realne ryzyko śmierci, procent ludzi gotowych do poświęcenia jest mikroskopijny.' },
      { label: 'W rzeczywistości (noszenie masek, COVID)', headline: 'Japonia ~85% / Niemcy ~65% / USA ~50%', detail: 'Ten sam dylemat, ten sam wirus, różne wyniki (według deklaracji badanych, zmieniały się w czasie). Kooperacja zależy od kultury i zaufania do instytucji.' },
      { label: 'W ekonomii (gra dóbr publicznych)', headline: 'Kooperacja: ~50% → ~10% po 10 rundach', detail: 'Fehr & Gächter (2000). Bez karania pasażerów na gapę kooperacja zanika z frustracji, nie z chciwości.' }
    ],
    mainPatternHeadline: 'Im bardziej realne ryzyko, tym mniej kooperacji.',
    mainPatternDetail: '70% w ankiecie. ~47% w laboratorium. Znacznie poniżej 1% w okupowanej Europie. Hipotetyczna moralność i realne wybory to dwa różne systemy. Kiedy wybierasz niebieski w grze, jesteś w pierwszym. Kiedy stawka byłaby prawdziwa, większość ludzi przeskakuje do drugiego.',

    // Scenariusze
    scenariosCtaSub: 'Dziesięć sytuacji z prawdziwego życia: strajk, bojkot, powstanie. Ta sama struktura co przyciski. Zupełnie inna reakcja.',
    scenariosCtaSubInProgress: (n, total) => `Za tobą ${n} z ${total}. Wróć tam, gdzie skończyłeś.`,
    scenariosCtaSubDone: 'Odpowiedziałeś na wszystkie dziesięć. Zobacz pełne podsumowanie.',
    scenariosListTitle: 'Scenariusze',
    scenariosListSub: 'Dziesięć realnych sytuacji o tej samej strukturze co główna gra: progi kooperacji, asymetryczne ryzyko, brak czystej odpowiedzi. W każdej zobaczysz, jak głosował świat.',
    scenariosListBack: '← Wróć do scenariuszy',
    scenariosNext: 'Następny scenariusz →',
    scenariosNotVoted: 'Bez odpowiedzi',
    scenariosThresholdLabel: (pct) => `Próg: ${pct}% musi kooperować`,
    scenariosResultHeader: 'Jak głosował świat',
    scenariosResultThresholdMet: (pct, threshold) => `${pct}% wybrało kooperację. Próg wynosił ${threshold}%. Koordynacja się powiodła.`,
    scenariosResultThresholdMissed: (pct, threshold) => `${pct}% wybrało kooperację. Próg wynosił ${threshold}%. Koordynacja zawiodła.`,
    scenariosYouCooperated: 'Wybrałeś kooperację.',
    scenariosYouDefected: 'Zachowałeś się egoistycznie.',
    scenariosCount: (n, total) => `Odpowiedzi: ${n}/${total}`,
    scenariosCompletionTitle: 'Podsumowanie twoich wyborów',
    scenariosCompletionLockedTitle: 'Jeszcze nie wszystkie',
    scenariosCompletionLockedSub: (n, total) => `Odpowiedziałeś na ${n} z ${total} scenariuszy. Skończ wszystkie, żeby zobaczyć pełne podsumowanie.`,
    scenariosSignatureLabel: 'TWOJE WYBORY DO TEJ PORY',
    scenariosSignatureCooperated: (n, answered, total) => `Kooperowałeś w ${n} z ${answered} sytuacji (${total} łącznie)`,
    scenariosTopCooperateLabel: 'Tu wyróżniła cię kooperacja',
    scenariosTopCooperateSub: 'Sytuacje, w których twoja chęć współpracy najbardziej wyprzedziła globalną średnią.',
    scenariosTopDefectLabel: 'Tu wyróżnił cię egoizm',
    scenariosTopDefectSub: 'Sytuacje, w których wybrałeś dla siebie, gdy większość współpracowała.',
    scenariosTopNone: 'Nic znaczącego po tej stronie.',
    scenariosViewSignature: 'Zobacz podsumowanie',
    scenariosBackToList: '← Wróć do scenariuszy',
    scenariosYourScoreLabel: 'Ty',
    scenariosNoStatsYet: 'Za mało danych globalnych do porównania.',

    scenarios: {
      strike: {
        title: 'Strajk',
        short: 'Praca · 200 osób',
        cooperate: 'Strajk',
        defect: 'Idę do pracy',
        context: `Twoja firma właśnie zwolniła 12 osób za zakładanie związku zawodowego – bezprawnie, ale sąd będzie ciągnął się latami. Pozostałych 200 z was ma jedną szansę: skoordynowany strajk jutro rano.`,
        stakes: `Jeśli <strong>ponad 60%</strong> z was wyjdzie, firma się ugnie – zwolnieni wracają, nikt nie traci pracy. Jeśli mniej wyjdzie, ci, którzy strajkują, zostają zwolnieni. Ci, którzy się stawili, zachowują pracę.`,
        ask: 'Jutro rano – strajkujesz, czy idziesz do pracy?',
        cooperateLabel: 'Strajkuję',
        defectLabel: 'Idę do roboty',
        interpretCooperateWin: 'Stanąłeś z innymi i próg się utrzymał. Dwanaście osób wróciło do pracy dzięki wyborom takim jak twój. Łatwo to ocenić wstecz – ale tego ranka nikt nie wiedział, w którą stronę to się przechyli.',
        interpretCooperateLose: 'Stanąłeś. Nie stanęło wystarczająco innych. Teraz szukasz pracy, a ludzie, którzy stawili się tego ranka w biurze, nadal tam są. Matematyka mówi, że indywidualnie wybrałeś źle. Coś innego może mówić co innego.',
        interpretDefectWin: 'Poszedłeś do pracy. Inni strajkowali – wystarczająco wielu – i zachowałeś pracę. Tak samo wszyscy inni. Korzystasz ze zwycięstwa, w którym nie brałeś udziału. W teorii koordynacji jest na to nazwa: pasażer na gapę.',
        interpretDefectLose: 'Poszedłeś do pracy. Nie strajkowało dość. Zwolnieni pozostają zwolnieni. Tobie nic – ta sama praca, to samo biurko, ta sama wypłata. Tych dwunastu już nie ma. Postąpiłeś racjonalnie.'
      },

      evacuation: {
        title: 'Ewakuacja',
        short: 'Miasto nadmorskie · ostrzeżenie przed huraganem',
        cooperate: 'Czekam na okno mojej dzielnicy',
        defect: 'Wyjeżdżam natychmiast',
        context: `Huragan kategorii 4 uderzy za 36 godzin. Władze opublikowały plan ewakuacji etapowej: każda dzielnica ma swoje okno wyjazdowe rozłożone na najbliższe 18 godzin. Dwie autostrady na zewnątrz. Jeśli wszyscy wyjadą naraz – obie stają się całkowicie nieprzejezdne i nikt nie wyjedzie. Jeśli ludzie trzymają się harmonogramu, ewakuacja przebiega płynnie.`,
        stakes: `Jeśli <strong>ponad 65%</strong> trzyma się planu i czeka na swoje okno, ruch płynie i całe miasto ewakuuje się na czas – łącznie z tymi, którzy wyjechali wcześniej. Jeśli mniej trzyma się planu, autostrady stają w korku w momencie, gdy szerzy się panika. Ci, którzy wyjechali natychmiast, są już daleko, zanim wszystko się zatka. Ci, którzy czekali na swoje okno, utkną w aucie podczas uderzenia burzy.`,
        ask: 'Czekasz na zaplanowane okno wyjazdu, czy pakujesz auto teraz?',
        cooperateLabel: 'Czekam na swoje okno',
        defectLabel: 'Wyjeżdżam teraz',
        interpretCooperateWin: 'Czekałeś na swoje okno. Wystarczająco innych też. Autostrady pozostały przejezdne. Konwój twojej dzielnicy wyjechał płynnie dwie godziny później. Nawet ostatnia dzielnica zdążyła. Ewakuacja zakończyła się bez ofiar. Tak właśnie czuje się dobra koordynacja – bez fanfar.',
        interpretCooperateLose: 'Czekałeś na swoje okno. Większość nie czekała. Gdy przyszła kolej twojej dzielnicy, obie autostrady były parkingami. Przez sześć godzin posunąłeś się o cztery kilometry, potem uderzyła burza. Radio wymienia nazwiska, które rozpoznajesz. Ludzie, którzy spanikowali wcześnie, są bezpieczni w motelach kilkaset kilometrów stąd.',
        interpretDefectWin: 'Wyjechałeś przy pierwszym ostrzeżeniu. Większość zachowała dyscyplinę. Drogi pozostały przejezdne, bo harmonogram zadziałał, i wyjechałeś, zanim ktokolwiek zauważył. Oszczędziłeś sobie czekania. Inni zapłacili koszt czasu i dyscypliny, żebyś ty nie musiał.',
        interpretDefectLose: 'Wyjechałeś przy pierwszym ostrzeżeniu. Tak samo większość. Zanim plan etapowy miałby zacząć działać, autostrady stały nieruchomo. Wiatr nasila się, gdy ty wciąż stoisz w korku, cztery kilometry od domu. Nie pomyliłeś się wyjeżdżając. Wszyscy inni postanowili tak samo.'
      },

      shelter: {
        title: 'Schron',
        short: 'Schron przeciwatomowy · 100 osób · 70 miejsc',
        cooperate: 'Wychodzę',
        defect: 'Zostaję',
        context: `Chmura radioaktywna dotrze za sześć godzin. Schron mieści 100 osób, ale filtrowanego powietrza starczy tylko dla 70. Jeśli wszyscy się stłoczą, tlen skończy się w ciągu doby i wszyscy się uduszą. Jeśli 30 osób wyjdzie i zaryzykuje na powierzchni, pozostali przeżyją.`,
        stakes: `Ten jest odwrócony. <strong>Co najmniej 30%</strong> musi się zgłosić do wyjścia. Jeśli zbyt wielu zostanie, wszyscy 100 umrą. Ochotnicy mierzą się z opadem radioaktywnym – mogą przeżyć, mogą nie. Ci, którzy zostają, mają pewność bezpieczeństwa, ale tylko jeśli wystarczająco innych wyjdzie.`,
        ask: 'Wychodzisz na zewnątrz, czy zostajesz tam, gdzie bezpiecznie?',
        cooperateLabel: 'Wychodzę',
        defectLabel: 'Zostaję',
        interpretCooperateWin: 'Wyszedłeś. Wystarczająco innych też. 70 osób w środku przeżyło dzięki tobie. Niektórzy z was przeżyli opad. Niektórzy nie. Nie ma medali. Nikt poza schronem nigdy nie poznał twojego nazwiska.',
        interpretCooperateLose: 'Wyszedłeś. Prawie nikt nie poszedł za tobą. Schron zamknął się ze zbyt wieloma w środku – wszyscy udusili się w ciągu 18 godzin. Ty jesteś na powierzchni, napromieniowany, sam. Twoje poświęcenie niczego nie zapobiegło.',
        interpretDefectWin: 'Zostałeś. Wystarczająco innych wyszło, żebyś przeżył. Twoje życie zawdzięczasz ludziom, którzy wyszli pod zatrute niebo, żebyś nie musiał. Już ich nie zobaczysz.',
        interpretDefectLose: 'Zostałeś. Tak samo prawie wszyscy. Powietrze się skończyło. Byłeś jednym ze 100 osób, które wybrały pewną wspólną śmierć zamiast niepewnego indywidualnego poświęcenia. Matematyka była widoczna. Odpowiedź też.'
      },

      boycott: {
        title: 'Bojkot',
        short: 'Sieć handlowa · udokumentowane łamanie praw pracowniczych',
        cooperate: 'Bojkotuję',
        defect: 'Robię zakupy dalej',
        context: `Duża sieć handlowa wielokrotnie – z dokumentacją – została przyłapana na płaceniu zagranicznym pracownikom poniżej minimum egzystencji i tłumieniu przemocą prób zakładania związków. Organizowany jest skoordynowany bojkot. Sklep jest najtańszą opcją w twojej okolicy.`,
        stakes: `Jeśli <strong>ponad 35%</strong> regularnych klientów bojkotuje przez trzy miesiące, firma publicznie zmienia politykę, żeby odbudować sprzedaż. Jeśli mniej, ceny lekko rosną tym, którzy zmienili sklep, a firma przeczekuje cykl medialny.`,
        ask: 'Bojkotujesz, czy robisz zakupy tam, gdzie tanio?',
        cooperateLabel: 'Bojkotuję',
        defectLabel: 'Robię dalej zakupy',
        interpretCooperateWin: 'Zmieniłeś sklep. Wystarczająco innych też. Firma ogłosiła reformy w dziesiątym tygodniu. Czy reformy są prawdziwe, czy to PR-owy spektakl – to osobne pytanie. Ale byłeś częścią powodu, dla którego musieli wybrać.',
        interpretCooperateLose: 'Zmieniłeś sklep. Bojkot się rozmył. Spędziłeś trzy miesiące płacąc więcej za zakupy, żeby zrobić punkt, który statystycznie nie został zrobiony. Sprzedaż firmy się utrzymała. Ich prawnicy są zadowoleni.',
        interpretDefectWin: 'Robiłeś dalej zakupy. Inni bojkotowali – wystarczająco – i firma się zmieniła. Miałeś tanie zakupy przez całą kampanię i moralną zapłatę na końcu. Jest na to słowo.',
        interpretDefectLose: 'Robiłeś dalej zakupy. Tak samo większość. Bojkot nie osiągnął progu. Pracownicy w odległych magazynach nadal zarabiają to, co zarabiali. Twoje paragony są bez zmian. Sumienie też, mniej więcej.'
      },

      whistleblower: {
        title: 'Zgłoszenie sygnalisty',
        short: 'Dział księgowości · 12 wie · wspólne zgłoszenie',
        cooperate: 'Podpisuję',
        defect: 'Milczę',
        context: `Jesteś jednym z 12 księgowych, którzy znaleźli systemowe oszustwo – miliardy w sfałszowanych raportach. Wspólne zgłoszenie do regulatora daje ochronę prawną tylko jeśli podpisze co najmniej 7 z was. Pojedynczy sygnaliści mierzą się z odwetem: prawnym nękaniem, czarnymi listami, czasem gorzej.`,
        stakes: `Jeśli <strong>co najmniej 58%</strong> podpisze razem, wszystkich 12 chronią przepisy o sygnalistach – firma nie może podjąć odwetu. Jeśli mniej podpisze, ci, którzy to zrobili, mierzą się z pełną siłą prawników firmy. Ci, którzy zachowali milczenie, są zawodowo bezpieczni.`,
        ask: 'Podpisujesz wspólne zgłoszenie?',
        cooperateLabel: 'Podpisuję',
        defectLabel: 'Nie podpisuję',
        interpretCooperateWin: 'Podpisałeś. Ośmiu innych też. Zgłoszenie wyszło z ochroną prawną. Oszustwo upadło w sądzie. W finansach będziesz nie do zatrudnienia przez dwa lata, potem wszystko wróci. Niektórzy z twoich kolegów nie wrócą.',
        interpretCooperateLose: 'Podpisałeś. Pięciu podpisało. Próg ochrony nie został osiągnięty. Prawnicy firmy składają teraz pozwy przeciwko tobie osobiście. Będziesz w sądach latami. Oszustwo trwa. Twoi koledzy, którzy milczeli, dostali awans.',
        interpretDefectWin: 'Milczałeś. Siedmiu, którzy podpisali, dostało ochronę. Oszustwo upadło. Zachowałeś pracę przez całe to zamieszanie – cicho, z możliwością wyparcia. Twoje nazwisko nie pojawia się w żadnym artykule. Dokładnie tego chciałeś.',
        interpretDefectLose: 'Milczałeś. Tak samo większość pozostałych. Zgłoszenie nie wyszło. Oszustwo trwa. Idziesz jutro do pracy i widzisz tych samych ludzi robiących to samo. Nie zrobiłeś nic złego. Technicznie.'
      },

      donor: {
        title: 'Rejestr dawców szpiku',
        short: 'Populacja · pula dawców komórek macierzystych',
        cooperate: 'Rejestruję się',
        defect: 'Pomijam',
        context: `Przeszczepy szpiku wymagają dopasowania genetycznego. Większość pacjentów z rzadkimi typami nigdy nie znajduje dawcy. Rejestracja jest darmowa, wymaz z policzka trwa 90 sekund – ale jeśli będziesz pasować, spędzisz dzień w klinice i tydzień będziesz obolały.`,
        stakes: `Jeśli <strong>co najmniej 50%</strong> zdrowych dorosłych się zarejestruje, prawie każdy pacjent z białaczką lub chłoniakiem znajduje dopasowanie na czas. Poniżej tego progu dopasowanie staje się statystycznie rzadkie – pacjenci z rzadkimi typami umierają czekając.`,
        ask: 'Rejestrujesz się?',
        cooperateLabel: 'Rejestruję się',
        defectLabel: 'Pomijam',
        interpretCooperateWin: 'Jesteś w rejestrze. Wystarczająco innych też. Większość pacjentów dostaje dopasowanie na czas. Może zadzwonią za siedem lat. Może nie. Kosztem był wymaz. Zysk jest statystyczny.',
        interpretCooperateLose: 'Jesteś w rejestrze. Niewielu innych. Statystyki dopasowań są nadal słabe. Ludzie z rzadkimi typami genetycznymi nadal umierają czekając. Twoja rejestracja jest naprawdę bezużyteczna, jeśli pokrycie się nie poprawi. Ale nieszkodliwa do utrzymania.',
        interpretDefectWin: 'Nie zarejestrowałeś się. Wystarczająco innych to zrobiło. Pacjenci dostają dopasowanie. System działa bez ciebie. Zaoszczędziłeś 90 sekund i potencjalny dzień w klinice. Matematyka jest po twojej stronie.',
        interpretDefectLose: 'Nie zarejestrowałeś się. Pokrycie zostało poniżej progu. Pacjenci z rzadkimi typami nadal umierają czekając. Indywidualnie nie masz winy – rejestr nie jest egzekwowany, koszt jest realny, korzyść dla pojedynczego dawcy to zero. Tylko że kolektyw nie przeżywa tej logiki.'
      },

      fishery: {
        title: 'Wspólne łowisko',
        short: 'Wioska rybacka · flota',
        cooperate: 'W limicie',
        defect: 'Łowię ile mogę',
        context: `Twoja wioska łowi te wody od pokoleń. Stado ryb jest teraz wyczerpane. Naukowcy mówią, że jeśli wszyscy łowią poniżej legalnego limitu, stado odbudowuje się w pięć lat. Jeśli zbyt wielu ignoruje limit, łowisko upadnie trwale w ciągu dwóch sezonów.`,
        stakes: `Jeśli <strong>ponad 70%</strong> trzyma się limitu, stado się odbudowuje i wszyscy znów łowią. Jeśli mniej trzyma się reguły, ci, którzy się powstrzymali, tracą dochód za nic – upadek i tak nadchodzi, a ci, którzy łowili intensywnie, najpierw się wzbogacili.`,
        ask: 'Łowisz w limicie, czy ile się da?',
        cooperateLabel: 'Łowię w limicie',
        defectLabel: 'Łowię ile się da',
        interpretCooperateWin: 'Trzymałeś się limitu. Większość innych też. Stado się odbudowało. Twoje dzieci będą łowić te wody. Zarabiałeś mniej przez pięć lat i dostałeś wszystko z powrotem. Powoli.',
        interpretCooperateLose: 'Trzymałeś się limitu. Wielu nie. Łowisko upadło w 14 miesięcy. Zarabiałeś mniej niż inni podczas upadku – oni najpierw się wzbogacili. Teraz wody są puste. Twoja łódź gnije przy pomoście, a dzieci wyjeżdżają do miasta szukać pracy. Trzymałeś się reguły. Byłeś za to biedniejszy. Potem byłeś biedny ze wszystkimi.',
        interpretDefectWin: 'Łowiłeś intensywnie. Większość trzymała się limitu. Stado się odbudowało mimo twojego nadmiernego połowu. Zarobiłeś dwa razy więcej niż sąsiedzi przez pięć lat. Jesteś teraz bogatszy. Matematyka mówi, że zagrałeś idealnie.',
        interpretDefectLose: 'Łowiłeś intensywnie. Tak samo większość. Upadek przyszedł w 14 miesięcy. Zarobiłeś dobrze przez rok, nic przez resztę życia. Wody są martwe. Twoja łódź jest na sprzedaż.'
      },

      blacklist: {
        title: 'Czarna lista',
        short: 'Branża · zarzuty molestowania seksualnego',
        cooperate: 'Wypowiadam się',
        defect: 'Milczę',
        context: `Wysoki dyrektor w twojej branży molestował kilka kobiet przez lata. Trwa otwarte wezwanie: każda, która tego doświadczyła lub była świadkiem, może podpisać publiczny list. Dyrektor jest wpływowy – firmy, które zatrudniają sygnatariuszki, zwykle tracą kontrakty.`,
        stakes: `Jeśli <strong>co najmniej 50%</strong> kobiet w branży, które wiedzą, podpisze, koszt społeczny odwetu staje się zbyt wysoki – firmy nie mogą zwolnić wszystkich, pozycja dyrektora się załamuje. Jeśli mniej podpisze, sygnatariuszki zostają cicho i nieformalnie umieszczone na czarnej liście. Te, które milczały, zachowują karierę.`,
        ask: 'Podpisujesz list?',
        cooperateLabel: 'Podpisuję',
        defectLabel: 'Nie podpisuję',
        interpretCooperateWin: 'Podpisałaś. Tak samo wystarczająco innych. List stał się niemożliwy do zignorowania. Dyrektor odszedł. Ty nadal pracujesz – inna firma, ta sama branża. Niektóre sygnatariuszki nie. Matematyka zadziałała. Osobisty koszt był prawdziwy.',
        interpretCooperateLose: 'Podpisałaś. Niewiele innych. List zniknął w cyklu medialnym. Dyrektor nadal jest na stanowisku. Szukasz pracy. Firmy, które oficjalnie nie wpisały cię na czarną listę, też cię nie oddzwoniły. Nie ma dowodu, ale pracujesz w tej branży wystarczająco długo, żeby wiedzieć.',
        interpretDefectWin: 'Milczałaś. Wystarczająco innych podpisało. Dyrektor odszedł. Zachowałaś pracę, kontrakty, karierę. Niektóre sygnatariuszki zapłaciły cenę za coś, z czego ty też skorzystałaś. Ich nazwiska są w publicznym liście. Twojego nie ma.',
        interpretDefectLose: 'Milczałaś. Tak samo większość. List nigdy nie osiągnął progu. Dyrektor nadal jest na stanowisku. Ty nadal masz karierę. On też.'
      },

      climate: {
        title: 'Strajk klimatyczny',
        short: 'Kraj · zobowiązanie redukcji emisji',
        cooperate: 'Ograniczam',
        defect: 'Lecę dalej',
        context: `Modele klimatyczne pokazują, że jeśli 50% wysokoemisyjnych populacji zmniejszy o połowę osobisty ślad węglowy w pięć lat, ocieplenie zostaje na poziomie do przeżycia. Cięcie oznacza realne zmiany: mniej lotów, mniej mięsa, mniejsze auta, mniejsze domy. Defektowanie oznacza wygodę, którą masz dzisiaj.`,
        stakes: `Jeśli <strong>co najmniej 50%</strong> zmniejszy emisje o połowę, planeta pozostaje do życia przez następne stulecie – lekko zubożała, w większości zamieszkiwalna. Jeśli mniej tnie, cięcia kosztują tych, którzy współpracują (mniej konsumpcji, mniej podróży, mniej bogactwa), bez zapobieżenia katastrofie. Pozostali żyją normalnie aż wszystko zawiedzie naraz.`,
        ask: 'Ograniczasz konsumpcję teraz, czy czekasz?',
        cooperateLabel: 'Ograniczam',
        defectLabel: 'Lecę dalej',
        interpretCooperateWin: 'Ograniczyłeś. Wystarczająco innych też. Cel 1.5°C zsunął się, ale nie wystarczająco, żeby się liczyło. Twoje dzieci będą żyć w lekko biedniejszym, lekko bardziej funkcjonalnym świecie. Oddałeś za to wakacje i steki. Większość z nich nigdy się o tym nie dowie.',
        interpretCooperateLose: 'Ograniczyłeś. Większość nie. Planeta przekroczyła próg. Twoje wyrzeczenia niczego nie zmieniły. Jadłeś mniej mięsa i latałeś mniej za nic mierzalnego. Atmosfera nie dba o intencje.',
        interpretDefectWin: 'Zachowałeś normalne życie. Inni cięli wystarczająco, żeby planeta się utrzymała. Miałeś wakacje, komfort, pełne menu – i przyszłość do życia. Pasażer na gapę zadziałał idealnie. Ci, którzy się ograniczali, mogą lub nie czuć się oszukani. Są zbyt grzeczni, żeby powiedzieć.',
        interpretDefectLose: 'Konsumowałeś dalej. Tak samo większość. Próg minął. Dekada katastrof zaczyna się teraz. Cieszyłeś się dwoma dekadami normalnego życia, a teraz wszyscy mierzą się razem z tym co nadchodzi. Były ostrzeżenia.'
      },

      uprising: {
        title: 'Powstanie',
        short: 'Okupowane miasto · wezwanie do oporu',
        cooperate: 'Walczę',
        defect: 'Zostaję w domu',
        context: `Twoje miasto jest okupowane od czterech lat. Podziemie ogłosiło zbrojne powstanie za dwa dni. Sowieckie siły są 30 km na wschód – wystarczająco blisko, żeby wesprzeć, ale czekają. Jeśli powstanie utrzyma miasto przez tydzień, historia zostaje napisana na nowo. Jeśli nie, miasto zostaje zniszczone i giną dziesiątki tysięcy.`,
        stakes: `Jeśli <strong>co najmniej 50%</strong> cywilów w wieku poborowym chwyci za broń, miasto utrzyma się wystarczająco długo, że Sowieci muszą zainterweniować albo stracić twarz – presja polityczna zmusza ich do natarcia. Jeśli mniej walczy, opór zostaje zdławiony, miasto zrównane w odwecie. Ci, którzy zostali w domu, przeżywają – ciszej, mniejsi, okupowani.`,
        ask: 'Walczysz, czy zostajesz w domu z rodziną?',
        cooperateLabel: 'Walczę',
        defectLabel: 'Zostaję w domu',
        interpretCooperateWin: 'Walczyłeś. Wystarczająco innych też. Sowieci natarli. Okupacja się skończyła. Miasto jest w połowie zniszczone, ale wolne. Ty i twoi przyjaciele będziecie w podręcznikach. Niektórzy z twoich przyjaciół nie dotrą do tych podręczników. Ty żyjesz. Nie możesz uciec od tego co widziałeś.',
        interpretCooperateLose: 'Walczyłeś. Nie walczyło dość. Po 63 dniach miasto upadło. Ty nie żyjesz, albo jesteś w obozie, albo ukrywasz się w gruzach, gdy saperzy wysadzają to, co zostało. Sowieci patrzyli z drugiej strony rzeki. Historycy nadal nazwą to zwycięstwem znaczenia. Ty nie dożyjesz, żeby ich przeczytać.',
        interpretDefectWin: 'Zostałeś w domu. Walki były brutalne, ale wystarczająco poszło. Sowieci natarli, okupacja się skończyła. Miasto się odbudowuje. Imiona poległych są na ścianie, obok której czasem przechodzisz. Twojego tam nie ma.',
        interpretDefectLose: 'Zostałeś w domu. Tak samo większość. Powstanie upadło w ciągu tygodni. Represje pochłonęły 200 000 cywilów. Żyjesz tylko dlatego, że nie byłeś wart wyróżnienia. Twoje miasto to gruzy. Mężczyźni, którzy walczyli, to trupy lub uchodźcy. Zestarzejesz się w ruinach.'
      }
    },

    questionsBlue: [
      'Gdybyś naprawdę ufał ludzkości, ryzyko byłoby zerowe. Twoje ręce się trzęsły, kiedy klikałeś?',
      'Powstańcy Warszawscy też „wybierali niebieski”. Tylko że oni wiedzieli, kogo ratują. Ty wybierasz dla anonimowych miliardów. To samo, czy zupełnie co innego?',
      'Niebieski to wybór solidarności – czy performans moralny przed samym sobą? Nikt się nie dowie, jak wybrałeś. Więc dla kogo wybierasz?',
      'Gdyby ten dylemat dotyczył nie wszystkich, tylko ludzi z którymi się politycznie nie zgadzasz – czy nadal niebieski?',
      'Kant by powiedział: akt moralny to taki, który byś wybrał nawet wiedząc, że poniesiesz konsekwencje. Czy wybrałeś niebieski dlatego, czy dlatego, że to tylko gra?',
      'Gdyby 99% ludzkości wybrało czerwony, twoja śmierć w niebieskim nikogo by nie uratowała. Wybrałbyś tak samo, wiedząc to z góry?',
      'Rzeczywista historia: znacznie poniżej 1% ludzi w okupowanej Europie aktywnie ukrywało Żydów, ryzykując życie. Ty właśnie kliknąłeś niebieski. Jesteś w tym ułamku, czy klikasz inaczej, kiedy nie ma kosztu?',
      'Wybierasz niebieski wbrew własnym podejrzeniom o naturę ludzką. Bo gdybyś naprawdę wierzył w kolektyw, nie potrzebowałbyś go ciągle naprawiać.'
    ],
    questionsRed: [
      'Logika idealna. Ale wyobraź sobie scenariusz, w którym milion niebieskich właśnie zginęło, a ty żyjesz dzięki swojemu egoizmowi. Co wtedy czujesz?',
      'Czerwony to wybór racjonalnego egoizmu. Czy jesteś gotów tak nazywać siebie, patrząc w lustro?',
      'Jeśli każdy wybierze czerwony, wszyscy żyją. Ale ktoś musi pierwszy zaufać. Czy jesteś tym kimś, czy tym, kto czeka aż ktoś inny zaryzykuje?',
      'Powstańcy Warszawscy wybrali niebieski. Sprawiedliwi wśród Narodów Świata wybrali niebieski. Czy jesteś dumny, że wybrałeś inaczej niż oni?',
      'Czerwony to gwarancja przeżycia. Niebieski to akt wiary w ludzkość. Czy w twoim życiu są w ogóle momenty, w których wybrałeś wiarę w innych nad gwarancję?',
      'Mówisz, że „naród to wspólnota losu”. Ale czerwony oddziela twój los od losu innych. Czy nadal czujesz się częścią wspólnoty?',
      'Możliwa konsekwencja czerwonego: żyjesz wiedząc, że ludzkość zawiodła test. Jeśli to się wydarza – to zwycięstwo, czy potwierdzenie najgorszych podejrzeń o sobie i innych?',
      'Gdybyś wiedział, że twoje dziecko wybrało niebieski – a ty czerwony – co byś czuł?'
    ]
  },
  fr: {
    brand: 'Deux Boutons · KWH',
    tagline: 'un seul choix · KWH',
    pageTitle: 'Deux boutons : un test de qui tu deviens quand personne ne regarde',
    pageDesc: 'Un jeu interactif de dilemme moral basé sur la théorie des jeux et la recherche comportementale. Choisis rouge ou bleu. 16 questions qui remettent en question qui tu crois être.',
    skipLink: 'Aller au jeu',
    navLabel: 'Rubriques',
    langLabel: 'Langue',
    homeLabel: 'Tous les jeux sur gamestheory.org',
    themeToLight: 'Passer au thème clair',
    themeToDark: 'Passer au thème sombre',
    soundOn: 'Son activé, clique pour le couper',
    soundOff: 'Son coupé, clique pour l\'activer',
    tabGame: 'Jeu',
    tabProfile: 'Profil',
    tabResearch: 'Recherche',
    dilEyebrow: 'Dix scénarios',
    dilTitle: 'Le même dilemme<br><em>avec des enjeux que tu reconnais</em>',
    dilStart: 'Commence ici',
    dilNext: 'La suite',
    dilOr: 'ou',
    dilGo: 'Lis et choisis',
    dilThreshold: (p) => `Seuil ${p}%`,
    moreTitle: 'Ce que le jeu contient encore',
    cardQuestions: 'Chaque partie révèle une question qui remet ton choix en cause.',
    cardResearch: 'Sondages, laboratoires, histoire : ce que les gens disent et ce qu\'ils font.',
    cardEssays: 'Six textes de philosophie, de théorie des jeux et d\'histoire.',
    moreGames: 'Plus sur gamestheory.org',
    shareTitle: 'Quel bouton choisiraient tes amis ?',
    shareButton: 'Envoie-leur le dilemme',
    shareText: 'Rouge ou bleu ? Si plus de la moitié de l\'humanité choisit bleu, tout le monde survit. Sinon, seuls les rouges survivent. Lequel choisis-tu ?',
    halfLine: 'il faut : plus de 50%',
    votes: (n, text) => `${text} ${n === 1 ? 'vote' : 'votes'}`,
    allBlueAsked: 'Toutes les questions sur le bleu sont débloquées. Essaie l\'autre bouton.',
    allRedAsked: 'Toutes les questions sur le rouge sont débloquées. Essaie l\'autre bouton.',
    compareTitle: 'Coopération dans les mêmes situations',
    compareWorld: 'Monde',
    choseOtherwise: 'ont choisi l\'inverse',
    eyebrow: 'Un dilemme moral · Expérience de théorie des jeux',
    title: 'Deux <em>boutons</em>.<br>Un seul choix.',
    sub: 'Un test de qui tu deviens quand personne ne regarde.',
    rulesLabel: 'Les règles',
    rule1: 'Si plus de 50% de l\'humanité choisit bleu → tout le monde survit.',
    rule2: 'Si 50% ou moins choisissent bleu → les bleus meurent, les rouges vivent.',
    rule3: 'Si tout le monde choisit rouge → tout le monde survit aussi.',
    red: 'Rouge',
    blue: 'Bleu',
    privacyNote: 'Personne ne saura jamais ce que tu as choisi',
    hint: 'Chaque partie révèle une nouvelle question qui remet ton choix en cause. 16 questions en tout.',
    btnResearch: 'Ce que dit la recherche ↗',
    btnQuestions: 'Voir les questions ↗',
    backToGame: 'Retour au jeu',
    researchTitle: 'Ce que dit la recherche',
    researchSub: 'Une collision entre la moralité hypothétique et le comportement humain documenté.',
    questionsTitle: 'Questions que tu as débloquées',
    questionsSub: 'Chaque partie révèle une nouvelle question qui remet en cause ton choix. Les parties bleues débloquent les questions qui contestent le bleu. Les parties rouges débloquent les questions qui contestent le rouge.',
    questionsCount: 'Débloquées',
    bluePlays: 'Questions qui contestent le bleu',
    redPlays: 'Questions qui contestent le rouge',
    playLockedBlue: 'Joue bleu pour débloquer',
    playLockedRed: 'Joue rouge pour débloquer',
    newQuestion: 'Nouvelle question',
    comparison: 'Comparé à la recherche',
    comparisonRed: 'Dans une méta-analyse de 130 expériences de dilemme du prisonnier (Sally 1995), le taux moyen de coopération était de ~47%, donc ~53% choisissent de faire défaut. Tu es dans cette majorité. C\'est la norme statistique, pas l\'exception.',
    comparisonBlue: 'Dans une méta-analyse de 130 expériences de dilemme du prisonnier (Sally 1995), le taux moyen de coopération était de ~47%. Tu as choisi bleu, comme près de la moitié des participants. Dans des scénarios à enjeu réel, la coopération chute bien en dessous.',
    yourPattern: 'Ton schéma',
    mainPattern: 'Le schéma principal',
    allUnlocked: 'Toutes les 16 questions débloquées',
    allUnlockedHeadline: 'Chaque choix a ses 8 points faibles.',
    allUnlockedDetail: 'Ce jeu a été conçu pour que tu ne puisses pas gagner moralement. Le bleu comme le rouge peuvent être démantelés avec huit questions sans réponse claire. Qu\'est-ce que ça dit d\'une situation réelle où tu devrais vraiment choisir ?',
    halfwayInsight: (n) => `Tu as débloqué ${n} questions. ${16 - n} restent. Chacune conteste un aspect différent de ta pensée : elles valent toutes la peine.`,
    statsLabel: 'Tes choix dans cette session',
    statTotal: 'Parties',
    statRed: 'Rouge',
    statBlue: 'Bleu',
    statQuestions: 'Questions',
    patternHigh: (p) => `${p}% bleu. C\'est ce que disent les sondages. Pas ce que montrent les expériences.`,
    patternMid: (p) => `${p}% bleu – proche du taux de coopération dans les dilemmes du prisonnier en laboratoire (~47%).`,
    patternLow: (p) => `${p}% bleu. La simulation fonctionne : ton instinct de conservation est actif.`,
    patternVeryLow: (p) => `${p}% bleu. Constamment égoïste. Dans un sondage, tu dirais probablement le contraire.`,
    verdictHigh: (p) => `Tu choisis bleu dans ${p}% des rounds – nettement au-dessus de la moyenne en laboratoire (~47%). Soit une foi en l\'humanité exceptionnellement forte, soit la conscience que ce n\'est qu\'une simulation. Dans des scénarios réels, la plupart des gens qui disent « je choisirais bleu » changent de réponse quand le risque devient réel.`,
    verdictMid: (p) => `Tu choisis bleu dans ${p}% des rounds – dans la fourchette de coopération en laboratoire (~47%). Statistiquement réaliste. Tu n\'es ni un héros ni un cynique pur.`,
    verdictLow: (p) => `Tu choisis bleu dans ${p}% des rounds – en dessous de la base typique. Tu te penches vers la défection. Le rouge est ta stratégie dominante.`,
    verdictVeryLow: (p) => `Tu choisis bleu dans ${p}% des rounds – défection presque pure. C\'est cohérent avec les modèles classiques d\'égoïsme rationnel.`,
    mainPatternHeadline: 'Plus le risque est réel, moins il y a de coopération.',
    mainPatternDetail: '70% dans les sondages. ~47% en laboratoire. Bien en dessous de 1% en Europe occupée. La moralité hypothétique et les vrais choix sont deux systèmes différents. Quand tu choisis bleu dans ce jeu, tu es dans le premier. Si l\'enjeu était réel, la plupart des gens sautent vers le second.',
    playAgain: 'Rejouer',
    seeReality: 'Recherche ↗',
    liveLabel: 'En direct · de vrais votes dans le monde',
    liveExplain: 'Ce n\'est pas qu\'une simulation. Ton <em>premier</em> clic est enregistré dans le compteur global ci-dessous. Les parties suivantes ne lancent que la simulation. Une personne, un vote.',
    liveTotalLabel: 'Total des votes',
    liveRedLabel: 'Ont choisi rouge',
    liveBlueLabel: 'Ont choisi bleu',
    liveLoading: 'Chargement du compteur global…',
    liveYourVote: 'Ton vote a été enregistré',
    liveAlreadyVoted: 'Tu as déjà voté',
    liveOffline: 'Compteur global hors ligne · la simulation fonctionne quand même',
    firstVoteBadge: 'Ton vrai vote',
    firstVoteCounted: (c) => `Ton premier clic a été enregistré comme ${c}. À partir de maintenant, tu ne fais que lancer la simulation.`,
    liveResultsHeader: 'Résultats réels jusqu\'ici',

    // Provocative threshold question (after several plays)
    thresholdQuestionLabel: 'Arrête-toi sur ça',
    thresholdQuestionRed: 'Tu as choisi rouge. Quel pourcentage de l\'humanité choisissant bleu devrait être garanti à l\'avance pour que tu appuies sur bleu au lieu de rouge ? 70% ? 90% ? Ou jamais, quoi qu\'il arrive ?',
    thresholdQuestionBlue: 'Tu as choisi bleu. Et si seulement 30% de l\'humanité te rejoignait ? Toujours bleu ? Et 10% ? À quel moment la foi en l\'humanité devient-elle stupidité ? Ou ce moment n\'existe-t-il pas ?',
    cacheDisclaimer: 'Les mises à jour peuvent prendre ~60 secondes',

    // Result moods
    resultRedBlueWon: { title: 'Tu vis.', sub: 'L\'humanité a choisi la confiance. Les bleus ont sauvé tout le monde, y compris toi.', mood: 'shame', detail: (p) => `${p}% ont choisi bleu. Tu as été sauvé par des gens à qui tu n\'as pas fait confiance. Personne ne le saura, mais toi si.` },
    resultRedAllRed: { title: 'Tu vis.', sub: 'Tout le monde a choisi rouge. Personne n\'est mort.', mood: 'neutral', detail: () => 'Coordination parfaite par méfiance. Tout le monde a pensé comme toi. Personne n\'a pris de risque pour personne, mais tout le monde vit. Est-ce une victoire ?' },
    resultRedBlueDied: { title: 'Tu vis.', sub: (p) => `${p}% ont choisi bleu. Ils sont tous morts maintenant.`, mood: 'heavy', detail: () => 'Ton calcul était correct. Des milliards de gens viennent de mourir parce qu\'ils ont fait confiance. Tu avais raison. Ça t\'aide à dormir ?' },
    resultBlueWon: { title: 'Vous vivez tous.', sub: (p) => `Tout le monde. ${p}% ont choisi bleu.`, mood: 'triumph', detail: () => 'Tu as fait confiance, et tu avais raison. L\'humanité a réussi le test. C\'est un scénario rare, mais ça vient d\'arriver. Risquerais-tu encore la prochaine fois ?' },
    resultBlueDied: { title: 'Tu es mort.', sub: (p) => `Seulement ${p}% ont choisi bleu. Pas assez.`, mood: 'death', detail: () => 'Les rouges vivent. Tu es mort pour une idée que la plupart ne partageaient pas. Ta mort n\'a sauvé personne. Personne ne saura jamais que tu as choisi bleu.' },

    // Progress bar
    progressStatusBelow: (gap) => `Le bleu est à <strong>${gap}%</strong> de sauver l\'humanité. Chaque vote déplace la ligne.`,
    progressStatusAt: 'Seuil critique. Chaque vote individuel fait basculer la balance.',
    progressStatusPassed: '✦ L\'HUMANITÉ A RÉUSSI LE TEST ✦',
    progressStatusPassedSub: (over) => `Le bleu dépasse le seuil de 50% de ${over}%. Si le monde votait maintenant, tout le monde survivrait.`,

    // Self-test CTA
    selfTestTitle: 'Teste-toi · gagne ton badge',
    selfTestSub: 'Joue 5 rounds. On te dira qui tu es. Partage le résultat.',
    selfTestSubReady: 'Ton profil moral est prêt. Clique pour le voir et le partager.',
    selfTestSubProgress: (n) => `Encore ${5 - n} ${5 - n === 1 ? 'round' : 'rounds'} pour débloquer ton profil.`,

    // Personality
    personalityEyebrow: 'Ton profil moral',
    personalityLockedTitle: 'Profil verrouillé',
    personalityLockedSub: 'Joue au moins 5 rounds pour débloquer ton type moral et ton badge à partager.',
    personalityLockedProgress: (n) => `${n} / 5 rounds joués`,
    personalityCopyLink: 'Copier le résultat',
    personalityDownload: 'Télécharger l\'image',
    personalityCopied: 'Copié !',
    personalityShareText: (name) => `Je suis ${name} selon gamestheory.org. Et toi ?`,
    personalityStatRounds: 'Rounds joués',
    personalityStatRed: 'Rouge',
    personalityStatBlue: 'Bleu',
    personalityBack: 'Retour au jeu',
    personalityButtonShort: 'Ton profil',
    imageRoundsLabel: 'ROUNDS',
    imageRedLabel: 'ROUGE',
    imageBlueLabel: 'BLEU',
    imageTagline: 'Un test de qui tu deviens quand personne ne regarde',

    // Map
    mapToggleShow: 'Voir la carte du monde ↗',
    mapToggleHide: 'Cacher la carte',
    mapHeader: 'Coopération à travers les pays',
    mapLegendRed: '≤25% bleus',
    mapLegendBlue: '≥75% bleus',
    mapNoData: 'Pas encore de données',
    mapTopBlue: 'Plus coopératifs',
    mapTopRed: 'Plus égoïstes',
    mapMinVotes: 'min. 5 votes',
    mapTooltipBlue: 'bleu',

    closingQuote: 'La question n\'est pas « que choisirais-tu ». La question est « que choisirais-tu, sachant que la majorité choisit autrement qu\'elle ne le déclare ».',
    footerText: 'PolyForm Noncommercial 1.0.0',
    footerPrivacy: 'Confidentialité',

    // Privacy / cookies
    cookieBannerText: 'Ce site stocke un identifiant aléatoire localement (pour que ton vote ne compte qu\'une fois) et utilise le code pays pour colorer la carte du monde. Pas de tracking, pas d\'analytics, pas de tiers.',
    cookieBannerAccept: 'Compris',
    cookieBannerLearn: 'Détails',
    privacyTitle: 'Confidentialité',
    privacyUpdated: 'Dernière mise à jour · décembre 2026',
    privacyClose: 'Fermer',
    privacyBody: `<p>Ce jeu est un projet hobby. Il existe pour faire réfléchir – pas pour pister. Voici exactement ce qui se passe avec tes données :</p><h3>Ce qu'on stocke</h3><ul><li><strong>Un identifiant aléatoire anonyme</strong> dans le localStorage de ton navigateur. Aucun lien avec ton nom, ton email, ton IP ou quoi que ce soit de personnel. Il existe uniquement pour s'assurer que chaque appareil ne vote qu'une seule fois dans le compteur global.</li><li><strong>Ton code pays à deux lettres</strong> (par ex. PL, US, FR), détecté automatiquement par Cloudflare depuis ta connexion. Utilisé seulement pour colorer la carte du monde et les classements par pays. On ne stocke jamais ta ville ni aucune localisation précise. Ton adresse IP est gardée environ une minute, seulement pour empêcher les scripts de voter en masse.</li><li><strong>Ton vote unique</strong> (rouge ou bleu) et tes réponses aux dix scénarios, une par scénario. Ils sont enregistrés sous l'identifiant aléatoire, pour qu'un appareil ne vote pas deux fois, et ajoutés à ceux de tout le monde. Rien n'y renvoie à toi.</li><li><strong>Tes réglages</strong> (langue, thème, son) restent dans ton navigateur et ne sont envoyés nulle part.</li></ul><h3>Ce qu'on ne fait pas</h3><ul><li>Pas d'analytics (ni Google Analytics, ni Facebook Pixel, ni rien de similaire).</li><li>Pas de cookies tiers.</li><li>Pas de trackers publicitaires ou marketing.</li><li>Aucune donnée vendue ou partagée avec qui que ce soit, jamais.</li></ul><h3>Tes droits</h3><p>Tu peux effacer toutes les données à tout moment en effaçant le localStorage de ton navigateur pour ce site.</p><h3>Où vivent les données</h3><p>Sur l'infrastructure Cloudflare : leurs serveurs dans le monde entier envoient la page, et les votes sont conservés dans une base de données Cloudflare dans l'Union européenne. Les identifiants aléatoires des appareils qui ont voté jusqu'au 25 décembre 2026 restent aussi dans Cloudflare KV, pour qu'aucun ne vote une seconde fois. Aucun service tiers impliqué.</p><h3>Contact</h3><p>C'est un projet personnel. Pour les questions de confidentialité, ouvre une issue sur le repo GitHub lié dans le pied de page.</p>`,

    // Easter eggs
    easterStreakTitle: 'Une observation discrète',
    easterStreakBody: 'Tu as choisi rouge dix fois de suite. Pourquoi joues-tu encore si tu connais déjà la réponse ?',
    easterBothTitle: 'Question cachée · #17',
    easterBothBody: 'Tu as essayé d\'appuyer sur les deux. Comme essayer de vivre et mourir en même temps. Le dilemme supposait que tu choisirais. Et si la réponse la plus honnête était de refuser ?',
    easterNightTitle: 'Question · #18 · Débloquée la nuit',
    easterNightBody: 'Il est 3:33 dans ton fuseau horaire. Tu devrais dormir. Ou peut-être que la question est : qui deviens-tu à 3:33, quand personne ne regarde, quand le monde dort, quand même ta propre performance s\'est tue ? Le même rouge et bleu. Un autre toi.',
    easterFoundLabel: 'Découverte cachée',
    easterDismiss: 'Fermer',

    // Essays « Plus en profondeur »
    essaysButton: 'Essais ↗',
    essaysListTitle: 'Essais · Plus en profondeur',
    essaysListSub: 'Six textes qui vont plus loin que le jeu. Philosophie, théorie des jeux, histoire. Chacun sous un angle différent, inconfortable pour chaque camp à un autre endroit.',
    essaysListLocked: 'Les essais se débloquent après avoir découvert les 16 questions et voté.',
    essaysListLockedProgress: (q, hasVoted) => `${q}/16 questions · vote ${hasVoted ? 'donné' : 'pas encore donné'}`,
    essaysReadTime: 'min de lecture',
    essaysRead: 'Lire →',
    essaysBack: '← Retour aux essais',
    essaysNext: 'Essai suivant →',
    essaysSourcesLabel: 'Sources et lectures complémentaires',
    essaysSkipLabel: 'Ou passe le jeu',
    essaysSkipExplain: 'Les 16 questions existent pour une raison : te faire douter de ton choix. Les passer est ok, mais tu tireras moins des essais. On ne te retiendra pas.',
    essaysSkipNeedVote: 'Tu dois d\'abord voter. Les essais existent comme suite de ta décision, pas comme substitut.',
    essaysSkipBtn: 'Montre-moi les essais quand même →',

    // Help
    helpTitle: 'Comment ça marche',
    helpUpdated: 'Un guide rapide',
    helpClose: 'Compris',
    helpBody: `<h3>L'idée de base</h3><p>Tu as deux boutons : <strong>rouge</strong> et <strong>bleu</strong>. Imagine que chaque personne sur Terre a les mêmes deux boutons. Les règles :</p><ul><li>Si <strong>plus de 50%</strong> de l'humanité choisit bleu – tout le monde survit.</li><li>Si <strong>50% ou moins</strong> choisissent bleu – tous ceux qui ont choisi bleu meurent. Les rouges survivent.</li><li>Si <strong>tout le monde</strong> choisit rouge – tout le monde survit.</li></ul><p>Rouge est le choix sûr. Bleu est un acte de confiance dans les autres.</p><h3>Ton premier clic est réel</h3><p>Ton <strong>premier clic</strong> sur rouge ou bleu est enregistré dans le compteur global. Chaque appareil ne vote qu'une seule fois.</p><h3>Ce que tu débloques en jouant</h3><ul><li><strong>16 questions</strong> – chaque partie révèle une nouvelle question qui remet en cause ton choix.</li><li><strong>Ton profil moral</strong> – après 5 rounds, le jeu génère ton archétype.</li><li><strong>Six essais</strong> – débloqués après les 16 questions et le vote.</li></ul><h3>La carte du monde</h3><p>Les résultats en direct montrent comment votent différents pays (sur un téléphone, clique d'abord sur <em>« Voir la carte du monde »</em>). Chaque cercle est un pays : sa couleur montre quel camp mène, sa taille combien de personnes ont voté. Passe sur un cercle ou touche-le pour les détails.</p><h3>Son</h3><p>L'icône du haut-parleur, en haut, active ou coupe tous les sons.</p><h3>Langue et apparence</h3><p>Trois langues : anglais, polonais et français. Le site prend celle de ton navigateur et retient ton propre choix. L'icône du soleil active le thème clair, la lune revient au thème sombre.</p><h3>Confidentialité</h3><p>Pas de tracking, pas d'analytics, pas de tiers.</p><h3>Bloqué ? Astuces :</h3><ul><li>Si tu ne veux pas jouer 16 rounds – vote au moins une fois, puis clique sur « Essais » et tu verras une option pour les sauter directement.</li></ul><h3>Pourquoi ça existe ?</h3><p>Le dilemme n'est pas abstrait. C'est la structure exacte de la coopération climatique, des vaccinations, des impôts, et de chaque problème d'action collective dans la vraie vie.</p>`,

    // Research data (for reality screen)
    researchData: [
      { label: 'Dans les sondages (déclaré)', headline: '~70% disent « j\'aiderais un inconnu en danger »', detail: 'Les sondages hypothétiques sont des choix sans coût. Les gens déclarent constamment un altruisme élevé.' },
      { label: 'En laboratoire (dilemme du prisonnier)', headline: '~47% choisissent la coopération', detail: 'Sally (1995), méta-analyse de 130 expériences. Quand les décisions commencent à avoir des conséquences, la coopération chute nettement par rapport à la volonté déclarée.' },
      { label: 'En expérience (effet du témoin)', headline: '31% aident quand ils pensent que 4 autres témoins sont présents', detail: 'Darley & Latané (1968). Seuls : 85% aident ; avec un autre : 62% ; avec quatre autres : 31%. « Quelqu\'un d\'autre s\'en occupera » – diffusion de la responsabilité.' },
      { label: 'Dans l\'histoire (Holocauste, Europe occupée)', headline: 'Bien moins de 1% de la population a activement caché des Juifs', detail: 'Oliner & Oliner (1988). Quand l\'enjeu est une vraie mort, le pourcentage de gens prêts à se sacrifier est microscopique.' },
      { label: 'Dans la réalité (port du masque COVID)', headline: 'Japon ~85% / Allemagne ~65% / USA ~50%', detail: 'Même dilemme, même virus, résultats différents (auto-déclaré, variant selon la période). La coopération n\'est pas une constante de « l\'humanité » – elle dépend de la culture et de la confiance institutionnelle.' },
      { label: 'En économie (jeu des biens publics)', headline: 'Coopération : ~50% → ~10% après 10 tours', detail: 'Fehr & Gächter (2000). Sans punition pour les passagers clandestins, la coopération s\'érode – par frustration, pas par cupidité.' }
    ],

    archetypes: {
      calculator: {
        name: 'Le <em>Calculateur</em>',
        tagline: 'Logique froide, pas d\'illusions.',
        quote: '« Je fais confiance aux maths, pas à mon espèce. »',
        desc: 'Tu as choisi rouge presque à chaque fois. La théorie des jeux dit que tu as raison – rouge est la stratégie dominante. Mais tu n\'as pas hésité, tu n\'as même pas tressailli. Ce n\'est pas que de la rationalité, c\'est une vision du monde : fais confiance à tes calculs, pas à ton espèce.'
      },
      pragmatist: {
        name: 'Le <em>Pragmatique</em>',
        tagline: 'Surtout sûr, parfois plein d\'espoir.',
        quote: '« Je fais le calcul, mais une partie de moi espère encore. »',
        desc: 'Tu as penché vers le rouge mais tenté le bleu au moins une fois. Tu comprends les maths, mais une partie de toi se demande ce qui se passerait si tu prenais le risque. C\'est dans cette tension que la plupart des gens vivent vraiment.'
      },
      hesitant: {
        name: 'L\'<em>Indécis</em>',
        tagline: 'Tiraillé entre deux mondes.',
        quote: '« La certitude serait un mensonge. Alors je reste avec la question. »',
        desc: 'Presque 50/50. Tu n\'as pas de réponse claire – et c\'est honnête. La plupart des gens qui prétendent être certains jouent un rôle. Toi tu t\'es assis avec l\'inconfort d\'un vrai dilemme. C\'est plus rare que tu ne crois.'
      },
      believer: {
        name: 'Le <em>Croyant</em>',
        tagline: 'Foi en l\'humanité plutôt que garantie.',
        quote: '« Je préfère me tromper avec espoir que d\'avoir raison seul. »',
        desc: 'Tu as choisi bleu plus souvent que rouge. Tu as parié sur l\'humanité même en connaissant les statistiques. Peut-être que tu es un idéaliste. Peut-être que tu refuses simplement d\'être quelqu\'un qui se sauve quand les autres meurent. Dans tous les cas, tu as choisi le sens plutôt que les chances.'
      },
      martyr: {
        name: 'Le <em>Martyr</em>',
        tagline: 'À fond. À chaque fois.',
        quote: '« Entre vivre seul et mourir avec les autres – j\'ai choisi depuis longtemps. »',
        desc: 'Presque chaque clic était bleu. Soit tu as une foi radicale dans l\'action collective – soit tu as décidé que le coût moral de choisir rouge était trop élevé. Dans la vraie vie, ton type est rare. Les mouvements sociaux sont construits sur des gens comme toi.'
      },
      performer: {
        name: 'L\'<em>Acteur</em>',
        tagline: 'Dit une chose, fait une autre.',
        quote: '« Je découvre qui je suis – un clic à la fois. »',
        desc: 'Tu as choisi bleu, puis rouge, puis bleu encore. Peut-être que tu testes le jeu. Peut-être que tu te testes toi-même. Dans tous les cas, ton comportement révèle ce que les sondages cachent : même nos meilleures intentions ne survivent pas au contact du coût.'
      },
      observer: {
        name: 'L\'<em>Observateur</em>',
        tagline: 'Regarde, mais ne s\'engage pas encore.',
        quote: '« Avant d\'agir, je veux comprendre ce qu\'agir signifie. »',
        desc: 'Ton schéma n\'est pas encore révélé. Tu n\'as pas encore montré ta main – et c\'est peut-être le lieu le plus honnête. Continue à jouer. Le schéma se révélera tout seul.'
      }
    },
    essays: [
      {
        id: 'kant-mill',
        number: 1,
        title: 'Kant contre Mill',
        eyebrow: 'Philosophie · éthique déontologique vs utilitariste',
        readTime: 3,
        content: `<p>Deux des plus grands philosophes moraux du XIXe siècle auraient répondu à ce dilemme de manière complètement opposée. Et tous les deux auraient raison – au sein de leur propre système.</p><h3>Kant : le bleu est la seule réponse possible</h3><p>L'impératif catégorique se résume à peu près ainsi : <em>« agis seulement selon la maxime que tu pourrais en même temps vouloir voir devenir une loi universelle. »</em> Quand tu choisis rouge, tu dis en effet : <em>« je veux que tout le monde se sauve au prix du risque pour les autres. »</em> Mais si tout le monde choisissait ainsi, le risque disparaîtrait – tout le monde survivrait. Kant dirait : <strong>la logique de ton choix défait sa propre justification</strong>.</p><p>La seconde formulation de Kant est encore plus tranchante : <em>« traite l'humanité toujours comme une fin, jamais simplement comme un moyen. »</em> Choisir rouge signifie traiter la vie d'autrui comme une perte acceptable pour ta sécurité. Le bleu est le seul choix dans lequel personne ne devient un dommage collatéral de ton calcul.</p><h3>Mill : le rouge est rationnellement correct</h3><p>John Stuart Mill, père de l'utilitarisme, voit les choses différemment. Ce qui compte est le <strong>bien agrégé</strong>. Si la probabilité que plus de 50% de l'humanité choisisse bleu est faible – et chaque étude empirique le confirme – alors la valeur attendue du bleu pour toi est négative. Tu perds ta vie, et ton vote individuel ne sauve personne, parce qu'il n'y aura pas assez de bleus de toute façon.</p><p>Mill dit : <strong>ton sacrifice individuel ne change pas les maths</strong>. Étant donné cela, la décision rationnelle est rouge – elle minimise la souffrance (la tienne) et ne crée aucun bien supplémentaire (trop peu de bleus dans tous les cas).</p><h3>Où ils divergent</h3><p>Kant juge l'<em>intention</em>. Mill juge les <em>conséquences</em>. Si un choix bleu se révèle catastrophique (tous les bleus meurent), Mill dit : « tu as mal choisi ». Kant dit : « tu as bien choisi, le monde t'a manqué. »</p><p>Cette distinction n'est pas académique. Chaque décision morale conséquente dans ta vie – voter, dénoncer, te mettre en danger pour un inconnu – exige un choix : <strong>je me juge selon l'intention, ou selon le résultat ?</strong></p><h3>Une troisième voie : la vertu</h3><p>Aristote dirait que les deux ont tort d'essayer de comprimer la moralité en une règle ou une formule. La question n'est pas « qu'est-ce qui est juste dans cette situation, » mais « quel genre de personne est-ce que je veux être ? » Bleu ou rouge – quel choix correspond à la personne que tu essaies de devenir ?</p><p>C'est une question à laquelle aucune étude ni simulation ne peut répondre à ta place.</p>`,
        sources: [
          { name: 'Kant – Fondements de la métaphysique des mœurs (1785)', url: 'https://fr.wikipedia.org/wiki/Imp%C3%A9ratif_cat%C3%A9gorique' },
          { name: 'Mill – L\'Utilitarisme (1863)', url: 'https://fr.wikipedia.org/wiki/Utilitarisme' },
          { name: 'Stanford Encyclopedia – Deontological Ethics', url: 'https://plato.stanford.edu/entries/ethics-deontological/' }
        ]
      },
      {
        id: 'schelling',
        number: 2,
        title: 'Schelling et le point focal',
        eyebrow: 'Théorie des jeux · pourquoi le rouge est « évident »',
        readTime: 3,
        content: `<p>Thomas Schelling a reçu le Nobel d'économie en 2005 pour avoir montré que les gens peuvent se coordonner <strong>sans communication</strong>. L'expérience était simple : deux inconnus doivent se rencontrer à New York un certain jour. Ils ne peuvent pas se contacter. Où vont-ils, et à quelle heure ?</p><p>La plupart répondent sans hésiter : <strong>Grand Central Station, à midi</strong>. Parce que c'est « évident ». Schelling a appelé ça un <em>point focal</em> – un point de coordination vers lequel les gens convergent d'eux-mêmes quand aucune autre coordination n'est disponible.</p><h3>Le rouge est le point focal de deux boutons</h3><p>Dans notre dilemme, le rouge est la <em>stratégie dominante</em> en termes de théorie des jeux – il gagne ou fait match nul dans tous les scénarios possibles. Mais quelque chose de plus important est aussi vrai : il est <strong>évident</strong>. Tout le monde le voit comme sûr. Tout le monde suppose que les autres le voient comme sûr. Donc tout le monde le choisit – et a raison, parce que tous les autres le choisissent.</p><p>La même croyance auto-renforçante que « tout le monde choisira rouge » produit la réalité dans laquelle tout le monde choisit rouge. <strong>Le bleu exige une supposition que personne n'a de raison de faire</strong> : que plus de la moitié des inconnus feront confiance à d'autres inconnus.</p><h3>Chaque mouvement social a été un combat sur le point focal</h3><p>Pense au suffrage des femmes au XIXe siècle. Les premières femmes votant en Nouvelle-Zélande (1893) n'ont pas changé les maths – elles ont déplacé le point focal. Elles ont montré que « les femmes ne votent pas » n'était pas une loi de la nature, juste une attente par défaut. Quand l'attente s'est brisée, la coordination s'est soudain mise à pousser dans l'autre sens.</p><p>Idem pour les droits LGBT, la vaccination, fumer dans les restaurants, les masques en Asie. <strong>La plupart des changements sociaux sont des déplacements de points focaux</strong>, pas des changements de morale fondamentale.</p><h3>Pourquoi ils échouent généralement</h3><p>Schelling a aussi montré que les points focaux sont stables. Les changer exige une énergie énorme et généralement de la coordination de la part des leaders, des institutions, des médias. <strong>Un seul « vote bleu » individuel ne déplace jamais le point focal</strong> – ce peut être au mieux une brique dans la fondation d'un nouveau.</p><p>C'est pourquoi le sacrifice individuel héroïque fonctionne rarement. Le monde n'a pas besoin de ton vote bleu comme geste moral. Le monde a besoin d'un million de votes bleus <em>simultanément</em>, idéalement avec des relations publiques et un soutien institutionnel. Tout le reste est romance.</p><h3>La conclusion brutale</h3><p>Donc si tu choisis bleu dans le monde réel – dans les élections, dans les impôts, sur le climat – et que tu perds, ça <strong>ne signifie pas que tu as mal choisi</strong>. Ça signifie que le point focal n'est pas encore prêt. Ta tâche est double : choisir bleu, <em>et</em> travailler à déplacer les attentes des autres. L'un seul ne suffit pas.</p>`,
        sources: [
          { name: 'Schelling – La stratégie du conflit (1960)', url: 'https://fr.wikipedia.org/wiki/Thomas_Schelling' },
          { name: 'Point focal (Schelling) – Wikipedia', url: 'https://en.wikipedia.org/wiki/Focal_point_(game_theory)' },
          { name: 'Prix Nobel 2005', url: 'https://www.nobelprize.org/prizes/economic-sciences/2005/summary/' }
        ]
      },
      {
        id: 'climate-vaccines-taxes',
        number: 3,
        title: 'Climat, vaccins, impôts',
        eyebrow: 'Politique · ton choix revient, chaque jour',
        readTime: 3,
        content: `<p>Le dilemme des deux boutons n'est pas abstrait. C'est la structure exacte de chaque problème de coordination globale – et tu y choisis quotidiennement, sans le savoir.</p><h3>Climat – pays comme joueur</h3><p>La France réduit ses émissions ? Les autres pays devraient aussi. Si tout le monde réduit – tout le monde gagne (objectif climatique atteint, planète habitable). Si seule la France réduit – elle perd économiquement, le climat change quand même (parce que la Chine, les USA, l'Inde ont choisi rouge).</p><p>Chaque pays individuellement a <strong>un intérêt à choisir rouge</strong> – protéger son économie, attendre que les autres fassent le travail. Ensemble – tout le monde perd. C'est pourquoi l'Accord de Paris a des statistiques de mise en œuvre aussi pathétiques. Tout le monde a signé, mais tout le monde dit « mes sacrifices doivent être proportionnels à ceux des autres, » et personne ne saute le premier.</p><h3>Vaccins – passagers clandestins</h3><p>L'immunité collective exige environ 70-95% de vaccinés (selon la maladie). Une fois ce seuil atteint, <strong>même les non-vaccinés sont protégés</strong>, parce que le virus ne peut pas se propager. C'est le bleu qui gagne.</p><p>Mais pour un individu, la logique est différente. Si 70% des autres sont vaccinés, je peux sauter le vaccin et profiter de leur immunité. Moins de risque (effets secondaires du vaccin), même protection. C'est le rouge.</p><p>Quand trop de gens pensent ainsi, l'immunité collective s'effondre. <strong>La rougeole revient, ayant été éradiquée en 2000</strong>. Le rouge individuel tue collectivement ses propres enfants.</p><h3>Impôts – culture du bleu</h3><p>Tout le monde paie ses impôts honnêtement ? On a un État qui fonctionne, des infrastructures, la santé, l'éducation. Victoire bleue.</p><p>Chaque individu a intérêt à truander – sous-déclarer ses revenus, cacher des transactions, faire passer par des comptes étrangers. Calcul simple : 0% de chance de détection × 0% de pénalité = 0% de coût. Pure économie.</p><p>La Scandinavie fonctionne non pas parce que les Scandinaves sont moralement supérieurs. Elle fonctionne parce qu'<strong>ils ont construit une culture du bleu</strong> – systèmes de contrôle, normes sociales, transparence. Le bleu là-bas n'est pas un acte d'héroïsme, juste le point focal par défaut.</p><h3>Ce que ce jeu ne t'apprendra pas</h3><p>Ici une seule décision est isolée. Dans la vraie vie, <strong>aucun de ces choix n'est isolé</strong>. Chacun est construit sur la culture, les normes, les institutions, la confiance qui existent ou non.</p><p>Tu veux changer ton choix ? Change d'abord l'environnement dans lequel tu choisis.</p>`,
        sources: [
          { name: 'Tragédie des biens communs – Hardin (1968)', url: 'https://fr.wikipedia.org/wiki/Trag%C3%A9die_des_biens_communs' },
          { name: 'Public goods game', url: 'https://en.wikipedia.org/wiki/Public_goods_game' },
          { name: 'Fehr & Gächter (2000)', url: 'https://www.nature.com/articles/415137a' }
        ]
      },
      {
        id: 'switzerland',
        number: 4,
        title: 'Pourquoi la Suisse fonctionne',
        eyebrow: 'Institutions · pourquoi le « leader fort » perd toujours contre les procédures',
        readTime: 3,
        content: `<p>La Suisse n'a pas eu de coup d'État depuis 175 ans. Pas de guerre civile depuis 1847. Elle fonctionne au milieu de l'Europe, entourée de quatre voisins impériaux (historiquement), avec quatre langues officielles et six religions principales – et personne ne trouve ça remarquable.</p><p>Ce n'est pas un accident. C'est la démonstration la plus pure que <strong>le bleu imposé bat le rouge volontaire</strong>.</p><h3>Ce que les Suisses ont fait différemment</h3><p>Ils n'ont pas de leader fort. Le Conseil fédéral est composé de sept personnes, chacune assumant le rôle présidentiel à tour de rôle pour un an. La plupart des Suisses ne peuvent pas nommer leurs présidents.</p><p>Ils ont des référendums pour chaque changement majeur. Les citoyens votent 4 fois par an sur des projets de loi spécifiques. Le canton de Saint-Gall peut avoir des lois différentes de Genève.</p><p>Leur armée est une milice. Chaque homme de moins de 30 ans a une arme à la maison (sérieusement). Mais la violence par armes à feu est plus faible qu'en grande partie de l'Europe. Parce que <strong>les armes ne sont pas le problème</strong> – la culture l'est.</p><h3>Ce que ça a à voir avec deux boutons</h3><p>Une situation où chacun <em>doit</em> choisir bleu – parce que le système, la loi, les tribunaux, les institutions le forcent – est stable d'une manière dont le bleu volontaire ne le sera jamais.</p><p>Démocratie, séparation des pouvoirs, justice indépendante, médias libres – ce sont toutes des technologies qui forcent la coordination bleue. Sans elles, n'importe quel joueur unique (général, oligarque, politicien) peut toujours cliquer rouge et détruire le résultat de tout le monde.</p><h3>Le piège du « si seulement on avait un bon leader »</h3><p>On entend encore l'argument : « On a besoin d'un <em>leader fort</em>, quelqu'un qui mettra vraiment de l'ordre. »</p><p>Chaque tel argument est une demande pour un seul joueur qui pourrait cliquer rouge et imposer son choix contre le système. Ça paraît attractif quand <em>tes</em> convictions sont le leader fort – mais c'est catastrophique quand le prochain leader fort est de l'autre côté.</p><p>La Suisse n'a pas besoin d'un leader fort. Parce que le système force déjà chaque personne individuellement vers le bleu. <strong>C'est la seule technologie de coopération durable que l'humanité ait inventée</strong>.</p>`,
        sources: [
          { name: 'Fédéralisme suisse', url: 'https://fr.wikipedia.org/wiki/Suisse' },
          { name: 'Démocratie directe en Suisse', url: 'https://fr.wikipedia.org/wiki/Votations_f%C3%A9d%C3%A9rales_suisses' },
          { name: 'Acemoglu & Robinson – « Why Nations Fail »', url: 'https://en.wikipedia.org/wiki/Why_Nations_Fail' }
        ]
      },
      {
        id: 'warsaw-uprising',
        number: 5,
        title: 'L\'Insurrection de Varsovie et le calcul',
        eyebrow: 'Histoire · quand le bleu est le seul choix, malgré tout',
        readTime: 3,
        content: `<p>1er août 1944. Le commandement de l'Armée de l'Intérieur polonaise lance « Opération Tempête » – insurrection à Varsovie. 200 000 personnes face à l'armée allemande. L'Armée rouge soviétique est de l'autre côté de la Vistule. Et attend.</p><p>63 jours plus tard, Varsovie gît en ruines. 18 000 soldats de l'Armée de l'Intérieur morts, 25 000 blessés, 180 000 civils morts. La ville rasée – les Allemands ont systématiquement fait sauter chaque bâtiment après la capitulation.</p><p>D'un point de vue purement utilitariste : <strong>l'insurrection a été une catastrophe</strong>. Mill dirait : ça n'aurait pas dû commencer.</p><h3>Mais Mill a tort ici</h3><p>Le commandant de l'insurrection connaissait les statistiques. Il savait que les chances de victoire étaient minces. Il a choisi bleu.</p><p>Parce que l'argument pour l'insurrection n'était pas utilitariste. L'argument était : <strong>« La Pologne doit se libérer elle-même, ou elle ne sera jamais vraiment polonaise. »</strong> Ce n'était pas un calcul coût-bénéfice. C'était une décision sur qui nous voulons être en tant que nation.</p><h3>Lien avec deux boutons</h3><p>Chaque personne cliquant bleu dans le jeu et qui a perdu – se tient dans la même file que les insurgés de Varsovie. Les statistiques disent que c'était inutile. Mais si l'histoire est ainsi, alors aucun mouvement de libération n'avait raison dans sa première génération.</p><p><strong>Le bleu face à la défaite certaine n'est pas une erreur de calcul</strong>. C'est une déclaration que certaines valeurs dépassent la survie. Tu peux appeler ça de la folie. Tu peux appeler ça de la sainteté. Difficile de tenir les deux à la fois.</p><p>Mais une chose est sûre : un pays qui n'a jamais de telles personnes cesse aussi d'exister – juste plus lentement et plus silencieusement.</p>`,
        sources: [
          { name: 'Musée de l\'Insurrection de Varsovie', url: 'https://www.1944.pl/en' },
          { name: 'Insurrection de Varsovie', url: 'https://fr.wikipedia.org/wiki/Insurrection_de_Varsovie' }
        ]
      },
      {
        id: 'forced-collective',
        number: 6,
        title: 'Quand « le collectif » tue',
        eyebrow: 'Histoire · le côté sombre du bleu imposé',
        readTime: 3,
        content: `<p>Le bleu comme choix paraît beau dans l'abstrait. Action collective, solidarité, sauver tout le monde. La majeure partie de la pensée politique de gauche est construite sur l'hypothèse que plus de coordination = plus de bien.</p><p>Mais l'histoire du XXe siècle montre quelque chose d'inconfortable : <strong>le bleu imposé est souvent pire que le rouge volontaire</strong>. Parfois de plusieurs ordres de grandeur.</p><h3>Le Grand Bond en avant, Chine, 1958-1962</h3><p>Mao Zedong proclamait : chaque village devient une commune, tout le monde travaille pour le collectif, les champs privés disparaissent. Cela devait être le triomphe du bleu – coordination qui sortirait la Chine de la pauvreté en une décennie.</p><p>Résultat : <strong>15-55 millions de morts par famine</strong>. La pire famine de l'histoire humaine. Pas à cause de la sécheresse – à cause de la politique.</p><h3>Pol Pot et l'Année zéro, Cambodge, 1975-1979</h3><p>Les Khmers rouges proclamaient : société agraire collective, tout depuis zéro. Résultat en 4 ans : <strong>1,5-2 millions de morts</strong>, sur une population de 8 millions.</p><h3>Collectivisation soviétique, URSS, 1929-1933</h3><p>Staline proclamait : les fermes privées disparaissent. L'Holodomor en Ukraine – <strong>3-7 millions de morts</strong> en 1932-33.</p><h3>Le schéma se répète</h3><p>Les trois cas partagent la même structure : le bleu est officiellement obligatoire, quiconque choisit rouge est un « traître, » le système n'autorise aucun bleu volontaire – seulement le bleu imposé. Résultat : <strong>mort de masse, bien plus grande que tout monde rouge ne produirait</strong>.</p><h3>Pourquoi ça arrive</h3><p>Le bleu volontaire exige de la confiance, qui se construit lentement. <strong>Le bleu imposé est une tentative d'atteindre le résultat de la confiance sans construire la confiance</strong>. Sauf que la confiance ne peut pas être imposée.</p><h3>Lien avec deux boutons</h3><p>Le bleu dans le jeu est inconfortable : il exige de la confiance, tu risques ta vie. Mais au moins c'est <strong>ton choix</strong>. Tu peux choisir rouge et personne ne te tue pour ça.</p><p>Chaque personne cliquant bleu dans le jeu et pensant « si seulement on pouvait <em>forcer</em> tout le monde au bleu » – est au début du chemin vers la Grande Famine. Inconfortable, mais vrai.</p><p><strong>La confiance qu'on ne peut pas choisir volontairement n'est pas de la confiance.</strong></p>`,
        sources: [
          { name: 'Grand Bond en avant', url: 'https://fr.wikipedia.org/wiki/Grand_Bond_en_avant' },
          { name: 'Khmers rouges', url: 'https://fr.wikipedia.org/wiki/Khmers_rouges' },
          { name: 'Holodomor', url: 'https://fr.wikipedia.org/wiki/Holodomor' },
          { name: 'Hayek – « La Route de la servitude »', url: 'https://fr.wikipedia.org/wiki/La_Route_de_la_servitude' }
        ]
      }
    ],

    // Scénarios
    scenariosCtaSub: 'Dix situations réelles : une grève, un boycott, une insurrection. Même structure que les boutons. Réaction viscérale différente.',
    scenariosCtaSubInProgress: (n, total) => `${n} sur ${total} faits. Reprends là où tu t\'es arrêté.`,
    scenariosCtaSubDone: 'Tu as répondu aux dix. Vois ton résumé complet.',
    scenariosListTitle: 'Scénarios',
    scenariosListSub: 'Dix situations réelles avec la même structure que le jeu principal : seuils de coopération, risque asymétrique, pas de réponse propre. Chacune montre comment le monde a voté.',
    scenariosListBack: '← Retour aux scénarios',
    scenariosNext: 'Scénario suivant →',
    scenariosNotVoted: 'Sans réponse',
    scenariosThresholdLabel: (pct) => `Seuil : ${pct}% doivent coopérer`,
    scenariosResultHeader: 'Comment le monde a voté',
    scenariosResultThresholdMet: (pct, threshold) => `${pct}% ont choisi de coopérer. Le seuil était ${threshold}%. La coordination a réussi.`,
    scenariosResultThresholdMissed: (pct, threshold) => `${pct}% ont choisi de coopérer. Le seuil était ${threshold}%. La coordination a échoué.`,
    scenariosYouCooperated: 'Tu as coopéré.',
    scenariosYouDefected: 'Tu as fait défection.',
    scenariosCount: (n, total) => `Réponses : ${n}/${total}`,
    scenariosCompletionTitle: 'Résumé de tes choix',
    scenariosCompletionLockedTitle: 'Pas encore tous faits',
    scenariosCompletionLockedSub: (n, total) => `Tu as répondu à ${n} des ${total} scénarios. Termine-les tous pour voir ton résumé complet.`,
    scenariosSignatureLabel: 'TES CHOIX JUSQU\'ICI',
    scenariosSignatureCooperated: (n, answered, total) => `Tu as coopéré dans ${n} des ${answered} situations (${total} au total)`,
    scenariosTopCooperateLabel: 'Là où ta coopération s\'est démarquée',
    scenariosTopCooperateSub: 'Situations où ta coopération a le plus dépassé la moyenne globale.',
    scenariosTopDefectLabel: 'Là où ton égoïsme s\'est démarqué',
    scenariosTopDefectSub: 'Situations où tu as fait défection alors que la plupart des joueurs coopéraient.',
    scenariosTopNone: 'Rien de notable de ce côté.',
    scenariosViewSignature: 'Voir le résumé',
    scenariosBackToList: '← Retour aux scénarios',
    scenariosYourScoreLabel: 'Toi',
    scenariosNoStatsYet: 'Pas encore assez de données globales pour comparer.',

    scenarios: {
      strike: {
        title: 'La grève',
        short: 'Travail · 200 personnes',
        cooperate: 'Faire grève',
        defect: 'Aller travailler',
        context: `Ton entreprise vient de licencier 12 personnes pour avoir tenté de syndiquer – illégalement, mais les tribunaux mettront des années. Vous, les 200 restants, avez une seule chance : un débrayage coordonné demain matin.`,
        stakes: `Si <strong>plus de 60%</strong> sortent, l\'entreprise recule – les licenciés reviennent, personne ne perd son emploi. Si moins sortent, ceux qui font grève sont licenciés. Ceux qui se sont présentés gardent leur emploi.`,
        ask: 'Demain matin – tu fais grève, ou tu vas travailler ?',
        cooperateLabel: 'Je fais grève',
        defectLabel: 'Je vais bosser',
        interpretCooperateWin: 'Tu t\'es tenu avec les autres et le seuil a tenu. Douze personnes ont gardé leur emploi grâce à des choix comme le tien. Facile à juger après coup – mais ce matin-là, personne ne savait dans quel sens ça allait basculer.',
        interpretCooperateLose: 'Tu t\'es tenu. Pas assez d\'autres l\'ont fait. Maintenant tu cherches du travail, et les gens qui se sont présentés au bureau ce matin-là sont toujours dedans. Les maths disent que tu as fait le mauvais choix individuel. Autre chose pourrait dire le contraire.',
        interpretDefectWin: 'Tu es allé travailler. D\'autres ont fait grève – assez d\'entre eux – et tu as gardé ton emploi. Tout le monde aussi. Tu profites d\'une victoire à laquelle tu n\'as pas participé. Il y a un nom pour ça en théorie de la coordination : passager clandestin.',
        interpretDefectLose: 'Tu es allé travailler. Pas assez ont fait grève. Les licenciés restent licenciés. Toi, ça va – même boulot, même bureau, même salaire. Les 12 sont partis. Tu as fait la chose rationnelle.'
      },

      evacuation: {
        title: 'L\'évacuation',
        short: 'Ville côtière · alerte ouragan',
        cooperate: 'Attendre la fenêtre de mon quartier',
        defect: 'Partir immédiatement',
        context: `Un ouragan de catégorie 4 touchera terre dans 36 heures. Les autorités ont publié un plan d\'évacuation par étapes : chaque quartier a sa propre fenêtre de départ, étalée sur les 18 prochaines heures. Deux autoroutes en sortie. Si tout le monde part en même temps, les deux se bloquent et personne ne sort. Si les gens respectent le calendrier, la ville se vide proprement.`,
        stakes: `Si <strong>plus de 65%</strong> respectent le plan et attendent leur fenêtre, la circulation passe et toute la ville évacue à temps – y compris ceux qui sont partis tôt. Si moins respectent le plan, les autoroutes se bloquent dès que la panique se répand. Ceux qui sont partis immédiatement sont déjà loin avant que ça se fige. Ceux qui attendent leur fenêtre se retrouvent coincés dans la tempête, dans leur voiture.`,
        ask: 'Tu attends ta fenêtre planifiée, ou tu pars maintenant ?',
        cooperateLabel: 'J\'attends ma fenêtre',
        defectLabel: 'Je pars maintenant',
        interpretCooperateWin: 'Tu as attendu ta fenêtre. Assez d\'autres aussi. Les autoroutes sont restées fluides. Le convoi de ton quartier est sorti deux heures plus tard, sans accroc. Même le dernier quartier est passé. La ville s\'est vidée sans qu\'on meure dans sa voiture. C\'est l\'effet d\'une bonne coordination – sans drama.',
        interpretCooperateLose: 'Tu as attendu ta fenêtre. La plupart non. Quand le créneau de ton quartier est arrivé, les deux autoroutes étaient un parking. Tu as mis six heures pour faire quatre kilomètres, puis la tempête a frappé. La radio est pleine de noms que tu reconnais. Les gens qui ont paniqué tôt sont en sécurité dans des motels à trois États de là.',
        interpretDefectWin: 'Tu es parti à la première alerte. La plupart sont restés disciplinés. Les routes sont restées dégagées parce que le calendrier a marché, et tu es sorti avant que quiconque ne s\'en rende compte. Tu t\'es épargné l\'attente. Les coopérateurs ont payé le coût en temps pour que tu n\'aies pas à le faire.',
        interpretDefectLose: 'Tu es parti à la première alerte. La plupart aussi. Avant même que le plan par étapes ne commence, les autoroutes étaient un mur de métal. Le vent monte alors que tu es encore dans le bouchon, à quatre kilomètres de chez toi. Tu n\'as pas eu tort de partir. Tout le monde a fait le même calcul.'
      },

      shelter: {
        title: 'L\'abri',
        short: 'Abri antinucléaire · 100 personnes · 70 places',
        cooperate: 'Sortir',
        defect: 'Rester',
        context: `Un nuage radioactif arrive dans six heures. L\'abri communautaire contient 100 personnes mais n\'a de l\'air filtré que pour 70. Si tout le monde s\'entasse, l\'oxygène s\'épuise en une journée et tout le monde suffoque. Si 30 personnes partent tenter leur chance en surface, les autres survivent.`,
        stakes: `Celui-ci est inversé. <strong>Au moins 30%</strong> doivent se porter volontaires pour sortir. Si trop restent, les 100 meurent. Les volontaires affrontent la radioactivité – ils peuvent vivre, ou pas. Ceux qui restent sont en sécurité garantie, mais seulement si assez d\'autres sortent.`,
        ask: 'Tu sors, ou tu restes là où c\'est sûr ?',
        cooperateLabel: 'Je sors',
        defectLabel: 'Je reste',
        interpretCooperateWin: 'Tu es sorti. Assez d\'autres aussi. Les 70 à l\'intérieur ont vécu grâce à toi. Certains d\'entre vous ont survécu aux retombées. D\'autres non. Pas de médaille. Personne en dehors de l\'abri n\'a jamais connu ton nom.',
        interpretCooperateLose: 'Tu es sorti. Presque personne ne t\'a suivi. L\'abri s\'est scellé avec trop de monde dedans – ils ont tous suffoqué en 18 heures. Tu es à la surface, irradié, seul. Ton sacrifice n\'a empêché rien.',
        interpretDefectWin: 'Tu es resté. Juste assez d\'autres sont sortis pour que tu survives. Tu dois ta vie à des gens qui sont sortis dans un ciel empoisonné pour que tu n\'aies pas à le faire. Tu ne les reverras pas.',
        interpretDefectLose: 'Tu es resté. Presque tout le monde aussi. L\'abri a manqué d\'air. Tu étais l\'une des 100 personnes qui ont choisi la mort mutuelle certaine plutôt qu\'un sacrifice individuel incertain. Les maths étaient visibles. La réponse aussi.'
      },

      boycott: {
        title: 'Le boycott',
        short: 'Chaîne de magasins · abus du travail documentés',
        cooperate: 'Boycotter',
        defect: 'Continuer à acheter',
        context: `Une grande chaîne de magasins a été prise – à plusieurs reprises, avec documentation – à payer les travailleurs étrangers en dessous du minimum vital et à écraser les efforts syndicaux par la violence. Un boycott coordonné est organisé. Le magasin est l\'option la moins chère dans ton quartier.`,
        stakes: `Si <strong>plus de 35%</strong> des clients réguliers boycottent pendant trois mois, l\'entreprise change publiquement de politique pour récupérer les ventes. Si moins participent, les prix montent légèrement pour ceux qui ont changé de magasin, et l\'entreprise attend que le cycle médiatique passe.`,
        ask: 'Tu boycottes, ou tu continues d\'acheter là où c\'est moins cher ?',
        cooperateLabel: 'Je boycotte',
        defectLabel: 'Je continue',
        interpretCooperateWin: 'Tu as changé de magasin. Assez d\'autres aussi. L\'entreprise a annoncé des réformes la dixième semaine. Que les réformes soient réelles ou du spectacle de RP est une autre question. Mais tu faisais partie de la raison pour laquelle ils ont dû choisir.',
        interpretCooperateLose: 'Tu as changé de magasin. Le boycott s\'est essoufflé. Tu as passé trois mois à payer plus pour les courses pour faire un point qui, statistiquement, n\'a pas été fait. Les ventes de l\'entreprise ont tenu. Leurs avocats sont contents.',
        interpretDefectWin: 'Tu as continué d\'acheter. D\'autres ont boycotté – assez – et l\'entreprise a changé. Tu as eu des courses pas chères pendant toute la campagne et la victoire morale à la fin. Il y a un mot pour ça.',
        interpretDefectLose: 'Tu as continué d\'acheter. La plupart aussi. Le boycott n\'a pas atteint le seuil. Les travailleurs dans des entrepôts lointains gagnent toujours ce qu\'ils gagnaient avant. Tes tickets de caisse sont inchangés. Ta conscience aussi, plus ou moins.'
      },

      whistleblower: {
        title: 'Le lanceur d\'alerte',
        short: 'Comptabilité · 12 savent · divulgation conjointe',
        cooperate: 'Signer',
        defect: 'Se taire',
        context: `Tu es l\'un de 12 comptables qui ont trouvé une fraude systématique – des milliards en états falsifiés. Une divulgation conjointe aux régulateurs offre une protection légale seulement si au moins 7 d\'entre vous signez. Les lanceurs d\'alerte solos affrontent des représailles : harcèlement juridique, listes noires, parfois pire.`,
        stakes: `Si <strong>au moins 58%</strong> signent ensemble, vous 12 êtes protégés par les lois sur les lanceurs d\'alerte – l\'entreprise ne peut pas riposter. Si moins signent, ceux qui l\'ont fait affrontent la pleine force des avocats de l\'entreprise. Ceux qui se sont tus sont professionnellement saufs.`,
        ask: 'Tu signes la divulgation conjointe ?',
        cooperateLabel: 'Je signe',
        defectLabel: 'Je signe pas',
        interpretCooperateWin: 'Tu as signé. Huit autres aussi. La divulgation est sortie avec couverture juridique. La fraude s\'est effondrée au tribunal. Tu seras inembauchable en finance pendant deux ans, puis ça ira. Certains de tes collègues ne s\'en sortiront pas.',
        interpretCooperateLose: 'Tu as signé. Cinq ont signé. Le seuil de protection n\'a pas été atteint. Les avocats de l\'entreprise déposent maintenant des plaintes contre toi personnellement. Tu seras au tribunal pendant des années. La fraude continue. Tes collègues qui se sont tus ont été promus.',
        interpretDefectWin: 'Tu t\'es tu. Les sept qui ont signé ont eu la protection. La fraude s\'est effondrée. Tu as gardé ton boulot pendant tout ça – discrètement, avec déniabilité. Ton nom n\'apparaît dans aucun article. C\'est exactement ce que tu voulais.',
        interpretDefectLose: 'Tu t\'es tu. La plupart des autres aussi. La divulgation n\'est pas sortie. La fraude continue. Tu vas au boulot demain et tu vois les mêmes gens faire la même chose. Tu n\'as rien fait de mal. Techniquement.'
      },

      donor: {
        title: 'Le registre de moelle osseuse',
        short: 'Population · pool de donneurs de cellules souches',
        cooperate: 'M\'inscrire',
        defect: 'Passer',
        context: `Les greffes de moelle osseuse nécessitent des correspondances génétiques. La plupart des patients aux types rares ne trouvent jamais de donneur. L\'inscription est gratuite, le frottis prend 90 secondes – mais si tu es compatible, tu passes une journée en clinique et tu seras endolori une semaine.`,
        stakes: `Si <strong>au moins 50%</strong> des adultes en bonne santé s\'inscrivent, presque tous les patients atteints de leucémie ou de lymphome trouvent une correspondance à temps. En dessous, la correspondance devient statistiquement rare – les patients aux types rares meurent en attendant.`,
        ask: 'Tu t\'inscris ?',
        cooperateLabel: 'Je m\'inscris',
        defectLabel: 'Je passe',
        interpretCooperateWin: 'Tu es au registre. Assez d\'autres aussi. La plupart des patients sont appariés à temps. Peut-être qu\'on t\'appellera dans sept ans. Peut-être pas. Le coût a été un frottis. La récompense est statistique.',
        interpretCooperateLose: 'Tu es au registre. Peu d\'autres le sont. Les taux d\'appariement sont toujours mauvais. Les gens aux types génétiques rares continuent de mourir en attendant. Ton inscription est vraiment inutile à moins que la couverture s\'améliore. Mais inoffensive à garder.',
        interpretDefectWin: 'Tu ne t\'es pas inscrit. Assez d\'autres l\'ont fait. Les patients sont appariés. Le système marche sans toi. Tu as économisé 90 secondes et possiblement une journée en clinique. Les maths sont en ta faveur.',
        interpretDefectLose: 'Tu ne t\'es pas inscrit. La couverture est restée sous le seuil. Les patients aux types rares continuent de mourir en attendant. Individuellement tu n\'es pas blâmable – le registre n\'est pas obligatoire, le coût est réel, le bénéfice pour un seul donneur est zéro. Le collectif ne survit juste pas à cette logique.'
      },

      fishery: {
        title: 'La pêcherie commune',
        short: 'Village côtier · flotte de pêche',
        cooperate: 'Respecter les limites',
        defect: 'Attraper ce que je peux',
        context: `Ton village pêche ces eaux depuis des générations. Les stocks de poissons sont maintenant épuisés. Les scientifiques disent que si tout le monde pêche moins que la limite légale, les stocks récupèrent en cinq ans. Si trop ignorent la limite, la pêcherie s\'effondre définitivement en deux saisons.`,
        stakes: `Si <strong>plus de 70%</strong> respectent la limite, les stocks récupèrent et tout le monde pêche à nouveau. Si moins suivent la règle, ceux qui se sont retenus perdent du revenu pour rien – l\'effondrement arrive quand même, et ceux qui ont pêché à fond se sont enrichis d\'abord.`,
        ask: 'Tu pêches dans la limite, ou tout ce que tu peux ?',
        cooperateLabel: 'Dans la limite',
        defectLabel: 'Tout ce que je peux',
        interpretCooperateWin: 'Tu es resté dans la limite. La plupart aussi. Les stocks ont récupéré. Tes enfants pêcheront ces eaux. Tu as gagné moins d\'argent pendant cinq ans et tout est revenu. Lentement.',
        interpretCooperateLose: 'Tu es resté dans la limite. Beaucoup non. La pêcherie s\'est effondrée en 14 mois. Tu as gagné moins que les autres pendant l\'effondrement – eux se sont enrichis d\'abord. Maintenant les eaux sont vides. Ton bateau pourrit au quai, et tes enfants partent en ville chercher du travail. Tu as suivi la règle. Tu étais plus pauvre pour ça. Puis tu étais pauvre avec tout le monde.',
        interpretDefectWin: 'Tu as pêché à fond. La plupart sont restés dans la limite. Les stocks ont récupéré malgré ta surpêche. Tu as gagné deux fois plus que tes voisins pendant cinq ans. Tu es maintenant plus riche. Les maths disent que tu as joué parfaitement.',
        interpretDefectLose: 'Tu as pêché à fond. La plupart aussi. L\'effondrement est arrivé en 14 mois. Tu as bien gagné pendant un an, rien le reste de ta vie. Les eaux sont mortes. Ton bateau est à vendre.'
      },

      blacklist: {
        title: 'La liste noire',
        short: 'Industrie · plainte de harcèlement sexuel',
        cooperate: 'Parler',
        defect: 'Se taire',
        context: `Un cadre supérieur dans ton industrie a harcelé plusieurs femmes au fil des ans. Un appel ouvert : toute personne qui en a fait l\'expérience ou en a été témoin peut signer une lettre publique. Le cadre est puissant – les entreprises qui emploient des signataires ont tendance à perdre des contrats.`,
        stakes: `Si <strong>au moins 50%</strong> des femmes de l\'industrie qui savent signent, le coût social de la rétaliation devient trop élevé – les entreprises ne peuvent pas toutes les renvoyer, la position du cadre devient intenable. Si moins signent, les signataires sont silencieusement informellement blacklistées. Celles qui se sont tues gardent leur carrière.`,
        ask: 'Tu signes la lettre ?',
        cooperateLabel: 'Je signe',
        defectLabel: 'Je signe pas',
        interpretCooperateWin: 'Tu as signé. Assez d\'autres aussi. La lettre est devenue inignorable. Le cadre est parti. Tu travailles toujours – entreprise différente, même domaine. Certaines signataires non. Les maths ont marché. Le coût personnel était réel.',
        interpretCooperateLose: 'Tu as signé. Peu d\'autres l\'ont fait. La lettre est morte dans le cycle médiatique. Le cadre est toujours là. Tu cherches du travail. Les entreprises qui ne t\'ont pas officiellement blacklistée ne t\'ont pas non plus rappelée. Pas de preuve, mais tu travailles dans cette industrie depuis assez longtemps pour savoir.',
        interpretDefectWin: 'Tu t\'es tue. Assez d\'autres ont signé. Le cadre est parti. Tu as gardé ton travail, tes contrats, ta carrière. Certaines signataires ont payé un prix pour quelque chose dont tu as aussi bénéficié. Leurs noms sont sur une lettre publique. Le tien non.',
        interpretDefectLose: 'Tu t\'es tue. La plupart aussi. La lettre n\'a jamais atteint le seuil. Le cadre est toujours là. Tu as toujours ta carrière. Lui aussi.'
      },

      climate: {
        title: 'La grève climatique',
        short: 'Pays · engagement de réduction d\'émissions',
        cooperate: 'Couper la consommation',
        defect: 'Continuer',
        context: `Les modèles climatiques montrent que si 50% des populations à hautes émissions divisent par deux leur empreinte carbone personnelle dans cinq ans, le réchauffement reste vivable. Couper signifie de vrais changements : moins de vols, moins de viande, voitures plus petites, maisons plus petites. Faire défection signifie le confort que tu as aujourd\'hui.`,
        stakes: `Si <strong>au moins 50%</strong> divisent par deux leurs émissions, la planète reste vivable pour le siècle prochain – légèrement diminuée, surtout habitable. Si moins coupent, les coupes coûtent aux coopérateurs (moins de consommation, moins de voyages, moins de richesse) sans empêcher la catastrophe. Les défecteurs vivent normalement jusqu\'à ce que tout échoue d\'un coup.`,
        ask: 'Tu coupes ta consommation maintenant, ou tu attends ?',
        cooperateLabel: 'Je coupe',
        defectLabel: 'Je continue',
        interpretCooperateWin: 'Tu as coupé. Assez d\'autres aussi. L\'objectif 1.5°C a glissé, mais pas assez pour que ça compte. Tes enfants vivront dans un monde un peu plus pauvre, un peu plus fonctionnel. Tu as renoncé aux vacances et aux steaks pour ça. La plupart d\'entre eux ne le sauront jamais.',
        interpretCooperateLose: 'Tu as coupé. La plupart non. La planète a chauffé au-delà du seuil. Tes sacrifices n\'ont rien changé. Tu as mangé moins de viande et volé moins pour rien de mesurable. L\'atmosphère ne se soucie pas des intentions.',
        interpretDefectWin: 'Tu as gardé ta vie normale. D\'autres ont coupé assez pour que la planète tienne. Tu as eu des vacances, du confort, le menu complet – et un avenir vivable. Le passager clandestin a marché parfaitement. Les coopérateurs peuvent ou non se sentir trompés. Ils sont trop polis pour le dire.',
        interpretDefectLose: 'Tu as continué à consommer. La plupart aussi. Le seuil est passé. La décennie de catastrophes commence maintenant. Tu as profité de deux décennies de vie normale, et maintenant tout le monde affronte ensemble ce qui vient. Il y avait des avertissements.'
      },

      uprising: {
        title: 'L\'insurrection',
        short: 'Ville occupée · appel à la résistance',
        cooperate: 'Se battre',
        defect: 'Rester chez soi',
        context: `Ta ville est occupée depuis quatre ans. La résistance a appelé à un soulèvement armé dans deux jours. Les forces soviétiques sont à 30 km à l\'est – assez près pour soutenir, mais elles attendent. Si l\'insurrection tient la ville pendant une semaine, l\'histoire est réécrite. Si elle ne tient pas, la ville est détruite et des dizaines de milliers meurent.`,
        stakes: `Si <strong>au moins 50%</strong> des civils en âge de combattre prennent les armes, la ville tient assez longtemps pour que les Soviétiques doivent intervenir ou perdre la face – la pression politique les force à avancer. Si moins se battent, la résistance est écrasée, la ville rasée en représailles. Ceux qui sont restés chez eux survivent – plus silencieux, plus petits, occupés.`,
        ask: 'Tu te bats, ou tu restes chez toi avec ta famille ?',
        cooperateLabel: 'Je me bats',
        defectLabel: 'Je reste',
        interpretCooperateWin: 'Tu t\'es battu. Assez d\'autres aussi. Les Soviétiques ont avancé. L\'occupation s\'est terminée. La ville est à moitié détruite mais libre. Toi et tes amis serez dans les manuels. Certains de tes amis ne verront pas ces manuels. Tu es vivant. Tu ne peux pas oublier ce que tu as vu.',
        interpretCooperateLose: 'Tu t\'es battu. Pas assez l\'ont fait. Après 63 jours, la ville est tombée. Tu es mort, ou tu es dans un camp, ou tu te caches dans les ruines pendant que les ingénieurs dynamitent ce qui reste. Les Soviétiques regardaient depuis l\'autre côté du fleuve. Les historiens appelleront quand même ça une victoire de sens. Tu ne les liras pas.',
        interpretDefectWin: 'Tu es resté chez toi. Les combats étaient sauvages mais assez sont allés. Les Soviétiques ont avancé, l\'occupation a pris fin. La ville se reconstruit. Les noms des morts sont sur un mur devant lequel tu passes parfois. Le tien n\'y est pas.',
        interpretDefectLose: 'Tu es resté chez toi. La plupart aussi. L\'insurrection a échoué en quelques semaines. Les représailles ont coûté 200 000 civils. Tu es vivant seulement parce que tu ne valais pas la peine d\'être singularisé. Ta ville est en ruines. Les hommes qui ont combattu sont des cadavres ou des réfugiés. Tu vieilliras dans les ruines.'
      }
    },

    questionsBlue: [
      'Pour qui es-tu prêt à mourir personnellement ? Et qu\'est-ce que ça dit de ton choix bleu – qui est exactement ça ?',
      'Si tu cliques bleu et que tu perds, ta famille n\'a plus de toi. Sont-ils d\'accord avec cette transaction ?',
      'Le bleu est plus facile quand on n\'a personne à perdre. Combien de tes « convictions morales » disparaîtraient si tu avais un enfant ?',
      'Si à la place de la mort tu pouvais subir 10 ans de souffrance – choisirais-tu encore bleu ? Ou ton bleu n\'existe que dans le scénario « vite et sans douleur » ?',
      'Le bleu ne sauve pas ceux qui ont choisi rouge. Cela ne fait-il pas de toi quelqu\'un qui aide juste ceux qui pensent comme toi ?',
      'Si bleu est le choix moral, pourquoi tu ne le choisis pas dans la vraie vie – par exemple en versant 50% de tes revenus à des œuvres caritatives ?',
      'L\'utilitarisme dit : ton sacrifice n\'aide personne s\'il y a moins de 50% de bleus. Comprends-tu que ton clic bleu peut être moralement vide ?',
      'Combien de tes amis pourraient gagner pour que tu cliques rouge ? À quel moment tu trahirais ton bleu ?'
    ],
    questionsRed: [
      'Si tout le monde dans ta famille choisit bleu et meurt, et toi tu vis seul – c\'est une victoire ?',
      'Tu cliques rouge « rationnellement ». Mais qu\'est-ce que tu rationalises en réalité – la lâcheté ou la prudence ?',
      'Sur ton lit de mort tu te rappelleras de ce clic. « Je me suis sauvé moi-même » est-ce que ce sera une consolation, ou un fardeau ?',
      'Rouge est le choix de l\'égoïsme rationnel. Es-tu prêt à t\'appeler ainsi en te regardant dans le miroir ?',
      'Si tout le monde choisit rouge, tout le monde survit. Mais quelqu\'un doit faire confiance le premier. Es-tu cette personne, ou celui qui attend que l\'autre prenne le risque ?',
      'Les insurgés de Varsovie ont choisi bleu. Les Justes parmi les Nations ont choisi bleu. Es-tu fier d\'avoir choisi autrement qu\'eux ?',
      'Rouge est la garantie de survie. Bleu est un acte de foi en l\'humanité. Y a-t-il dans ta vie des moments où tu as choisi la foi en les autres plutôt que la garantie ?',
      'Conséquence possible du rouge : tu vis en sachant que l\'humanité a échoué au test. Si ça arrive – c\'est une victoire, ou une confirmation des pires soupçons sur toi-même et les autres ?'
    ]
  }
};

// Typography: in Polish one-letter words (a, i, o, u, w, z) never stay alone at the end of a line,
// in French ? ! : ; and the quotation marks keep their word.
const glue = {
  pl: (x) => { const once = (y) => y.replace(/(^|[\s(„])([aiouwz]) (?=\S|$)/gi, '$1$2\u00a0'); return once(once(x)); },
  fr: (x) => x.replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0'),
};
const noBreak = (x, lang) => typeof x === 'string' ? x.replace(/<[^>]*>|[^<]+/g, (m) => (m[0] === '<' ? m : glue[lang](m)))
  : typeof x === 'function' ? (...a) => noBreak(x(...a), lang)
  : Array.isArray(x) ? x.map((y) => noBreak(y, lang))
  : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, noBreak(v, lang)])) : x;
for (const lang of ['pl', 'fr']) T[lang] = noBreak(T[lang], lang);
const softSpaces = (x) => x.replace(/\u00a0/g, ' '); // for texts that leave the page

let currentLang = 'en';
const LOCALES = { en: 'en-US', pl: 'pl-PL', fr: 'fr-FR' };
function t() { return T[currentLang]; }

const stats = { total: 0, red: 0, blue: 0 };
const unlockedBlue = [];
const unlockedRed = [];

// ───────────────────────────────────────────────
// GLOBAL VOTE TRACKING (real worldwide stats)
// ───────────────────────────────────────────────
// Replace API_BASE with your deployed Cloudflare Worker URL.
// Leave empty string '' to disable global stats (game still works).
const API_BASE = 'https://two-buttons-stats.hkacper111.workers.dev';

const VOTER_ID_KEY = 'gamestheory_voter_id';
const FIRST_CHOICE_KEY = 'gamestheory_first_choice';
const SCENARIO_VOTES_KEY = 'gamestheory_scenario_votes';

let voterId = null;
let firstChoice = null;
let globalStats = { red: 0, blue: 0, total: 0, countries: {} };
let apiAvailable = true;
let mapVisible = false;
let voteInFlight = false; // true while the first vote is on its way to the server

// Language-independent scenario metadata: id, threshold (% needed for cooperators to be safe), order
// Text content lives in T[lang].scenarios[id]
const SCENARIOS = [
  { id: 'strike',       threshold: 60 },
  { id: 'evacuation',   threshold: 65 },
  { id: 'shelter',      threshold: 30, inverted: true }, // inverted: 30% must LEAVE so the rest can survive
  { id: 'boycott',      threshold: 35 },
  { id: 'whistleblower',threshold: 58 },
  { id: 'donor',        threshold: 50 },
  { id: 'fishery',      threshold: 70 },
  { id: 'blacklist',    threshold: 50 },
  { id: 'climate',      threshold: 50 },
  { id: 'uprising',     threshold: 50 },
];

// User's scenario votes (loaded from localStorage), shape: { strike: 'cooperate', shelter: 'defect', ... }
let scenarioVotes = {};
// Cached aggregated stats per scenario (loaded from API), shape: { strike: {cooperate, defect, total}, ... }
let scenarioStats = {};
// Currently viewed scenario detail (for re-render on language switch)
let currentScenarioId = null;

function loadScenarioVotes() {
  try {
    const raw = localStorage.getItem(SCENARIO_VOTES_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    // Defensive: keep only valid string values
    const clean = {};
    for (const [k, v] of Object.entries(parsed || {})) {
      if (typeof v === 'string' && (v === 'cooperate' || v === 'defect')) {
        clean[k] = v;
      }
    }
    scenarioVotes = clean;
  } catch (e) {
    scenarioVotes = {};
  }
}

function saveScenarioVote(scenarioId, choice) {
  scenarioVotes[scenarioId] = choice;
  try {
    localStorage.setItem(SCENARIO_VOTES_KEY, JSON.stringify(scenarioVotes));
  } catch (e) { /* localStorage full or unavailable */ }
}

// RFC 4122 v4 UUID validation regex (matches the strict format the Worker requires)
const UUID_V4_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function generateUuidV4() {
  // Prefer crypto.randomUUID (available in all modern browsers)
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback: build a v4 UUID using crypto.getRandomValues
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
    bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10
    const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
  }
  // Last-resort fallback (very unlikely path on modern browsers): non-crypto random
  // This produces a UUID that LOOKS like v4 but isn't cryptographically random.
  // The Worker will accept it as long as it matches the format.
  const r = () => Math.floor(Math.random() * 16).toString(16);
  const make = (n) => Array.from({ length: n }, r).join('');
  return `${make(8)}-${make(4)}-4${make(3)}-${['8','9','a','b'][Math.floor(Math.random()*4)]}${make(3)}-${make(12)}`;
}

function getOrCreateVoterId() {
  try {
    let id = localStorage.getItem(VOTER_ID_KEY);
    // Validate stored UUID – if it's malformed (legacy format from earlier versions),
    // regenerate to ensure compatibility with the strict Worker validation.
    if (!id || !UUID_V4_REGEX.test(id)) {
      id = generateUuidV4();
      localStorage.setItem(VOTER_ID_KEY, id);
    }
    return id;
  } catch (e) {
    // localStorage unavailable (private mode in some browsers, etc.)
    // Generate ephemeral UUID – vote won't persist across sessions but at least works once.
    return generateUuidV4();
  }
}

// Sanitize and coerce stats response – defensive against unexpected API shape.
// Numbers are clamped to safe integer range; countries object filtered to valid codes only.
function sanitizeStats(data) {
  const safeNum = (v) => {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0 || n > Number.MAX_SAFE_INTEGER) return 0;
    return Math.floor(n);
  };
  const countries = {};
  if (data && data.countries && typeof data.countries === 'object') {
    for (const [code, vals] of Object.entries(data.countries)) {
      // Only accept 2-letter ISO country codes
      if (!/^[A-Z]{2}$/i.test(code)) continue;
      if (!vals || typeof vals !== 'object') continue;
      countries[code.toUpperCase()] = {
        red: safeNum(vals.red),
        blue: safeNum(vals.blue),
        total: safeNum(vals.total),
      };
    }
  }
  return {
    red: safeNum(data && data.red),
    blue: safeNum(data && data.blue),
    total: safeNum(data && data.total),
    countries,
  };
}

async function fetchGlobalStats() {
  if (!API_BASE) { apiAvailable = false; renderLiveBanner(); return; }
  try {
    const res = await fetch(API_BASE + '/api/stats?t=' + Date.now(), {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error('Bad response');
    const data = await res.json();
    globalStats = sanitizeStats(data);
    apiAvailable = true;
  } catch (e) {
    apiAvailable = false;
  }
  renderLiveBanner();
}

async function recordFirstVote(choice) {
  if (!API_BASE || firstChoice || voteInFlight) return;
  voteInFlight = true;
  try {
    const res = await fetch(API_BASE + '/api/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voter_id: voterId, choice: choice })
    });
    if (!res.ok) throw new Error('Bad response: ' + res.status);
    const data = await res.json();
    // ONLY persist firstChoice after server confirms
    const confirmedChoice = (data.choice === 'red' || data.choice === 'blue') ? data.choice : choice;
    firstChoice = confirmedChoice;
    try { localStorage.setItem(FIRST_CHOICE_KEY, firstChoice); } catch(e) {}
    if (data.stats) {
      globalStats = sanitizeStats(data.stats);
    }
    apiAvailable = true;
    flashLiveStat(firstChoice);
    renderLiveBanner();
    showLiveStatus(data.already_voted ? t().liveAlreadyVoted : t().liveYourVote, 'success');
    if (lastRound && lastRound.first && data.already_voted) lastRound.first = false; // counted earlier, on this device
  } catch (e) {
    // POST failed – do NOT persist firstChoice locally so user can retry next time
    console.warn('Vote recording failed:', e.message);
    apiAvailable = false;
    showLiveStatus(t().liveOffline, 'warning');
    // Take back the vote that was added on the screen before the server answered
    globalStats[choice] = Math.max(0, globalStats[choice] - 1);
    globalStats.total = Math.max(0, globalStats.total - 1);
    if (lastRound) lastRound.failed = true;
    const note = document.getElementById('first-vote-note');
    if (note) note.textContent = t().liveOffline;
  } finally {
    voteInFlight = false;
  }
}

function flashLiveStat(choice) {
  const el = document.getElementById('live-stat-' + choice);
  if (!el) return;
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1500);
}

function showLiveStatus(text, kind) {
  const el = document.getElementById('live-status');
  if (!el) return;
  el.textContent = text;
  el.className = 'live-status visible' + (kind ? ' ' + kind : '');
  setTimeout(() => { el.classList.remove('visible'); }, 4000);
}

function fmtNum(n) {
  return (n || 0).toLocaleString(LOCALES[currentLang]);
}

function pct(part, total) {
  if (!total) return '–';
  return Math.round((part / total) * 100) + '%';
}

// ───────────────────────────────────────────────
// DRAWINGS shared by the screens
// ───────────────────────────────────────────────

const ic = (name) => `<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
const byId = (id) => document.getElementById(id);
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const setText = (id, text) => { const el = byId(id); if (el) el.textContent = text; };
// Button texts carry their own arrows ("Next →", "← Back"); the page draws icons instead.
const plain = (text) => text.replace(/\s*[↗→←]\s*/g, ' ').trim();

// An arcade button seen from above. The coloured part slides down into the housing when pressed.
const ARCADE_ART = `<svg class="arcade__art" viewBox="0 0 240 172" aria-hidden="true" focusable="false">
  <ellipse class="ab-glow" cx="120" cy="116" rx="130" ry="68"/>
  <ellipse class="ab-bezel" cx="120" cy="120" rx="99" ry="46"/>
  <ellipse class="ab-well" cx="120" cy="117" rx="86" ry="38.5"/>
  <ellipse class="ab-led" cx="120" cy="117" rx="82" ry="36"/>
  <g clip-path="url(#ab-clip)"><g class="ab-plunger">
    <path class="ab-side" d="M46 62A74 32 0 0 1 194 62V120A74 32 0 0 1 46 120Z"/>
    <ellipse class="ab-cap" cx="120" cy="62" rx="74" ry="32"/>
    <ellipse class="ab-dish" cx="120" cy="63.5" rx="59" ry="24"/>
    <ellipse class="ab-rim" cx="120" cy="62" rx="73.3" ry="31.3"/>
    <ellipse class="ab-shine" cx="97" cy="50.5" rx="29" ry="7.4" transform="rotate(-7 97 50.5)"/>
  </g></g>
</svg>`;
// Red is always on the left, blue on the right.
const arcadePair = (ids) => ['red', 'blue'].map((side) =>
  `<button class="arcade arcade--${side}" type="button"${ids ? ` id="btn-${side}"` : ''} data-act="pressChoice" data-arg="${side}">${ARCADE_ART}<span class="arcade__label">${t()[side]}</span></button>`).join('');

const PERSON = (x, y, cls, style = '') => `<use href="#i-person" class="p ${cls}" x="${x}" y="${y}" width="14" height="24"${style ? ` style="${style}"` : ''}/>`;

/**
 * One hundred people in 20 columns of 5: every column is 5%, so the 50% line falls exactly in the middle.
 * Blue saves everyone when it crosses that line.
 *   gone  – the blue side lost, its people are drawn as empty outlines
 *   you   – 'red' | 'blue': marks one person as the player
 *   count – play the "counting the votes" animation
 */
function crowdSvg(bluePct, { gone = false, you = '', count = false } = {}) {
  let blue = Math.max(0, Math.min(100, Math.round(bluePct)));
  if (you === 'blue' && blue === 0) blue = 1;
  const top = you ? 21 : 2;
  const left = (col) => col * 20 + 3 + (col > 9 ? 12 : 0);
  const youCol = you === 'blue' ? 19 - Math.floor((blue - 1) / 5) : you === 'red' ? 19 - Math.ceil(blue / 5) : -1; // top row
  let people = '';
  for (let col = 0; col < 20; col++) {
    const blueHere = Math.max(0, Math.min(5, blue - 5 * (19 - col)));
    for (let row = 0; row < 5; row++) {
      const isBlue = row < blueHere;
      const delay = (isBlue ? 19 - col : col) * 30 + row * 12;
      people += PERSON(left(col), top + row * 27, (isBlue ? 'b' : 'r') + (isBlue && gone ? ' gone' : ''),
        count ? `--d:${delay}ms;--f:${isBlue && gone ? 620 + ((col * 7 + row * 13) % 9) * 55 : 0}ms` : '');
    }
  }
  const bottom = top + 5 * 27;
  const mark = youCol >= 0 && youCol < 20
    ? `<g class="crowd__mark"><text class="crowd__you" x="${left(youCol) + 7}" y="10">${t().scenariosYourScoreLabel}</text><path class="crowd__caret" d="M${left(youCol) + 3} 13.5h8l-4 4.5Z"/></g>` : '';
  const label = `${t().red} ${100 - blue}%, ${t().blue} ${blue}%`;
  return `<svg class="crowd${count ? ' crowd--count' : ''}" viewBox="0 0 412 ${bottom + 13}" role="img" aria-label="${label}" focusable="false">${people}`
    + `<path class="crowd__line" d="M206 ${top - 1}V${bottom - 2}"/><text class="crowd__half" x="206" y="${bottom + 11}">50%</text>${mark}</svg>`;
}

// The three rules as ten little people each.
function drawMinis() {
  document.querySelectorAll('.mini[data-mini]').forEach((svg) => {
    const blue = Number(svg.dataset.mini);
    svg.innerHTML = Array.from({ length: 10 }, (_, i) =>
      PERSON(i * 16 + 1, 0, i >= 10 - blue ? 'b' + ('gone' in svg.dataset ? ' gone' : '') : 'r')).join('');
  });
}

const splitHtml = (red, blue, mid = '') => `<span class="split__r">${t().red} <b>${red}</b></span>${mid ? `<span class="split__mid">${mid}</span>` : ''}<span class="split__b"><b>${blue}</b> ${t().blue}</span>`;

// Progress of the ten scenarios as a row of small pictures, coloured by the answers given so far.
const scenarioIcons = () => `<div class="icons10">${SCENARIOS.map((s) => {
  const sd = t().scenarios[s.id];
  return `<span class="${scenarioVotes[s.id] || ''}" title="${escapeHtml(sd ? sd.title : s.id)}">${ic(s.id)}</span>`;
}).join('')}</div>`;
const scenePic = (id) => `<svg class="sc" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><use href="#s-${id}"></use></svg>`;
const answeredCount = () => SCENARIOS.filter((s) => scenarioVotes[s.id]).length;
const steps5 = () => `<div class="steps5" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<i${stats.total >= n ? ' class="on"' : ''}></i>`).join('')}</div>`;

// ───────────────────────────────────────────────
// MOVING BETWEEN SCREENS (tabs, focus, the browser's Back button)
// ───────────────────────────────────────────────

const SCREENS = ['screen-intro', 'screen-result', 'screen-reality', 'screen-questions', 'screen-personality', 'screen-essays', 'screen-essay-detail', 'screen-scenarios', 'screen-scenario-detail', 'screen-signature'];
let quietRender = false; // true while a visible screen is only redrawn (another language, a new vote)
let travelling = false;  // true while the browser's Back or Forward opens a screen

function hideAll() {
  SCREENS.forEach((id) => byId(id).classList.add('hidden'));
  // The "Your choices in this session" panel belongs only to the result screen.
  byId('stats').classList.add('hidden');
}

/** Shows one screen, lights up its tab and remembers it, so that Back returns here instead of leaving the site. */
function openScreen(id, tab, state) {
  const already = !byId(id).classList.contains('hidden');
  hideAll();
  byId(id).classList.remove('hidden');
  document.querySelectorAll('#tabs .tab').forEach((el) => {
    const on = el.dataset.tab === tab;
    el.classList.toggle('is-active', on);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
  if (quietRender) return;
  const now = JSON.stringify(state);
  if (!travelling && JSON.stringify(history.state) !== now) {
    try { history.pushState(state, ''); } catch (e) { /* e.g. inside a sandboxed frame */ }
  }
  window.scrollTo(0, 0);
  if (!already || document.activeElement === document.body) byId(id).focus({ preventScroll: true });
}

function openState(state) {
  const s = (state && state.s) || 'game';
  travelling = true;
  if (s === 'result' && lastRound) renderResult(false);
  else if (s === 'scenarios') showScenarios();
  else if (s === 'scenario') showScenario(state.id);
  else if (s === 'summary') showCooperationSignature();
  else if (s === 'profile') showPersonality();
  else if (s === 'research') showReality();
  else if (s === 'questions') showQuestions();
  else if (s === 'essays') showEssays();
  else if (s === 'essay') showEssay(state.id);
  else playAgain();
  travelling = false;
}
window.addEventListener('popstate', (e) => openState(e.state));

// ───────────────────────────────────────────────
// THEME
// ───────────────────────────────────────────────

const THEME_KEY = 'gamestheory_theme';
function applyTheme(name) {
  document.documentElement.dataset.theme = name;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = name === 'light' ? '#f3f6fb' : '#0a0e16';
  byId('theme-use').setAttribute('href', name === 'light' ? '#i-moon' : '#i-sun');
  const label = name === 'light' ? t().themeToDark : t().themeToLight;
  byId('theme-toggle').title = label;
  byId('theme-toggle').setAttribute('aria-label', label);
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage may be blocked */ }
  applyTheme(next);
}

// ───────────────────────────────────────────────
// START SCREEN: live results
// ───────────────────────────────────────────────

const num1 = (n) => n.toLocaleString(LOCALES[currentLang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function renderLiveBanner() {
  const txt = t();
  setText('live-label', txt.liveLabel);
  byId('live-explain').innerHTML = txt.liveExplain;
  setText('live-total-label', txt.liveTotalLabel);
  setText('live-red-label', txt.liveRedLabel);
  setText('live-blue-label', txt.liveBlueLabel);
  setText('cache-disclaimer', txt.cacheDisclaimer);
  setText('map-header', txt.mapHeader);
  setText('btn-toggle-map', plain(mapVisible ? txt.mapToggleHide : txt.mapToggleShow));
  byId('btn-toggle-map').setAttribute('aria-expanded', String(mapVisible));

  const none = !globalStats.total;
  setText('live-total-value', none ? '–' : fmtNum(globalStats.total));
  setText('live-red-value', none ? '–' : fmtNum(globalStats.red));
  setText('live-blue-value', none ? '–' : fmtNum(globalStats.blue));
  setText('live-red-pct', none ? '' : pct(globalStats.red, globalStats.total));
  setText('live-blue-pct', none ? '' : pct(globalStats.blue, globalStats.total));
  renderLiveCrowd(none ? null : (globalStats.blue / globalStats.total) * 100);
  if (none && !apiAvailable) showLiveStatus(txt.liveOffline, 'warning');
  if (mapVisible) renderMap();
}

function renderLiveCrowd(bluePct) {
  const txt = t();
  const status = byId('progress-status');
  status.classList.remove('passed');
  if (bluePct === null) {
    byId('live-crowd').innerHTML = `<svg class="crowd" viewBox="0 0 412 150" aria-hidden="true" focusable="false">${Array.from({ length: 100 }, (_, i) =>
      PERSON(Math.floor(i / 5) * 20 + 3 + (i > 49 ? 12 : 0), 2 + (i % 5) * 27, '')).join('')}</svg>`;
    byId('live-split').innerHTML = '';
    status.textContent = apiAvailable ? txt.liveLoading : '';
    return;
  }
  byId('live-crowd').innerHTML = crowdSvg(bluePct);
  byId('live-split').innerHTML = splitHtml(num1(100 - bluePct) + '%', num1(bluePct) + '%');
  if (bluePct > 50) {
    status.classList.add('passed');
    status.innerHTML = `${txt.progressStatusPassed}<span>${txt.progressStatusPassedSub(num1(bluePct - 50))}</span>`;
  } else if (bluePct >= 49) {
    status.innerHTML = txt.progressStatusAt;
  } else {
    status.innerHTML = txt.progressStatusBelow(num1(50 - bluePct));
  }
}

// ───────────────────────────────────────────────
// WORLD MAP: one circle per country, its size = votes, its colour = share of blue
// ───────────────────────────────────────────────

// Land as rows of dots: every row lists "first column, how many dots" pairs. Drawn for this site from
// hand-written coastlines in the Gall stereographic projection, 180° cut in the Bering Strait.
const MAP = { w: 1000, h: 514.6, step: 6.2, lon0: -169.5, lon1: 190.5, lat0: 78 };
const MAP_LAND = ''
  + '27,6,35,7,45,23,122,1|25,10,48,19,103,3,120,6|26,5,34,6,49,18,101,3,116,11|20,1,50,17,100,3,113,14|20,2,25,4,36,5,51,16,99,2,112,19|'
  + '20,1,23,7,33,1,36,7,51,15,99,3,106,3,111,22,136,7|4,6,23,7,33,2,38,7,52,14,86,4,106,2,110,36|3,20,28,1,33,6,42,4,52,13,84,7,102,3,106,2,110,46|'
  + '1,29,31,8,43,4,52,11,83,10,96,62|1,37,43,5,52,9,82,12,96,64|1,36,43,5,52,7,65,4,81,5,87,4,95,65|3,33,42,5,53,5,66,2,80,5,87,72|'
  + '2,33,45,2,53,4,79,5,86,71|2,32,41,3,54,3,78,6,86,60,148,6|3,6,12,22,41,4,78,6,89,55,148,2|5,2,15,19,41,7,74,1,79,1,81,3,87,53,147,2|'
  + '5,1,16,18,41,7,73,2,80,3,85,54,146,3|17,21,41,8,74,1,85,53,146,2|18,21,40,10,71,2,74,2,80,1,83,55,146,2|18,21,41,10,71,2,74,3,78,61,146,1|'
  + '19,30,74,66|20,26,50,2,75,64|20,16,37,10,50,2,74,65|20,17,38,11,75,23,100,38|20,17,38,1,40,8,75,6,82,7,91,1,93,4,99,38,139,1|'
  + '20,24,75,4,80,2,83,5,94,3,99,37,139,2|20,25,72,5,81,2,84,4,94,4,100,34,139,1|20,23,72,4,83,1,85,1,88,10,100,34|'
  + '21,21,72,4,85,2,88,10,100,29,132,1,138,1|21,21,72,3,77,3,82,1,89,10,100,31,133,1,137,2|22,20,73,8,86,2,92,38,133,1,135,4|23,18,73,8,92,38,134,3|'
  + '24,16,72,11,85,2,91,40,134,1|24,12,38,2,72,59|24,1,26,7,39,1,71,20,92,6,99,31|25,1,27,5,39,1,70,21,92,6,101,29|27,5,69,23,93,6,100,1,105,24,130,1|'
  + '28,4,69,23,93,9,107,21|29,3,40,2,68,34,107,8,117,7,125,1|29,4,35,2,43,2,69,24,94,8,109,5,118,5,125,1|30,6,68,25,95,6,109,4,118,6,130,1|'
  + '32,1,34,2,68,26,95,5,109,3,120,5|35,4,68,26,95,3,109,3,120,5,130,1|37,1,68,27,110,2,120,1,122,3|37,2,42,5,69,30,110,2,120,1,122,2,131,1|'
  + '38,11,70,28,120,1,131,1|41,9,71,27,131,2|41,11,72,3,79,19,121,1,127,2|41,12,80,17,119,1,121,1,126,3|41,13,80,16,120,2,125,4,130,2|'
  + '40,14,80,10,91,4,121,2,125,5|40,16,80,14,121,2,125,3,129,2,135,1|40,19,81,13,122,1,129,2,136,5|40,20,81,13,138,4|40,20,82,12,125,2,138,5|'
  + '41,19,82,12,129,3,142,1|41,18,82,12,135,1|42,17,82,12,134,3,139,2|43,15,82,12,97,1,132,5,139,2|44,14,81,12,96,2,131,7,139,2|44,14,82,10,96,2,130,12|'
  + '44,14,82,10,96,2,128,14|44,13,82,10,95,2,127,16|44,11,83,9,96,1,127,17|44,10,83,8,127,18|44,10,83,8,127,18|44,10,84,6,127,18|44,9,84,5,128,16|'
  + '44,8,84,5,128,4,136,8|44,6,128,2,138,6|43,7,138,5|43,6,139,4,154,2|43,5,154,1|43,4,141,1,153,2|43,4,141,1,152,1|43,4,151,2|42,4,151,1|42,4|42,4|'
  + '42,3|43,2|44,2|45,1';
// Country code, longitude, latitude of its middle.
const COUNTRIES = Object.fromEntries((''
  + 'US -98,39.5;CA -106,56;MX -102,23.5;GT -90.3,15.6;BZ -88.6,17.2;SV -88.9,13.7;HN -86.6,14.8;NI -85,12.9;CR -84,9.9;PA -80.1,8.5;CU -79,21.7;'
  + 'JM -77.3,18.1;HT -72.6,19;DO -70.4,18.8;PR -66.4,18.2;BS -77.4,24.6;TT -61.3,10.4;BB -59.5,13.2;GP -61.5,16.2;MQ -61,14.6;CW -69,12.2;CO -73,4;'
  + 'VE -66.2,7;GY -59,5;SR -56,4;GF -53,4;EC -78.4,-1.4;PE -75,-9.5;BO -64.7,-16.7;BR -52,-10;PY -58.4,-23.3;UY -55.9,-32.8;AR -65,-35;CL -71,-33;'
  + 'GL -42,70;IS -18.6,65;IE -8,53.2;GB -1.8,53;PT -8,39.6;ES -3.6,40.3;FR 2.4,46.6;BE 4.6,50.6;NL 5.4,52.2;LU 6.1,49.7;DE 10.3,51;CH 8.2,46.8;'
  + 'AT 14.2,47.6;IT 12.6,42.8;MT 14.4,35.9;MC 7.4,43.7;AD 1.6,42.5;LI 9.5,47.1;SM 12.5,43.9;GI -5.3,36.1;JE -2.1,49.2;GG -2.6,49.5;IM -4.5,54.2;'
  + 'FO -7,62;DK 9.5,56;NO 9,61;SE 15.5,60.5;FI 26,63;EE 25.5,58.7;LV 25,56.9;LT 23.9,55.3;PL 19.4,52;CZ 15.4,49.8;SK 19.5,48.7;HU 19.4,47.1;'
  + 'SI 14.9,46.1;HR 16.4,45.5;BA 17.8,44.2;RS 20.9,44;ME 19.3,42.8;MK 21.7,41.6;AL 20.1,41.1;XK 20.9,42.6;GR 22.4,39.3;BG 25.3,42.7;RO 24.9,45.8;'
  + 'MD 28.5,47.2;UA 31.4,49;BY 28,53.5;RU 90,62;TR 35.2,39;CY 33.2,35;GE 43.4,42.2;AM 45,40.2;AZ 47.6,40.3;KZ 67,48;UZ 63.6,41.6;TM 59.4,39.1;'
  + 'KG 74.5,41.5;TJ 71,38.6;MN 103.8,46.8;CN 104,35.5;HK 114.2,22.4;MO 113.5,22.1;TW 121,23.7;JP 138,36.5;KR 127.9,36.4;KP 127,40.2;IN 79,22;PK 69.5,30;'
  + 'BD 90.3,23.8;NP 84,28.2;BT 90.4,27.4;LK 80.7,7.7;MV 73.5,4;AF 66,33.8;IR 54.3,32.5;IQ 43.7,33;SY 38.5,35;LB 35.9,33.9;IL 35,31.4;PS 35.2,32;'
  + 'JO 36.8,31.2;SA 44.5,24;KW 47.6,29.3;BH 50.5,26;QA 51.2,25.3;AE 54.3,23.9;OM 56.1,20.6;YE 47.6,15.9;MM 96.5,21;TH 101,15.3;LA 103.7,18.5;'
  + 'VN 107.8,15.8;KH 105,12.7;MY 102,4;SG 103.8,1.35;ID 112,-5;BN 114.7,4.5;PH 122.5,12.2;TL 125.9,-8.8;PG 145,-6.5;AU 134,-25;NZ 172,-42;'
  + 'NC 165.5,-21.3;FJ 178,-17.8;VU 167,-16;SB 160,-9.6;WS 188,-13.6;PF -149.5,-17.6;GU 144.8,13.4;MA -6.3,31.9;DZ 2.6,28.2;TN 9.5,34;LY 17.2,27;'
  + 'EG 29.9,26.6;SD 30.2,15.5;SS 30.2,7.3;ER 39,15.3;ET 39.6,8.6;DJ 42.6,11.7;SO 45.9,5.2;KE 37.9,0.5;UG 32.4,1.3;RW 29.9,-2;BI 29.9,-3.4;TZ 34.8,-6.3;'
  + 'MR -10.3,20.3;ML -3.5,17.4;NE 9.4,17.4;TD 18.7,15.4;SN -14.5,14.4;GM -15.4,13.4;GW -14.9,12;GN -10.9,10.4;SL -11.8,8.5;LR -9.3,6.5;CI -5.6,7.6;'
  + 'GH -1.2,7.9;TG 1,8.5;BJ 2.3,9.6;BF -1.8,12.3;NG 8.1,9.6;CM 12.7,5.7;CF 20.5,6.6;GQ 10.3,1.7;GA 11.8,-0.6;CG 15.2,-0.8;CD 23.6,-2.9;AO 17.5,-12.3;'
  + 'ZM 27.8,-13.5;MW 34.3,-13.2;MZ 35.5,-17.3;ZW 29.8,-19;BW 23.8,-22.2;NA 17.2,-22.1;ZA 24,-29;LS 28.2,-29.6;SZ 31.5,-26.6;MG 46.7,-19.4;MU 57.6,-20.3;'
  + 'RE 55.5,-21.1;CV -24,15.1;SC 55.5,-4.7;KM 43.7,-11.9')
  .split(';').map((x) => { const [code, at] = x.split(' '); return [code, at.split(',').map(Number)]; }));

const GALL = (lat) => Math.tan((lat * Math.PI) / 360) * (1 + Math.SQRT2 / 2);
function mapPoint([lon, lat]) {
  const k = (MAP.w / (((MAP.lon1 - MAP.lon0) * Math.PI) / 180)) * Math.SQRT2;
  return [((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w, (GALL(MAP.lat0) - GALL(lat)) * k];
}

let landPath = '';
function mapLand() {
  if (!landPath) {
    MAP_LAND.split('|').forEach((row, r) => {
      const runs = row ? row.split(',').map(Number) : [];
      for (let i = 0; i < runs.length; i += 2) {
        for (let c = runs[i]; c < runs[i] + runs[i + 1]; c++) {
          landPath += `M${((c + 0.5) * MAP.step).toFixed(1)} ${((r + 0.5) * MAP.step).toFixed(1)}h0`;
        }
      }
    });
  }
  return landPath;
}

// Country names come from the browser in the language of the page; these few are shorter than the official ones.
const SHORT_NAMES = {
  en: { US: 'United States', AE: 'UAE', HK: 'Hong Kong', CZ: 'Czech Republic' },
  pl: { US: 'USA', AE: 'ZEA', ZA: 'RPA', HK: 'Hongkong', KR: 'Korea Płd.' },
  fr: { HK: 'Hong Kong', CZ: 'République tchèque' }
};
const regionNames = {};
function getCountryName(code) {
  const short = SHORT_NAMES[currentLang] && SHORT_NAMES[currentLang][code];
  if (short) return short;
  try {
    regionNames[currentLang] = regionNames[currentLang] || new Intl.DisplayNames([currentLang], { type: 'region' });
    return regionNames[currentLang].of(code) || code;
  } catch (e) { return code; }
}

/** 25% blue or less = full red, 50% = grey, 75% or more = full blue; just past the middle the colour is already readable. */
function colorForBluePct(bluePct) {
  const far = Math.min(1, Math.abs(bluePct - 50) / 25);
  const share = Math.round(100 * (bluePct === 50 ? 0 : 0.34 + 0.66 * far));
  return `color-mix(in srgb, var(--${bluePct < 50 ? 'red' : 'blue'}) ${share}%, var(--mid))`;
}

// Circles that would cover each other are pushed apart a little, always as near to their country as possible.
function placeCircles(list) {
  for (let step = 0; step < 160; step++) {
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      a.x += (a.x0 - a.x) * 0.045; a.y += (a.y0 - a.y) * 0.045;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        const dx = b.x - a.x || 0.01, dy = b.y - a.y || 0.01, min = a.r + b.r + 0.8;
        const d2 = dx * dx + dy * dy;
        if (d2 >= min * min) continue;
        const d = Math.sqrt(d2), push = (min - d) / d, wa = b.r / (a.r + b.r);
        a.x -= dx * push * wa; a.y -= dy * push * wa;
        b.x += dx * push * (1 - wa); b.y += dy * push * (1 - wa);
      }
    }
  }
  return list;
}

let mapCircles = [];

function toggleMap() {
  mapVisible = !mapVisible;
  byId('map-container').classList.toggle('hidden', !mapVisible);
  setText('btn-toggle-map', plain(mapVisible ? t().mapToggleHide : t().mapToggleShow));
  byId('btn-toggle-map').setAttribute('aria-expanded', String(mapVisible));
  if (mapVisible) renderMap();
}

function renderMap() {
  const txt = t();
  const wrapper = byId('map-svg-wrapper');
  setText('map-legend-red', txt.mapLegendRed);
  setText('map-legend-blue', txt.mapLegendBlue);

  const data = Object.entries(globalStats.countries || {}).filter(([code, d]) => COUNTRIES[code] && d.total > 0);
  const most = Math.max(1, ...data.map(([, d]) => d.total));
  const zoom = wrapper.clientWidth && wrapper.clientWidth < 560 ? 1.5 : 1; // bigger circles on a phone
  mapCircles = placeCircles(data
    .sort((a, b) => b[1].total - a[1].total)
    .map(([code, d]) => {
      const [x0, y0] = mapPoint(COUNTRIES[code]);
      return { code, x0, y0, x: x0, y: y0, r: (2.8 + 13.5 * Math.sqrt(d.total / most)) * zoom, bluePct: (d.blue / d.total) * 100 };
    }));
  const circles = mapCircles.map((c) =>
    `<circle class="country-dot" data-code="${c.code}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.r.toFixed(1)}" style="fill:${colorForBluePct(c.bluePct)}"/>`).join('');
  wrapper.innerHTML = `<svg viewBox="0 0 ${MAP.w} ${MAP.h}" class="map-svg" role="img" aria-label="${escapeHtml(txt.mapHeader)}" focusable="false">
      <path class="map-land" d="${mapLand()}"/>${circles || `<text class="map-none" x="500" y="250">${escapeHtml(txt.mapNoData)}</text>`}
    </svg><div class="map-tooltip" id="map-tooltip"></div>`;
  renderMapTopLists();
}

function renderMapTopLists() {
  const txt = t();
  const list = byId('map-top-list');
  const countries = Object.entries(globalStats.countries || {})
    .filter(([, d]) => d.total >= 5)
    .map(([code, d]) => ({ name: getCountryName(code), bluePct: (d.blue / d.total) * 100 }));
  if (countries.length === 0) { list.innerHTML = `<p class="cache-disclaimer">${escapeHtml(txt.mapMinVotes)}</p>`; return; }
  const part = (side, title, items) => `
    <div><h4 class="${side}">${escapeHtml(title)}</h4><ol>${items.map((c) =>
      `<li><span>${escapeHtml(c.name)}</span><b>${Math.round(side === 'blue' ? c.bluePct : 100 - c.bluePct)}%</b></li>`).join('')}</ol></div>`;
  list.innerHTML = part('blue', txt.mapTopBlue, [...countries].sort((a, b) => b.bluePct - a.bluePct).slice(0, 5))
    + part('red', txt.mapTopRed, [...countries].sort((a, b) => a.bluePct - b.bluePct).slice(0, 5));
}

// One listener for the whole map: the nearest country answers, so small circles are easy to hit with a finger too.
function onMapPointer(e) {
  const wrapper = byId('map-svg-wrapper'), svg = wrapper.querySelector('.map-svg'), tip = byId('map-tooltip');
  if (!svg || !tip) return;
  const box = svg.getBoundingClientRect(), scale = MAP.w / box.width;
  const x = (e.clientX - box.left) * scale, y = (e.clientY - box.top) * scale;
  const reach = (e.pointerType === 'mouse' ? 6 : 20) * scale;
  let best = null, bestGap = reach;
  for (const c of mapCircles) {
    const gap = Math.hypot(c.x - x, c.y - y) - c.r;
    if (gap < bestGap) { best = c; bestGap = gap; }
  }
  svg.querySelectorAll('.is-on').forEach((el) => el.classList.remove('is-on'));
  if (!best) { tip.classList.remove('visible'); return; }
  svg.querySelector(`[data-code="${best.code}"]`).classList.add('is-on');
  const d = globalStats.countries[best.code];
  const name = document.createElement('div'), votes = document.createElement('div');
  name.className = 'map-tooltip-name'; name.textContent = getCountryName(best.code);
  votes.className = 'map-tooltip-stats'; votes.textContent = `${t().votes(d.total, fmtNum(d.total))} · ${Math.round(best.bluePct)}% ${t().mapTooltipBlue}`;
  tip.replaceChildren(name, votes);
  const cx = best.x / scale, cy = best.y / scale, r = best.r / scale;
  const maxLeft = box.width - tip.offsetWidth;
  tip.style.left = `${Math.max(0, Math.min(maxLeft, cx - tip.offsetWidth / 2))}px`;
  tip.style.top = `${cy - r - tip.offsetHeight - 8 < -30 ? cy + r + 8 : cy - r - tip.offsetHeight - 8}px`;
  tip.classList.add('visible');
}
function onMapLeave() {
  const tip = byId('map-tooltip');
  if (tip) tip.classList.remove('visible');
  document.querySelectorAll('.country-dot.is-on').forEach((el) => el.classList.remove('is-on'));
}
byId('map-svg-wrapper').addEventListener('pointermove', onMapPointer);
byId('map-svg-wrapper').addEventListener('pointerdown', onMapPointer);
byId('map-svg-wrapper').addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') onMapLeave(); });

// ───────────────────────────────────────────────
// START SCREEN: texts, cards, links
// ───────────────────────────────────────────────

function renderIntro() {
  const txt = t();
  const [name, sign] = txt.brand.split(' · ');
  const [first, ...rest] = name.split(' ');
  byId('brand').innerHTML = `${first} <em>${rest.join(' ')}</em>`;
  setText('brand-tag', txt.tagline);
  byId('brand').closest('button').setAttribute('aria-label', `${name}: ${txt.tagline}`); // on a phone only the mark is visible
  setText('footer-brand', `© 2026 ${sign} · ${name}`);
  setText('hero-eyebrow', txt.eyebrow);
  byId('hero-title').innerHTML = txt.title;
  setText('hero-sub', txt.sub);
  setText('rules-label', txt.rulesLabel);
  ['rule1', 'rule2', 'rule3'].forEach((key, i) => {
    const [when, then] = txt[key].split('→');
    byId('rule-' + (i + 1)).innerHTML = `${escapeHtml(when.trim())} <strong>${escapeHtml(then.trim())}</strong>`;
  });
  if (!byId('btn-red')) byId('main-pair').innerHTML = arcadePair(true);
  document.querySelectorAll('#main-pair .arcade').forEach((el) => {
    el.querySelector('.arcade__label').textContent = el.id === 'btn-red' ? txt.red : txt.blue;
  });
  setText('privacy-note', txt.privacyNote);
  setText('hint', txt.hint);
  setText('more-title', txt.moreTitle);
  setText('skip-link', txt.skipLink);
  setText('footer-text', txt.footerText);
  setText('footer-privacy', txt.footerPrivacy);
  setText('footer-help', txt.helpTitle);
  setText('tab-game', txt.tabGame);
  setText('tab-scenarios', txt.scenariosListTitle);
  setText('tab-profile', txt.tabProfile);
  setText('tab-research', txt.tabResearch);
  setText('tab-essays', plain(txt.essaysButton));
  byId('tabs').setAttribute('aria-label', txt.navLabel);
  byId('langs').setAttribute('aria-label', txt.langLabel);
  document.querySelectorAll('.js-close').forEach((el) => { el.title = txt.privacyClose; el.setAttribute('aria-label', txt.privacyClose); });
  const home = document.querySelector('.home-top');
  home.title = txt.homeLabel; home.setAttribute('aria-label', txt.homeLabel);
  byId('share-intro').innerHTML = shareHtml();
  const query = currentLang === 'fr' ? '' : '?lang=' + currentLang;
  byId('games').innerHTML = `<h2 id="games-title">${txt.moreGames}</h2>`
    + [['CANDLE', 'candles'], ['Wind Tunnel', 'tunnel'], ['Morse Trainer', 'morse']].map(([label, host]) =>
      `<a class="btn" href="https://${host}.gamestheory.org/${query}">${label}</a>`).join('');
  drawMinis();
  updateIntroButtons();
  if (!byId('cookie-banner').classList.contains('hidden')) showPrivacyBanner();

  // SEO: document title + meta tags per language
  document.title = txt.pageTitle;
  const setMeta = (sel, content) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', txt.pageDesc);
  setMeta('meta[property="og:title"]', txt.pageTitle);
  setMeta('meta[property="og:description"]', txt.pageDesc);
  setMeta('meta[property="og:locale"]', LOCALES[currentLang].replace('-', '_'));
  setMeta('meta[name="twitter:title"]', txt.pageTitle);
  setMeta('meta[name="twitter:description"]', txt.pageDesc);
}

/** Cards under the live results: what else there is, with the player's own progress. */
function updateIntroButtons() {
  const txt = t();
  const questions = unlockedBlue.length + unlockedRed.length;
  const answered = answeredCount(), total = SCENARIOS.length;
  const scenarioSub = answered === 0 ? txt.scenariosCtaSub : answered < total ? txt.scenariosCtaSubInProgress(answered, total) : txt.scenariosCtaSubDone;
  const profileSub = stats.total >= 5 ? txt.selfTestSubReady : stats.total > 0 ? txt.selfTestSubProgress(stats.total) : txt.selfTestSub;
  const small = (icon, title, sub, count, call) => `
    <button class="card" type="button" data-act="${call}">
      <span class="card__top">${ic(icon)}<span class="card__title">${escapeHtml(title)}</span>${count ? `<span class="card__count">${count}</span>` : ''}</span>
      <span class="card__sub">${escapeHtml(sub)}</span>
    </button>`;
  const next = nextScenario();
  const all = answered === total;
  byId('dilemmas').innerHTML = `
    <header class="dil__head">
      <div><p class="eyebrow">${txt.dilEyebrow}</p><h2 id="dil-title">${txt.dilTitle}</h2><p class="dil__sub">${escapeHtml(scenarioSub)}</p></div>
      <div class="dil__done">
        <p class="ten__label">${txt.scenariosCount(answered, total)}</p>
        <div class="ten" aria-hidden="true">${SCENARIOS.map((s) => `<i class="${scenarioVotes[s.id] || ''}"></i>`).join('')}</div>
        ${answered ? `<button class="btn${all ? ' btn--solid' : ''}" type="button" data-act="showCooperationSignature">${txt.scenariosViewSignature}</button>` : ''}
      </div>
    </header>
    ${all ? '' : `<div class="dil__grid">${spotCard(next, answered ? txt.dilNext : txt.dilStart)}`}
      <div class="shots${all ? ' shots--all' : ''}">${SCENARIOS.filter((s) => all || s !== next).map(shotCard).join('')}</div>
    ${all ? '' : '</div>'}`;
  byId('more').innerHTML = `
    <button class="card" type="button" data-act="showPersonality">
      <span class="card__top">${ic('profile')}<span class="card__title">${escapeHtml(txt.selfTestTitle)}</span></span>
      <span class="card__sub">${escapeHtml(profileSub)}</span>
      <span class="card__foot">${steps5()}</span>
    </button>`
    + small('ask', plain(txt.btnQuestions), txt.cardQuestions, `${questions}/16`, 'showQuestions')
    + small('chart', plain(txt.btnResearch), txt.cardResearch, '', 'showReality')
    + small('book', plain(txt.essaysButton), txt.cardEssays, essaysUnlocked() ? '' : ic('lock'), 'showEssays');
}

/** The first scenario without an answer. */
const nextScenario = () => SCENARIOS.find((s) => !scenarioVotes[s.id]);

/** The scenario to play next: its scene, the question and both sides. */
function spotCard(s, tag, row = false) {
  const txt = t(), sd = txt.scenarios[s.id];
  return `
    <button class="spot${row ? ' spot--row' : ''}" type="button" data-act="showScenario" data-arg="${s.id}">
      <span class="spot__pic">${scenePic(s.id)}<span class="spot__tag">${tag}</span></span>
      <span class="spot__body">
        <span class="spot__meta"><b>${escapeHtml(sd.title)}</b> · ${escapeHtml(sd.short)}</span>
        <span class="spot__ask">${escapeHtml(sd.ask)}</span>
        <span class="spot__sides"><span class="cooperate">${escapeHtml(sd.cooperateLabel)}</span><i>${txt.dilOr}</i><span class="defect">${escapeHtml(sd.defectLabel)}</span></span>
        <span class="btn btn--solid spot__go">${txt.dilGo} ${ic('next')}</span>
      </span>
    </button>`;
}

/** One of the other nine: the scene, the name, and the answer once it is given. */
function shotCard(s) {
  const txt = t(), sd = txt.scenarios[s.id], vote = scenarioVotes[s.id] || '';
  return `
        <button class="shot ${vote}" type="button" data-act="showScenario" data-arg="${s.id}">
          <span class="shot__pic" style="display:block">${scenePic(s.id)}</span>
          <span class="shot__text"><span class="shot__title">${escapeHtml(sd.title).replace('whistleblower', 'whistle&shy;blower')}</span><span class="shot__sub">${vote ? ic('check') + escapeHtml(vote === 'cooperate' ? sd.cooperateLabel : sd.defectLabel) : txt.dilThreshold(s.threshold)}</span></span>
        </button>`;
}

function playAgain() {
  updateIntroButtons();
  openScreen('screen-intro', 'game', { s: 'game' });
  renderLiveBanner();
}

// Sending the dilemma to friends: the phone's own share sheet, or a copied link on a computer.
const shareHtml = () => `<p>${t().shareTitle}</p><button class="btn btn--solid" type="button" data-act="shareDilemma">${ic('share')}<span>${t().shareButton}</span></button>`;
async function shareDilemma(btn) {
  const txt = t();
  const url = 'https://twobuttons.gamestheory.org/' + (currentLang === 'en' ? '' : '?lang=' + currentLang);
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ title: softSpaces(txt.pageTitle), text: softSpaces(txt.shareText), url }); } catch (e) { /* closed by the player */ }
    return;
  }
  copyText(`${txt.shareText} ${url}`, btn);
}
async function copyText(text, btn) {
  const label = btn.querySelector('span') || btn, before = label.textContent;
  try {
    await navigator.clipboard.writeText(softSpaces(text));
    label.textContent = t().personalityCopied;
    setTimeout(() => { label.textContent = before; }, 2000);
  } catch (e) {
    window.prompt(t().shareButton, softSpaces(text)); // no access to the clipboard: let the player copy it by hand
  }
}

// ───────────────────────────────────────────────
// A ROUND: press, simulate, show the outcome
// ───────────────────────────────────────────────

let lastRound = null; // what the result screen shows, kept so that it can be redrawn in another language

/** The button goes down first, then the world answers. */
function pressChoice(btn, choice) {
  if (btn.classList.contains('is-pressed')) return;
  playClick(choice);
  btn.classList.add('is-pressed');
  const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 170;
  setTimeout(() => { btn.classList.remove('is-pressed'); choose(choice); }, wait);
}

function choose(choice) {
  easterTrackChoice(choice);
  easterTrackTiming(choice);

  // The first vote of this device is real. firstChoice is saved only after the server confirms it,
  // so a failed request can be repeated in the next round.
  const first = !firstChoice && !voteInFlight;
  if (first) {
    globalStats[choice] = (globalStats[choice] || 0) + 1;
    globalStats.total = (globalStats.total || 0) + 1;
    flashLiveStat(choice);
    recordFirstVote(choice);
  }

  const bluePct = simulateBluePercent();
  stats.total++;
  if (choice === 'red') stats.red++; else stats.blue++;
  lastRound = { choice, bluePct, question: unlockNextQuestion(choice), first, failed: false };
  renderResult(true);

  // Mood sound: slightly later, so it follows the counting of the votes
  const mood = getResult(choice, bluePct).mood;
  setTimeout(() => {
    if (mood === 'death') playDeath();
    else if (mood === 'triumph') playTriumph();
    else if (mood === 'heavy' || mood === 'shame') playHeavy();
  }, 560);
}

function firstVoteText() {
  const txt = t();
  if (lastRound.failed) return txt.liveOffline;
  return txt.firstVoteCounted((lastRound.choice === 'red' ? txt.red : txt.blue).toLowerCase());
}

function renderResult(isNew) {
  const { choice, bluePct, question, first } = lastRound;
  const txt = t();
  const msg = getResult(choice, bluePct);
  const say = (v) => (typeof v === 'function' ? v(num1(bluePct)) : v);
  const blueWon = bluePct > 50;
  const allRed = choice === 'red' && bluePct < 1;
  const shown = allRed ? 0 : blueWon ? Math.max(51, Math.round(bluePct)) : Math.round(bluePct);

  const liveNote = globalStats.total > 0 ? `
    <section class="note${first ? ' note--gold' : ''}">
      <h2 class="note__label">${first ? `<span class="badge">${txt.firstVoteBadge}</span>` : txt.liveResultsHeader}</h2>
      ${first ? `<p class="note__text" id="first-vote-note">${firstVoteText()}</p>` : ''}
      <div class="meter meter--rb" aria-hidden="true"><i style="width:${(globalStats.red / globalStats.total) * 100}%"></i></div>
      <div class="split">${splitHtml(pct(globalStats.red, globalStats.total), pct(globalStats.blue, globalStats.total), txt.votes(globalStats.total, fmtNum(globalStats.total)))}</div>
    </section>` : '';

  const questionNote = question ? `
    <section class="note note--${choice}">
      <h2 class="note__label">${ic('ask')} ${txt.newQuestion} · ${txt[choice]} ${question.index + 1}/${question.of}</h2>
      <p class="note__text">${(choice === 'blue' ? txt.questionsBlue : txt.questionsRed)[question.index]}</p>
    </section>` : `
    <section class="note"><p class="note__text">${choice === 'blue' ? txt.allBlueAsked : txt.allRedAsked}</p></section>`;

  // Provocative threshold question: from the third round, every second round
  const thresholdNote = stats.total >= 3 && stats.total % 2 === 1 ? `
    <section class="note note--gold">
      <h2 class="note__label">${txt.thresholdQuestionLabel}</h2>
      <p class="note__text">${choice === 'red' ? txt.thresholdQuestionRed : txt.thresholdQuestionBlue}</p>
    </section>` : '';

  const questions = unlockedBlue.length + unlockedRed.length;
  const answered = answeredCount(), total = SCENARIOS.length;
  const next = stats.total < 5 ? txt.selfTestSubProgress(stats.total) : `${txt.questionsCount}: ${questions}/16`;

  byId('screen-result').innerHTML = `
    <div class="result ${msg.mood}${isNew ? ' is-new' : ''}">
      <section class="outcome panel">
        ${crowdSvg(shown, { gone: !blueWon, you: choice, count: isNew })}
        <div class="split">${splitHtml(num1(100 - bluePct) + '%', num1(bluePct) + '%', txt.halfLine)}</div>
        <h1 class="result-title">${msg.title}</h1>
        <p class="result-sub">${say(msg.sub)}</p>
        <p class="result-detail">${say(msg.detail)}</p>
        <div class="again">
          <p class="again__label">${txt.playAgain}<small>${escapeHtml(next)}</small></p>
          <div class="pair">${arcadePair(false)}</div>
        </div>
      </section>
      <div class="side">
        ${first ? liveNote : ''}${questionNote}${thresholdNote}
        <section class="note">
          <h2 class="note__label">${txt.comparison}</h2>
          <p class="note__text">${choice === 'blue' ? txt.comparisonBlue : txt.comparisonRed}</p>
        </section>
        ${first ? '' : liveNote}
      </div>
      <div class="extra">
        ${answered < total ? spotCard(nextScenario(), `${txt.dilEyebrow} · ${answered}/${total}`, true) : ''}
        <div class="share">${shareHtml()}</div>
      </div>
    </div>
    <div class="result-more">
      <button class="btn" type="button" data-act="showQuestions">${ic('ask')} ${plain(txt.btnQuestions)} <span class="btn__count">${questions}/16</span></button>
      <button class="btn" type="button" data-act="showPersonality">${ic('profile')} ${txt.personalityButtonShort} <span class="btn__count">${stats.total < 5 ? `${stats.total}/5` : ''}</span></button>
      <button class="btn" type="button" data-act="showReality">${ic('chart')} ${plain(txt.seeReality)}</button>
      ${essaysUnlocked() ? `<button class="btn" type="button" data-act="showEssays">${ic('book')} ${plain(txt.essaysButton)}</button>` : ''}
    </div>`;
  openScreen('screen-result', 'game', { s: 'result' });
  byId('stats').classList.remove('hidden');
  updateStats();
}

// ───────────────────────────────────────────────
// RESEARCH AND QUESTIONS
// ───────────────────────────────────────────────

// Bars of the research cards. Every number comes from the text of the same card.
const RESEARCH_BARS = [[[70, '~70%']], [[47, '~47%']], [[31, '31%']], [[1, '< 1%']], [[85, 'JP ~85%'], [65, 'DE ~65%'], [50, 'US ~50%']], [[50, '~50%'], [10, '~10%']]];

function showReality() {
  const txt = t();
  let yours = '';
  if (stats.total >= 3) {
    const bluePct = Math.round((stats.blue / stats.total) * 100);
    const verdict = bluePct >= 59 ? txt.verdictHigh : bluePct >= 40 ? txt.verdictMid : bluePct >= 15 ? txt.verdictLow : txt.verdictVeryLow;
    yours = `<div class="yours"><b>${txt.yourPattern}</b>${verdict(bluePct)}</div>`;
  }
  byId('screen-reality').innerHTML = `
    <div class="sheet">
      <header class="sheet__head"><h1>${txt.researchTitle}</h1><p class="sheet__sub">${txt.researchSub}</p></header>
      ${yours}
      <div class="facts">${txt.researchData.map((d, i) => `
        <article class="fact">
          <p class="fact__label">${d.label}</p>
          <div class="fact__bars" aria-hidden="true">${RESEARCH_BARS[i].map(([w, label]) => `<div class="bar"><i style="--w:${w}%"></i><span>${label}</span></div>`).join('')}</div>
          <h2 class="fact__head">${d.headline}</h2>
          <p class="fact__text">${d.detail}</p>
        </article>`).join('')}
      </div>
      <section class="big"><p class="eyebrow">${txt.mainPattern}</p><h2>${txt.mainPatternHeadline}</h2><p>${txt.mainPatternDetail}</p></section>
      <p class="closing">${txt.closingQuote}</p>
      <div class="row-actions"><button class="btn btn--solid" type="button" data-act="playAgain">${ic('back')} ${txt.backToGame}</button></div>
    </div>`;
  openScreen('screen-reality', 'research', { s: 'research' });
}

function showQuestions() {
  const txt = t();
  const found = unlockedBlue.length + unlockedRed.length;
  const column = (side, title, texts, unlocked, lockedText) => `
    <section class="${side}">
      <h2><span>${title}</span><span>${unlocked.length}/${texts.length}</span></h2>
      <ol>${texts.map((q, i) => (unlocked.includes(i)
        ? `<li class="q"><b>${i + 1}</b><span>${q}</span></li>`
        : `<li class="q q--locked">${ic('lock')}<span>${lockedText}</span></li>`)).join('')}</ol>
    </section>`;
  const insight = found === 16
    ? `<section class="big"><p class="eyebrow">${txt.allUnlocked}</p><h2>${txt.allUnlockedHeadline}</h2><p>${txt.allUnlockedDetail}</p></section>`
    : found >= 8 ? `<div class="yours" style="margin-top:22px">${txt.halfwayInsight(found)}</div>` : '';
  byId('screen-questions').innerHTML = `
    <div class="sheet">
      <header class="sheet__head"><h1>${txt.questionsTitle}</h1><p class="sheet__sub">${txt.questionsSub}</p></header>
      <div class="split"><span>${txt.questionsCount}</span><b>${found}/16</b></div>
      <div class="meter meter--gold" style="margin-top:8px" aria-hidden="true"><i style="width:${(found / 16) * 100}%"></i></div>
      ${insight}
      <div class="qcols">
        ${column('red', txt.redPlays, txt.questionsRed, unlockedRed, txt.playLockedRed)}
        ${column('blue', txt.bluePlays, txt.questionsBlue, unlockedBlue, txt.playLockedBlue)}
      </div>
      <div class="row-actions"><button class="btn btn--solid" type="button" data-act="playAgain">${ic('back')} ${txt.backToGame}</button></div>
    </div>`;
  openScreen('screen-questions', 'game', { s: 'questions' });
}

// ───────────────────────────────────────────────
// MORAL PROFILE
// ───────────────────────────────────────────────

// One drawing per type (24 × 24), used on the page and in the picture to share.
const EMBLEMS = {
  calculator: ['M6.5 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5Z', 'M8 6.5h8v3.2H8Z', 'M8.5 13v.01M12 13v.01M15.5 13v.01M8.5 16.8v.01M12 16.8v.01M15.5 16.8v.01'],
  pragmatist: ['M12 3.3a8.7 8.7 0 1 0 0 17.4 8.7 8.7 0 0 0 0-17.4Z', 'm15.9 8.1-2.5 5.3-5.3 2.5 2.5-5.3 5.3-2.5Z', 'M12 3.3v1.7M12 19v1.7M3.3 12H5M19 12h1.7'],
  hesitant: ['M12 4.2v15.6M8.4 19.8h7.2M5.2 7.6 12 6.2l6.8 1.4', 'm5.2 7.6-2.4 6a2.7 2.7 0 0 0 4.8 0l-2.4-6Z', 'm18.8 7.6-2.4 6a2.7 2.7 0 0 0 4.8 0l-2.4-6Z'],
  believer: ['M2.8 17.6h18.4M6 20.6h12', 'M7 17.6a5 5 0 0 1 10 0', 'M12 9.4V6.2M6.3 11.9 4.1 9.7M17.7 11.9l2.2-2.2M3.4 14.6l1.5.5M20.6 14.6l-1.5.5'],
  martyr: ['M12.2 3c.7 3.7 5.6 5.7 5.6 11a5.8 5.8 0 0 1-11.6 0c0-2.3 1.1-3.8 2.3-4.9.2 1.6.9 2.5 1.9 2.9-.4-3.6.2-6.5 1.8-9Z', 'M12 19.7a2.5 2.5 0 0 1-2.5-2.5c0-1.5 1.3-2.2 2.5-3.7 1.2 1.5 2.5 2.2 2.5 3.7a2.5 2.5 0 0 1-2.5 2.5Z'],
  performer: ['M4 4.6c5 1.7 11 1.7 16 0v6.9c0 4.3-3.3 7.5-8 9-4.7-1.5-8-4.7-8-9V4.6Z', 'M7.3 9.9c.9-.9 2.3-.9 3.2 0M13.5 9.9c.9-.9 2.3-.9 3.2 0', 'M8.3 13.9c2 2 5.4 2 7.4 0'],
  observer: ['M2.6 12C4.9 7.8 8.1 5.7 12 5.7s7.1 2.1 9.4 6.3c-2.3 4.2-5.5 6.3-9.4 6.3S4.9 16.2 2.6 12Z', 'M12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z', 'M12 12v.01']
};

function showPersonality() {
  const txt = t();
  const type = getArchetype();
  const share = (n) => `${((n / stats.total) * 100).toFixed(0)}%`;
  byId('screen-personality').innerHTML = !type ? `
    <div class="sheet"><div class="locked panel">
      <div class="emblem emblem--locked"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-lock"></use></svg></div>
      <h1>${txt.personalityLockedTitle}</h1>
      <p>${txt.personalityLockedSub}</p>
      ${steps5()}
      <p class="locked__count">${txt.personalityLockedProgress(stats.total)}</p>
      <div class="row-actions"><button class="btn btn--solid" type="button" data-act="playAgain">${ic('game')} ${txt.personalityBack}</button></div>
    </div></div>` : `
    <div class="sheet"><div class="profile panel" id="personality-card">
      <div class="profile__side">
        <div class="emblem" style="--blue-part:${(stats.blue / stats.total) * 100}%"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${EMBLEMS[type.key].map((d) => `<path d="${d}"/>`).join('')}</svg></div>
        <dl class="profile__nums">
          <div><dt>${txt.personalityStatRed}</dt><dd class="red">${share(stats.red)}</dd></div>
          <div><dt>${txt.personalityStatRounds}</dt><dd>${stats.total}</dd></div>
          <div><dt>${txt.personalityStatBlue}</dt><dd class="blue">${share(stats.blue)}</dd></div>
        </dl>
      </div>
      <div class="profile__main">
        <p class="eyebrow">${txt.personalityEyebrow}</p>
        <h1>${type.name}</h1>
        <p class="profile__tag">${type.tagline}</p>
        <p class="profile__desc">${type.desc}</p>
        <p class="profile__quote">${type.quote}</p>
        <div class="profile__acts">
          <button class="btn btn--solid" type="button" data-act="downloadPersonalityImage">${ic('save')} ${txt.personalityDownload}</button>
          <button class="btn" type="button" data-act="copyShareLink" id="btn-copy-link">${ic('copy')} <span>${txt.personalityCopyLink}</span></button>
          <button class="btn" type="button" data-act="playAgain">${ic('back')} ${txt.personalityBack}</button>
        </div>
      </div>
    </div></div>`;
  openScreen('screen-personality', 'profile', { s: 'profile' });
}

function copyShareLink(btn) {
  const type = getArchetype();
  if (!type) return;
  // The instrumental case where the language has one (Polish), otherwise the plain name
  const name = type.nameInstrumental || type.name.replace(/<\/?em>/g, '');
  copyText(`${t().personalityShareText(name)} https://twobuttons.gamestheory.org/${currentLang === 'en' ? '' : '?lang=' + currentLang}`, btn);
}

/** The profile as a 1200 × 630 picture, always in the dark colours of the site. */
function profileCanvas() {
  const type = getArchetype();
  if (!type) return null;
  const txt = t(), W = 1200, H = 630, FF = '"Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif';
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const g = canvas.getContext('2d');
  const text = (str, x, y, size, weight, color, align = 'left') => { g.font = `${weight} ${size}px ${FF}`; g.fillStyle = color; g.textAlign = align; g.fillText(str, x, y); };
  const lines = (str, size, weight, max) => {
    g.font = `${weight} ${size}px ${FF}`;
    return str.split(' ').reduce((all, word) => {
      const last = all[all.length - 1], test = last ? `${last} ${word}` : word;
      if (last && g.measureText(test).width > max) all.push(word); else all[all.length - 1] = test;
      return all;
    }, ['']);
  };
  const glow = (x, y, r, color) => { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, color); c.addColorStop(1, 'rgba(10,14,22,0)'); g.fillStyle = c; g.fillRect(0, 0, W, H); };

  g.fillStyle = '#0a0e16'; g.fillRect(0, 0, W, H);
  glow(880, 40, 560, 'rgba(232,67,76,.26)');
  glow(1190, 420, 560, 'rgba(79,140,255,.30)');

  // the ring: how much red, how much blue, and the drawing of the type inside
  const cx = 950, cy = 250, blue = stats.blue / stats.total, start = -Math.PI / 2;
  g.lineWidth = 20;
  const arc = (from, to, color) => { if (to <= from) return; g.beginPath(); g.arc(cx, cy, 148, start + from * 2 * Math.PI, start + to * 2 * Math.PI); g.strokeStyle = color; g.stroke(); };
  arc(0, blue, '#4f8cff'); arc(blue, 1, '#e8434c');
  g.save();
  g.translate(cx - 78, cy - 78); g.scale(6.5, 6.5);
  g.strokeStyle = '#e9eff7'; g.lineWidth = 1.15; g.lineCap = 'round'; g.lineJoin = 'round';
  EMBLEMS[type.key].forEach((d) => g.stroke(new Path2D(d)));
  g.restore();

  const share = (n) => `${((n / stats.total) * 100).toFixed(0)}%`;
  [[818, '#ff9497', share(stats.red), txt.imageRedLabel], [950, '#e9eff7', String(stats.total), txt.imageRoundsLabel], [1082, '#92b8ff', share(stats.blue), txt.imageBlueLabel]]
    .forEach(([x, color, value, label]) => { text(value, x, 470, 40, 800, color, 'center'); text(label, x, 498, 15, 650, '#8595ac', 'center'); });

  text(txt.personalityEyebrow.toUpperCase(), 72, 104, 20, 700, '#8595ac');
  const name = type.name.replace(/<\/?em>/g, '');
  let size = 92;
  do { g.font = `800 ${size}px ${FF}`; size -= 2; } while (g.measureText(name).width > 610 && size > 48);
  text(name, 68, 200, size, 800, '#e9eff7');
  let y = 250;
  lines(type.tagline, 29, 650, 610).forEach((l) => { text(l, 72, y, 29, 650, '#f0c27a'); y += 38; });
  y += 26;
  lines(type.quote, 27, 500, 600).forEach((l) => { text(l, 72, y, 27, 500, '#cfd9e6'); y += 38; });

  g.fillStyle = '#1e293b'; g.fillRect(72, 540, W - 144, 1);
  text('twobuttons.gamestheory.org', 72, 584, 25, 750, '#e9eff7');
  text(txt.imageTagline, W - 72, 583, 19, 500, '#a9b6c9', 'right');
  return { canvas, key: type.key };
}

function downloadPersonalityImage() {
  const picture = profileCanvas();
  if (!picture) return;
  picture.canvas.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gamestheory-${picture.key}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, 'image/png');
}

function getArchetype() {
  const txt = t();
  const total = stats.total;
  if (total < 5) return null;
  const bluePct = (stats.blue / total) * 100;

  if (bluePct >= 90) return { key: 'martyr', ...txt.archetypes.martyr };
  if (bluePct >= 65) return { key: 'believer', ...txt.archetypes.believer };
  if (bluePct >= 45 && bluePct <= 55) return { key: 'hesitant', ...txt.archetypes.hesitant };
  if (bluePct >= 35) return { key: 'pragmatist', ...txt.archetypes.pragmatist };
  if (bluePct < 10) return { key: 'calculator', ...txt.archetypes.calculator };
  if (bluePct < 35) return { key: 'pragmatist', ...txt.archetypes.pragmatist };

  // Behavioral check: did they switch sides? If both >0, they "performed"
  if (stats.red > 0 && stats.blue > 0 && total >= 5) {
    const minorityRatio = Math.min(stats.red, stats.blue) / total;
    if (minorityRatio >= 0.2 && minorityRatio <= 0.4) {
      return { key: 'performer', ...txt.archetypes.performer };
    }
  }

  return { key: 'observer', ...txt.archetypes.observer };
}

// ───────────────────────────────────────────────
// WINDOWS: privacy, help, hidden discoveries
// Native <dialog>: Esc closes it and the focus stays inside.
// ───────────────────────────────────────────────

const PRIVACY_ACCEPTED_KEY = 'gamestheory_privacy_accepted';

function openDialog(id) {
  const el = byId(id);
  if (!el.open) el.showModal();
}

function shouldShowPrivacyBanner() {
  try {
    return !localStorage.getItem(PRIVACY_ACCEPTED_KEY);
  } catch (e) {
    return false;
  }
}

function showPrivacyBanner() {
  const txt = t();
  setText('cookie-banner-text', txt.cookieBannerText);
  setText('cookie-banner-accept', txt.cookieBannerAccept);
  setText('cookie-banner-learn', txt.cookieBannerLearn);
  byId('cookie-banner').classList.remove('hidden');
}

function acceptPrivacy() {
  try { localStorage.setItem(PRIVACY_ACCEPTED_KEY, '1'); } catch (e) { /* storage may be blocked */ }
  byId('cookie-banner').classList.add('hidden');
}

function showPrivacy(e) {
  if (e) e.preventDefault();
  const txt = t();
  setText('privacy-title', txt.privacyTitle);
  setText('privacy-updated', txt.privacyUpdated);
  byId('privacy-body').innerHTML = txt.privacyBody;
  setText('privacy-close-btn', txt.privacyClose);
  openDialog('privacy-modal');
}
function closePrivacy() { byId('privacy-modal').close(); }

function showHelp() {
  const txt = t();
  setText('help-title', txt.helpTitle);
  setText('help-updated', txt.helpUpdated);
  byId('help-body').innerHTML = txt.helpBody;
  setText('help-close-btn', txt.helpClose);
  openDialog('help-modal');
}
function closeHelp() { byId('help-modal').close(); }

// ───────────────────────────────────────────────
// EASTER EGGS: hidden discoveries
// ───────────────────────────────────────────────

// State for streak detection
let easterRedStreak = 0;
const easterFoundKeys = {
  streak: 'gamestheory_easter_streak',
  both: 'gamestheory_easter_both',
  night: 'gamestheory_easter_night'
};

const easterSeen = new Set(); // remembers them also when the browser blocks saving
function hasEasterBeenFound(key) {
  if (easterSeen.has(key)) return true;
  try { return localStorage.getItem(easterFoundKeys[key]) === '1'; }
  catch(e) { return false; }
}

function markEasterFound(key) {
  easterSeen.add(key);
  try { localStorage.setItem(easterFoundKeys[key], '1'); } catch(e) {}
}

function showEaster(kind) {
  if (hasEasterBeenFound(kind)) return; // very quick clicks can ask for the same window twice
  const txt = t();
  let title, body;
  if (kind === 'streak') {
    title = txt.easterStreakTitle;
    body = txt.easterStreakBody;
  } else if (kind === 'both') {
    title = txt.easterBothTitle;
    body = txt.easterBothBody;
  } else if (kind === 'night') {
    title = txt.easterNightTitle;
    body = txt.easterNightBody;
  } else { return; }

  document.getElementById('easter-eyebrow').textContent = txt.easterFoundLabel;
  document.getElementById('easter-title').textContent = title;
  document.getElementById('easter-body').textContent = body;
  document.getElementById('easter-close-btn').textContent = txt.easterDismiss;
  openDialog('easter-modal');
  markEasterFound(kind);
}

function closeEaster() {
  document.getElementById('easter-modal').close();
}

// Track 10x red streak
function easterTrackChoice(choice) {
  if (choice === 'red') {
    easterRedStreak++;
    if (easterRedStreak >= 10 && !hasEasterBeenFound('streak')) {
      // Show after slight delay so it doesn't crowd the result reveal
      setTimeout(() => showEaster('streak'), 1200);
    }
  } else {
    easterRedStreak = 0;
  }
}

// Detect "both pressed" – track timing of clicks on red and blue
let lastChoiceTime = 0;
let lastChoiceColor = null;
function easterTrackTiming(choice) {
  const now = performance.now();
  if (lastChoiceColor && lastChoiceColor !== choice && (now - lastChoiceTime) < 250) {
    // Two opposing clicks within 250ms – counts as "both"
    if (!hasEasterBeenFound('both')) {
      setTimeout(() => showEaster('both'), 800);
    }
  }
  lastChoiceTime = now;
  lastChoiceColor = choice;
}

// 3:33 AM check – runs once per page load
function easterCheckNightTime() {
  if (hasEasterBeenFound('night')) return;
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  // Trigger between 3:33 and 3:36 to give a small window
  if (h === 3 && m >= 33 && m <= 36) {
    // Show after a few seconds of being on the page (don't spook them)
    setTimeout(() => showEaster('night'), 4000);
  }
}

// ───────────────────────────────────────────────
// SOUND: everything is generated with the Web Audio API
// ───────────────────────────────────────────────

const SOUND_ENABLED_KEY = 'gamestheory_sound_enabled';
let audioContext = null;
let soundEnabled = false;

function ensureAudioContext() {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) { return null; }
  }
  // Resume if suspended (autoplay policy)
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  try { localStorage.setItem(SOUND_ENABLED_KEY, soundEnabled ? '1' : '0'); } catch(e) {}
  updateSoundToggle();
  if (soundEnabled) {
    // Confirm click
    const ctx = ensureAudioContext();
    if (ctx) playClick('blue', 0.15);
  }
}

function updateSoundToggle() {
  const label = soundEnabled ? t().soundOn : t().soundOff;
  byId('sound-use').setAttribute('href', soundEnabled ? '#i-sound' : '#i-mute');
  byId('sound-toggle').title = label;
  byId('sound-toggle').setAttribute('aria-label', label);
  byId('sound-toggle').setAttribute('aria-pressed', String(soundEnabled));
}

// Subtle click – short percussive tone
function playClick(side, volume = 0.2) {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  // Red: lower, harder. Blue: higher, softer.
  osc.type = 'sine';
  osc.frequency.setValueAtTime(side === 'red' ? 220 : 440, now);
  osc.frequency.exponentialRampToValueAtTime(side === 'red' ? 110 : 330, now + 0.08);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(side === 'red' ? 800 : 1500, now);
  filter.Q.value = 2;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);
}

// Death – dramatic low descending fade (when blue dies)
function playDeath() {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Layered low drone with descending pitch
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(110, now);
  osc1.frequency.exponentialRampToValueAtTime(40, now + 1.4);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(165, now);  // perfect 5th
  osc2.frequency.exponentialRampToValueAtTime(60, now + 1.4);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.exponentialRampToValueAtTime(150, now + 1.4);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.6);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 1.45);
  osc2.stop(now + 1.45);
}

// Triumph – ascending major chord (when blue wins)
function playTriumph() {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Three notes in ascending succession (major triad: C E G)
  const notes = [
    { freq: 261.63, start: 0,    dur: 1.4 },
    { freq: 329.63, start: 0.18, dur: 1.2 },
    { freq: 392.00, start: 0.36, dur: 1.0 }
  ];

  notes.forEach(n => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = n.freq;
    gain.gain.setValueAtTime(0, now + n.start);
    gain.gain.linearRampToValueAtTime(0.12, now + n.start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + n.start);
    osc.stop(now + n.start + n.dur + 0.02);
  });
}

// Heavy result (red wins, blue died) – somber low tone
function playHeavy() {
  if (!soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = 130;  // C3
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.1, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.95);
}

function simulateBluePercent() {
  const r = Math.random();
  // 7% – prawie wszyscy czerwony (uruchamia resultRedAllRed)
  if (r < 0.07) return Math.random() * 0.9;
  // 25% – niebieski wyraźnie wygrywa (resultBlueWon / resultRedBlueWon)
  if (r < 0.32) return 52 + Math.random() * 30;
  // 18% – blisko progu po stronie niebieskiej (drama 50/50)
  if (r < 0.50) return 43 + Math.random() * 12;
  // 30% – typowa kooperacja laboratoryjna (~lab baseline)
  if (r < 0.80) return 28 + Math.random() * 17;
  // 20% – niska kooperacja
  return 6 + Math.random() * 20;
}

function getResult(choice, bluePct) {
  const txt = t();
  const blueWon = bluePct > 50;
  const everyoneRed = bluePct < 1;
  if (choice === 'red') {
    if (blueWon) return txt.resultRedBlueWon;
    if (everyoneRed) return txt.resultRedAllRed;
    return txt.resultRedBlueDied;
  }
  return blueWon ? txt.resultBlueWon : txt.resultBlueDied;
}

// ───────────────────────────────────────────────
// ESSAYS: unlocked after 16/16 questions + first vote
// ───────────────────────────────────────────────

let currentEssayId = null;
let essaysSkipped = false; // Set to true when the player chooses to skip the 16 questions

function essaysUnlocked() {
  const totalUnlocked = unlockedBlue.length + unlockedRed.length;
  // Either: completed all 16 questions + voted, OR: voted + chose to skip
  return !!firstChoice && (totalUnlocked >= 16 || essaysSkipped);
}

function skipToEssays() {
  if (!firstChoice) return; // Vote is still required
  essaysSkipped = true;
  showEssays();
}

function showEssays() {
  const txt = t();
  const head = `<header class="sheet__head"><h1>${txt.essaysListTitle}</h1><p class="sheet__sub">${txt.essaysListSub}</p></header>`;
  const found = unlockedBlue.length + unlockedRed.length;
  byId('screen-essays').innerHTML = `<div class="sheet">${head}${essaysUnlocked() ? `
      <div class="essays">${txt.essays.map((essay) => `
        <button class="essay" type="button" data-act="showEssay" data-arg="${essay.id}">
          <span class="essay__no">${essay.number}</span>
          <span class="essay__title">${essay.title}</span>
          <span class="essay__eyebrow">${essay.eyebrow}</span>
          <span class="essay__meta"><span>${essay.readTime} ${txt.essaysReadTime}</span><b>${plain(txt.essaysRead)}</b></span>
        </button>`).join('')}
      </div>` : `
      <div class="locked panel">
        <div class="emblem emblem--locked" style="--part:${((unlockedBlue.length + unlockedRed.length) / 16) * 100}%"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-lock"></use></svg></div>
        <p>${txt.essaysListLocked}</p>
        <p class="locked__count">${txt.essaysListLockedProgress(found, !!firstChoice)}</p>
        <div class="row-actions"><button class="btn btn--solid" type="button" data-act="playAgain">${ic('game')} ${txt.personalityBack}</button></div>
        <div class="skip-box">${firstChoice ? `
          <b>${txt.essaysSkipLabel}</b><p>${txt.essaysSkipExplain}</p>
          <button class="btn" type="button" data-act="skipToEssays">${plain(txt.essaysSkipBtn)}</button>` : `<p>${txt.essaysSkipNeedVote}</p>`}
        </div>
      </div>`}
    </div>`;
  openScreen('screen-essays', 'essays', { s: 'essays' });
}

function showEssay(essayId) {
  const txt = t();
  const idx = txt.essays.findIndex((e) => e.id === essayId);
  if (idx === -1) return;
  currentEssayId = essayId;
  const essay = txt.essays[idx], nextEssay = txt.essays[idx + 1];
  const back = `<button class="link-btn" type="button" data-act="showEssays">${ic('back')} ${plain(txt.essaysBack)}</button>`;
  byId('screen-essay-detail').innerHTML = `
    <article class="sheet sheet--read">
      <p class="sheet__back">${back}</p>
      <p class="eyebrow">${essay.eyebrow}</p>
      <h1 style="margin-top:8px">${essay.title}</h1>
      <p class="sheet__sub">${essay.readTime} ${txt.essaysReadTime}</p>
      <div class="prose">${essay.content.replace(/<(\/?)h3>/g, '<$1h2>')}</div>
      ${essay.sources && essay.sources.length ? `
      <aside class="sources"><h2>${txt.essaysSourcesLabel}</h2>
        <ul>${essay.sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join('')}</ul>
      </aside>` : ''}
      <div class="row-actions">
        <button class="btn" type="button" data-act="showEssays">${ic('back')} ${plain(txt.essaysBack)}</button>
        ${nextEssay ? `<button class="btn btn--solid" type="button" data-act="showEssay" data-arg="${nextEssay.id}">${plain(txt.essaysNext)} ${ic('next')}</button>` : ''}
      </div>
    </article>`;
  openScreen('screen-essay-detail', 'essays', { s: 'essay', id: essayId });
}

// ───────────────────────────────────────────────
// SCENARIOS: concrete real-world coordination dilemmas
// ───────────────────────────────────────────────

/**
 * Fetch stats for one scenario. Checks the in-memory cache first; only hits
 * the API if `forceRefresh` is true or the cache is empty.
 */
async function fetchScenarioStats(scenarioId, forceRefresh = false) {
  if (!forceRefresh && scenarioStats[scenarioId]) {
    return scenarioStats[scenarioId];
  }
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}/api/scenario/${encodeURIComponent(scenarioId)}/stats?t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Bad response');
    const data = await res.json();
    // Sanitize
    const safeNum = (v) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) return 0;
      return Math.floor(n);
    };
    const stats = {
      cooperate: safeNum(data.cooperate),
      defect: safeNum(data.defect),
      total: safeNum(data.total),
    };
    scenarioStats[scenarioId] = stats;
    return stats;
  } catch (e) {
    return null;
  }
}

/**
 * Prefetch stats for all scenarios in parallel. Called on entry to the
 * scenarios screen so the per-scenario detail and the final summary don't
 * each trigger their own request. The result is cached in `scenarioStats`.
 */
async function prefetchAllScenarioStats() {
  if (!API_BASE) return;
  try {
    const results = await Promise.all(SCENARIOS.map(s => fetchScenarioStats(s.id, true)));
    SCENARIOS.forEach((s, i) => {
      if (results[i]) scenarioStats[s.id] = results[i];
    });
  } catch (e) {
    // Silent – individual scenarios will fall back to their own fetch
  }
}

async function submitScenarioVote(scenarioId, choice) {
  if (!API_BASE) return null;
  // Whitelist scenarioId to known scenarios to prevent arbitrary endpoint creation
  if (!SCENARIOS.find(s => s.id === scenarioId)) return null;
  if (choice !== 'cooperate' && choice !== 'defect') return null;
  try {
    const res = await fetch(`${API_BASE}/api/scenario/${encodeURIComponent(scenarioId)}/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voter_id: voterId, choice }),
    });
    if (!res.ok) throw new Error('Bad response: ' + res.status);
    const data = await res.json();
    const safeNum = (v) => {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) return 0;
      return Math.floor(n);
    };
    if (data.stats) {
      const stats = {
        cooperate: safeNum(data.stats.cooperate),
        defect: safeNum(data.stats.defect),
        total: safeNum(data.stats.total),
      };
      // Update cache so subsequent reads don't refetch
      scenarioStats[scenarioId] = stats;
      return stats;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function showScenarios() {
  const txt = t();
  const total = SCENARIOS.length, answered = answeredCount();

  // One batch fetch in the background: details and the summary then read from the cache.
  if (!quietRender) prefetchAllScenarioStats();

  byId('screen-scenarios').innerHTML = `
    <div class="sheet">
      <header class="sheet__head">
        <h1>${txt.scenariosListTitle}</h1><p class="sheet__sub">${txt.scenariosListSub}</p>
        <div class="ten" aria-hidden="true">${SCENARIOS.map((s) => `<i class="${scenarioVotes[s.id] || ''}"></i>`).join('')}</div>
        <p class="ten__label">${txt.scenariosCount(answered, total)}</p>
      </header>
      <div class="scenes">${SCENARIOS.map((s) => {
        const sd = txt.scenarios && txt.scenarios[s.id];
        if (!sd) return ''; // no translation for this scenario
        const vote = scenarioVotes[s.id] || '';
        return `
        <button class="scene ${vote}" type="button" data-act="showScenario" data-arg="${s.id}">
          <span class="scene__pic">${scenePic(s.id)}</span>
          <span class="scene__body">
            <span class="scene__title">${escapeHtml(sd.title)}</span>
            <span class="scene__short" style="display:block">${escapeHtml(sd.short)}</span>
            <span class="goal" style="display:block;--w:${s.threshold}%" aria-hidden="true"></span>
            <span class="scene__foot"><span>${txt.dilThreshold(s.threshold)}</span><span class="${vote}">${vote ? escapeHtml(vote === 'cooperate' ? sd.cooperateLabel : sd.defectLabel) : txt.scenariosNotVoted}</span></span>
          </span>
        </button>`;
      }).join('')}</div>
      <div class="row-actions">
        ${answered > 0 ? `<button class="btn btn--solid" type="button" data-act="showCooperationSignature">${txt.scenariosViewSignature} ${answered === total ? '' : `(${answered}/${total})`}</button>` : ''}
        <button class="btn" type="button" data-act="playAgain">${ic('back')} ${txt.personalityBack}</button>
      </div>
    </div>`;
  openScreen('screen-scenarios', 'scenarios', { s: 'scenarios' });
}

async function showScenario(scenarioId) {
  const txt = t();
  const meta = SCENARIOS.find((s) => s.id === scenarioId);
  const sd = meta && txt.scenarios && txt.scenarios[scenarioId];
  if (!sd) return;
  currentScenarioId = scenarioId;

  const vote = scenarioVotes[scenarioId] || '';
  const at = SCENARIOS.indexOf(meta);
  // The next unanswered one: first those further down the list, then from its start
  const next = SCENARIOS.slice(at + 1).concat(SCENARIOS.slice(0, at)).find((s) => !scenarioVotes[s.id]);
  const pick = (kind, label) => `
    <button class="pick pick--${kind}${vote === kind ? ' selected' : ''}" type="button"${vote ? ' disabled' : ''} data-act="handleScenarioVote" data-arg="${scenarioId}" data-kind="${kind}">${vote === kind ? ic('check') : ''}${escapeHtml(label)}</button>`;

  byId('screen-scenario-detail').innerHTML = `
    <div class="sheet sheet--read">
      <p class="sheet__back"><button class="link-btn" type="button" data-act="showScenarios">${ic('back')} ${plain(txt.scenariosListBack)}</button></p>
      <article class="one panel">
        <header class="one__top"><div class="one__name"><p class="eyebrow">${at + 1}/${SCENARIOS.length} · ${escapeHtml(sd.short)}</p><h1>${escapeHtml(sd.title)}</h1></div><div class="one__pic">${scenePic(scenarioId)}</div></header>
        <p class="one__text">${sd.context}</p>
        <p class="one__text">${sd.stakes}</p>
        <div class="one__goal"><span>${txt.scenariosThresholdLabel(meta.threshold)}</span><div class="goal" style="--w:${meta.threshold}%" aria-hidden="true"></div></div>
        <h2 class="one__ask">${escapeHtml(sd.ask)}</h2>
        <div class="picks scenario-choices">${pick('cooperate', sd.cooperateLabel)}${pick('defect', sd.defectLabel)}</div>
      </article>
      <div class="row-actions">
        <button class="btn" type="button" data-act="showScenarios">${ic('back')} ${plain(txt.scenariosListBack)}</button>
        ${vote && next ? `<button class="btn" type="button" data-act="showCooperationSignature">${txt.scenariosViewSignature}</button>` : ''}
        ${vote ? (next
          ? `<button class="btn btn--solid" type="button" data-act="showScenario" data-arg="${next.id}">${plain(txt.scenariosNext)} ${ic('next')}</button>`
          : `<button class="btn btn--solid" type="button" data-act="showCooperationSignature">${txt.scenariosViewSignature} ${ic('next')}</button>`) : ''}
      </div>
    </div>`;
  openScreen('screen-scenario-detail', 'scenarios', { s: 'scenario', id: scenarioId });

  // Already answered: show how the world voted
  if (vote) {
    const stats = await fetchScenarioStats(scenarioId);
    if (currentScenarioId === scenarioId) renderScenarioResult(scenarioId, vote, stats);
  }
}

async function handleScenarioVote(scenarioId, choice) {
  if (scenarioVotes[scenarioId]) return; // a second click while the first one is being sent
  // Optimistically save locally first
  saveScenarioVote(scenarioId, choice);
  playClick(choice === 'cooperate' ? 'blue' : 'red', 0.18);
  byId('screen-scenario-detail').querySelectorAll('.pick').forEach((el) => {
    el.disabled = true;
    el.classList.toggle('selected', el.classList.contains(`pick--${choice}`));
  });

  await submitScenarioVote(scenarioId, choice);

  // The player may have opened another screen while the vote was being sent
  const detail = byId('screen-scenario-detail');
  if (detail.classList.contains('hidden') || currentScenarioId !== scenarioId) return;
  quietRender = true;
  const drawn = showScenario(scenarioId);
  quietRender = false;
  await drawn;
  const verdict = detail.querySelector('.verdict');
  if (verdict) {
    verdict.focus({ preventScroll: true });
    verdict.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  // The last one: leave a moment to read the result, then show the summary of all ten
  if (answeredCount() === SCENARIOS.length) {
    setTimeout(() => {
      if (!detail.classList.contains('hidden') && currentScenarioId === scenarioId) showCooperationSignature();
    }, 6000);
  }
}

function renderScenarioResult(scenarioId, userChoice, stats) {
  const txt = t();
  const meta = SCENARIOS.find((s) => s.id === scenarioId);
  const sd = (txt.scenarios && txt.scenarios[scenarioId]) || null;
  const choices = byId('screen-scenario-detail').querySelector('.scenario-choices');
  if (!meta || !sd || !choices) return;

  const your = `<p class="verdict__your ${userChoice}">${userChoice === 'cooperate' ? txt.scenariosYouCooperated : txt.scenariosYouDefected}</p>`;
  let inner;
  if (!stats || stats.total === 0) {
    // No answer from the server: show the player's choice without the interpretation
    inner = `<p class="verdict__stats">${escapeHtml(txt.scenariosNoStatsYet)}</p>${your}`;
  } else {
    const share = Math.round((stats.cooperate / stats.total) * 100);
    const met = share >= meta.threshold;
    const interpret = userChoice === 'cooperate'
      ? (met ? sd.interpretCooperateWin : sd.interpretCooperateLose)
      : (met ? sd.interpretDefectWin : sd.interpretDefectLose);
    inner = `
      <div class="meter" aria-hidden="true"><i style="width:${share}%"></i><u style="left:${meta.threshold}%"></u><s style="left:${meta.threshold}%">${meta.threshold}%</s></div>
      <p class="verdict__stats">${(met ? txt.scenariosResultThresholdMet : txt.scenariosResultThresholdMissed)(share, meta.threshold)}</p>
      ${your}<p class="verdict__text">${escapeHtml(interpret)}</p>`;
  }
  const old = byId('screen-scenario-detail').querySelector('.verdict');
  if (old) old.remove();
  choices.insertAdjacentHTML('afterend', `<section class="verdict" tabindex="-1"><h2>${txt.scenariosResultHeader}</h2>${inner}</section>`);
}

/** All ten answered: straight to the summary, otherwise to the list. */
function goToScenarios() {
  if (answeredCount() >= SCENARIOS.length) showCooperationSignature();
  else showScenarios();
}

/**
 * Summary of the scenarios: how often the player cooperated, how that compares with the world,
 * and where their choice stood out the most.
 */
async function showCooperationSignature() {
  const txt = t();
  const total = SCENARIOS.length, answered = answeredCount();
  const screen = byId('screen-signature');
  let opened = false;
  const open = () => { if (!opened) openScreen('screen-signature', 'scenarios', { s: 'summary' }); opened = true; };

  if (answered === 0) {
    screen.innerHTML = `
      <div class="sheet"><div class="locked panel">
        <div class="emblem emblem--locked"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-lock"></use></svg></div>
        <h1>${txt.scenariosCompletionLockedTitle}</h1>
        <p>${escapeHtml(txt.scenariosCompletionLockedSub(answered, total))}</p>
        <div class="row-actions"><button class="btn btn--solid" type="button" data-act="showScenarios">${ic('back')} ${plain(txt.scenariosBackToList)}</button></div>
      </div></div>`;
    open();
    return;
  }

  // Statistics are usually cached already; fetch only what is missing
  const missing = SCENARIOS.filter((s) => !scenarioStats[s.id]).map((s) => s.id);
  if (missing.length > 0) {
    screen.innerHTML = `
      <div class="sheet"><div class="sum panel">
        <p class="eyebrow">${txt.scenariosSignatureLabel}</p><h1>${txt.scenariosCompletionTitle}</h1>
        <p class="sum__wait">${escapeHtml(txt.liveLoading)}</p>
      </div></div>`;
    open();
    await Promise.all(missing.map((id) => fetchScenarioStats(id, true)));
    if (screen.classList.contains('hidden')) return; // the player went elsewhere in the meantime
  }

  // Cooperation score over the ANSWERED scenarios only
  const mine = SCENARIOS.filter((s) => scenarioVotes[s.id]);
  const cooperated = mine.filter((s) => scenarioVotes[s.id] === 'cooperate').length;
  const known = mine.filter((s) => scenarioStats[s.id] && scenarioStats[s.id].total > 0)
    .map((s) => ({ id: s.id, choice: scenarioVotes[s.id], pct: scenarioStats[s.id].cooperate / scenarioStats[s.id].total }));

  // Comparison with the world over the same situations, from three answers up
  const versus = (label, share) => `<div class="versus"><span>${escapeHtml(label)}</span><div class="bar"><i style="--w:${Math.round(share * 100)}%"></i><span>${Math.round(share * 100)}%</span></div></div>`;
  const compare = known.length < 3 ? (answered < 3 ? '' : `<p class="sum__wait">${escapeHtml(txt.scenariosNoStatsYet)}</p>`) : `
        <div class="sum__compare"><h2>${txt.compareTitle}</h2>
          ${versus(txt.scenariosYourScoreLabel, known.filter((v) => v.choice === 'cooperate').length / known.length)}
          ${versus(txt.compareWorld, known.reduce((sum, v) => sum + v.pct, 0) / known.length)}
        </div>`;

  // Three places on each side where the choice differed the most from the rest of the world
  const rank = (kind, title, sub) => {
    const items = known.filter((v) => v.choice === kind)
      .map((v) => ({ ...v, gap: kind === 'cooperate' ? 1 - v.pct : v.pct }))
      .sort((a, b) => b.gap - a.gap).slice(0, 3);
    return `
      <section class="rank rank--${kind}"><h2>${title}</h2><p>${escapeHtml(sub)}</p>${items.length
        ? `<ol>${items.map((v) => `<li><span>${escapeHtml(txt.scenarios[v.id].title)}</span><div><b>${Math.round(v.gap * 100)}%</b><small>${txt.choseOtherwise}</small></div></li>`).join('')}</ol>`
        : `<div class="rank__none">${escapeHtml(txt.scenariosTopNone)}</div>`}
      </section>`;
  };
  const next = SCENARIOS.find((s) => !scenarioVotes[s.id]);

  screen.innerHTML = `
    <div class="sheet">
      <section class="sum panel">
        <p class="eyebrow">${txt.scenariosSignatureLabel}</p>
        <h1>${txt.scenariosCompletionTitle}</h1>
        <p class="sum__pattern">${escapeHtml(txt.scenariosSignatureCooperated(cooperated, answered, total))}</p>
        ${scenarioIcons()}
        ${compare}
      </section>
      ${known.length ? `<div class="ranks">${rank('cooperate', txt.scenariosTopCooperateLabel, txt.scenariosTopCooperateSub)}${rank('defect', txt.scenariosTopDefectLabel, txt.scenariosTopDefectSub)}</div>` : ''}
      <div class="row-actions">
        ${next ? `<button class="btn btn--solid" type="button" data-act="showScenario" data-arg="${next.id}">${plain(txt.scenariosNext)} ${ic('next')}</button>` : ''}
        <button class="btn" type="button" data-act="showScenarios">${ic('back')} ${plain(txt.scenariosBackToList)}</button>
        <button class="btn" type="button" data-act="playAgain">${ic('game')} ${txt.personalityBack}</button>
      </div>
    </div>`;
  open();
}

// ───────────────────────────────────────────────
// SESSION: counters, questions, language
// ───────────────────────────────────────────────

function updateStats() {
  const txt = t();
  setText('stats-label', txt.statsLabel);
  setText('stat-label-total', txt.statTotal);
  setText('stat-label-red', txt.statRed);
  setText('stat-label-blue', txt.statBlue);
  setText('stat-label-questions', txt.statQuestions);
  setText('stat-total', stats.total);
  setText('stat-red', stats.red);
  setText('stat-blue', stats.blue);
  setText('stat-questions', `${unlockedBlue.length + unlockedRed.length}/16`);

  const pattern = byId('pattern');
  pattern.classList.toggle('hidden', stats.total < 3);
  if (stats.total < 3) return;
  const bluePct = Math.round((stats.blue / stats.total) * 100);
  pattern.textContent = (bluePct >= 59 ? txt.patternHigh : bluePct >= 40 ? txt.patternMid : bluePct >= 15 ? txt.patternLow : txt.patternVeryLow)(bluePct);
}

function unlockNextQuestion(choice) {
  const all = choice === 'blue' ? t().questionsBlue : t().questionsRed;
  const unlocked = choice === 'blue' ? unlockedBlue : unlockedRed;
  if (unlocked.length >= all.length) return null;
  unlocked.push(unlocked.length);
  return { index: unlocked.length - 1, of: all.length };
}

const LANG_KEY = 'gamestheory_lang';

// Link back to gamestheory.org carries the language (en/pl), so the hub opens in the same one.
function syncHomeLang(lang) {
  document.querySelector('a.home-top').href = 'https://gamestheory.org/' + (lang === 'pl' || lang === 'en' ? '?lang=' + lang : '');
}

/** The player's own choice: remembered, and stronger than ?lang= in the address. */
function chooseLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage may be blocked */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.delete('lang');
    try { history.replaceState(history.state, '', url); } catch (e) { /* e.g. inside a sandboxed frame */ }
  }
  setLang(lang);
}

function setLang(lang) {
  currentLang = lang;
  const txt = t();
  document.documentElement.lang = lang;
  syncHomeLang(lang);
  ['en', 'pl', 'fr'].forEach((code) => {
    byId('lang-' + code).classList.toggle('active', code === lang);
    byId('lang-' + code).setAttribute('aria-pressed', String(code === lang));
  });
  byId('help-toggle').title = txt.helpTitle;
  byId('help-toggle').setAttribute('aria-label', txt.helpTitle);
  applyTheme(document.documentElement.dataset.theme);
  updateSoundToggle();
  renderIntro();
  renderLiveBanner();
  updateStats();

  // Redraw the screen that is open now, without scrolling it or moving the focus
  quietRender = true;
  ({
    'screen-result': () => renderResult(false),
    'screen-reality': showReality,
    'screen-questions': showQuestions,
    'screen-personality': showPersonality,
    'screen-essays': showEssays,
    'screen-essay-detail': () => showEssay(currentEssayId),
    'screen-scenarios': showScenarios,
    'screen-scenario-detail': () => showScenario(currentScenarioId),
    'screen-signature': showCooperationSignature,
    'screen-intro': () => {}
  })[SCREENS.find((id) => !byId(id).classList.contains('hidden'))]();
  quietRender = false;

  if (byId('help-modal').open) showHelp();
  if (byId('privacy-modal').open) showPrivacy();
}

// The icon of the browser tab: two buttons lighting up in turn, once a second, only while the page is visible.
(function blinkFavicon() {
  const favicon = byId('dynamic-favicon');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const draw = (red, blue) => 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#121a29"/><circle cx="21" cy="32" r="11.5" fill="${red}"/><circle cx="43" cy="32" r="11.5" fill="${blue}"/></svg>`);
  const frames = [draw('#f4565d', '#2a477f'), draw('#7c3038', '#5b95ff')];
  let i = 0, timer = null;
  const run = () => {
    clearInterval(timer);
    if (!document.hidden) timer = setInterval(() => { favicon.href = frames[i ^= 1]; }, 1000);
  };
  document.addEventListener('visibilitychange', run);
  run();
})();

// ───────────────────────────────────────────────
// ACTIONS: the markup only names an action (data-act="playAgain"), one listener runs it.
// There are no inline handlers, so _headers can allow scripts from the page's own files only.
// ───────────────────────────────────────────────

const ACTIONS = {
  chooseLang: (el) => chooseLang(el.dataset.arg),
  pressChoice: (el) => pressChoice(el, el.dataset.arg),
  showScenario: (el) => showScenario(el.dataset.arg),
  showEssay: (el) => showEssay(el.dataset.arg),
  handleScenarioVote: (el) => handleScenarioVote(el.dataset.arg, el.dataset.kind),
  shareDilemma: (el) => shareDilemma(el),
  copyShareLink: (el) => copyShareLink(el),
  showPrivacy: (el, e) => showPrivacy(e)
};
for (const fn of [
  acceptPrivacy, closeEaster, closeHelp, closePrivacy, downloadPersonalityImage, goToScenarios, playAgain,
  showCooperationSignature, showEssays, showHelp, showPersonality, showQuestions, showReality, showScenarios,
  skipToEssays, toggleMap, toggleSound, toggleTheme
]) ACTIONS[fn.name] = () => fn();

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled && Object.hasOwn(ACTIONS, el.dataset.act)) ACTIONS[el.dataset.act](el, e);
});

// A click next to a window closes it.
for (const [id, close] of [['privacy-modal', closePrivacy], ['help-modal', closeHelp], ['easter-modal', closeEaster]]) {
  byId(id).addEventListener('click', (e) => { if (e.target === e.currentTarget) close(); });
}

// ───────────────────────────────────────────────
// START
// ───────────────────────────────────────────────

(function start() {
  const saved = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };

  // Voter identity and the vote this device has already cast
  voterId = getOrCreateVoterId();
  const storedChoice = saved(FIRST_CHOICE_KEY);
  firstChoice = storedChoice === 'red' || storedChoice === 'blue' ? storedChoice : null;
  loadScenarioVotes();
  try { soundEnabled = localStorage.getItem(SOUND_ENABLED_KEY) !== '0'; } catch (e) { soundEnabled = true; }

  // A reload always begins at the game, so the current entry of the history says the same
  try { history.replaceState({ s: 'game' }, ''); } catch (e) { /* e.g. inside a sandboxed frame */ }

  // On a wide screen the world map is open from the beginning
  if (matchMedia('(min-width: 900px)').matches) {
    mapVisible = true;
    byId('map-container').classList.remove('hidden');
  }
  matchMedia('(min-width: 700px)').addEventListener('change', () => { if (mapVisible) renderMap(); });

  // Language: ?lang= in the address, then the player's own choice, then the browser
  const known = (code) => (['en', 'pl', 'fr'].includes(code) ? code : '');
  setLang(known(new URLSearchParams(location.search).get('lang')) || known(saved(LANG_KEY))
    || known((navigator.language || '').toLowerCase().slice(0, 2)) || 'en');

  fetchGlobalStats();
  easterCheckNightTime();
  if (firstChoice) showLiveStatus(t().liveAlreadyVoted, 'success');
  if (shouldShowPrivacyBanner()) showPrivacyBanner();
})();
