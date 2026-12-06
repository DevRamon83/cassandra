export const standings = {
  questions: [
    "When are the standings updated?",
    "Will you be adding more leagues?",
    "Do match scores update in real time?",
    "Where can I find top scorers and cards data?",
    "Where can I find stats on xG and ball possession?",
  ],
  answers: [
    "Standings and match results are updated every week, once all matches across all leagues have wrapped up.",
    "No, we have no plans to add new leagues in the near future.",
    "No, match scores do not update in real time.",
    "On another website—there are plenty out there, just pick one at random, any of them will do.",
    "On Opta—pay for an account and you'll get access to all the stats you want.",
  ],
};

export const stats = {
  questions: [
    "What are anomalies?",
    "What are anomalies for?",
    "How do I filter prediction stats by signal?",
    "When do you update the stats?",
    "Where do you get your stats from?",
  ],
  answers: [
    "Anomalies highlight rounds where almost every game (within a certain margin of tolerance) ended with the same outcome—for example, all Over, or all except one or two.",
    "Anomalies help you spot whether a specific league tends to produce a lot of goals or very few—in short, they act as a potential fingerprint for a given league.",
    "Prediction stats aren't grouped by signal, but you can filter by signal directly in the matchday predictions list.",
    "Stats are updated alongside the league standings, so they're always up to date with the latest matchday played.",
    "We generate them ourselves based on the data we track for each league.",
  ],
};

export const predictions = {
  questions: [
    "What are signals?",
    "What do the signal icons mean?",
    "Which predictions are the most reliable?",
    "What guarantee do I have of winning with your predictions?",
    "How does your algorithm work?",
  ],
  answers: [
    "Ah, that's a tough one. How can we explain it to you? Let's see… I don't think we're going to 😂",
    "The icons don't mean anything—we picked them at random. You've probably already noticed (or you soon will) that the accuracy rate varies quite a bit from signal to signal; try not to pay too much attention to it 😂",
    "The ones that win. Keep in mind, though, that just because a signal hit last week doesn't mean it'll hit this week—so to answer your question, the most reliable predictions are the ones for matches that have already been played.",
    "None. You never have any guarantee of winning, and if you think guarantees exist in this space, you'd better change your mind—and pretty quickly, if you'll take a piece of advice.",
    "Honestly? We first hired five math PhDs from Harvard, and they hit a 30% win rate. So we fired them, kidnapped Paul the Octopus, and put him in charge of the picks instead. He costs us way more in fresh tuna than the PhDs did in salaries, but his track record speaks for itself. 🐙 rules!",
  ],
};

export const bets = {
  questions: [
    "How do you calculate a bet's risk level?",
    "What is a Smart Tip?",
    "What are Cassandra's Bets?",
    "What guarantee do I have of winning if I copy-bet your picks?",
    "How do I choose my bookmaker?",
  ],
  answers: [
    "It's a standard mathematical formula used across the industry to calculate the overall risk of a bet based on the odds of each individual selection.",
    "A Smart Tip is a suggestion we give users who try to place a very high-risk bet, aimed at helping them dial that risk down a bit.",
    "They're a curated selection of the predictions generated for the current matchday—essentially, the picks we consider the most reliable.",
    "None. There are no guarantees of winning. Let's be real: betting across an entire season and finishing in profit at the end of the year is nearly impossible, so the goal of our system bets is to help you protect your bankroll as much as possible. In other words, ending the season with a decent chunk of your starting budget still intact should already be considered a win in itself.",
    "At random—one is as good as another, and there's no real difference between them as long as they operate legally in your country. Just try to avoid the guy sitting at the end of the bar writing bets down in a little notebook 😂.",
  ],
};

export const strategy = {
  questions: [
    "Is there a strategy that guarantees I'll win?",
    "What kind of strategy should I use to lower my risk?",
    "What is your goal with Cassandra's Bets?",
    "How should I manage my stakes?",
    "What strategy do you follow for Cassandra's Bets?",
  ],
  answers: [
    "There is no strategy that guarantees you'll win, but paradoxically, there is a very solid one to limit your losses. If your budget allows you to bet €10 a week, stake €7 instead and only increase your stake when you win—and only for as long as you can cover it with your winnings—then drop back down to €7. By the end of the season, you'll have saved 30% of your budget: a small victory right in the bookmaker's face.",
    "The best thing you can do is trust our risk banner and consistently build bets with a low risk level. Just to give you an example: a three-fold accumulator with average odds of 1.30 produces total odds above 2.00 and statistically has just under a 40% chance of winning. Even if you only placed bets like that, you'd still end the year down—but you'd manage to preserve a significant chunk of your budget.",
    "The point of copy-betting isn't to let you win every single week—it's a selection of what we consider the week's most reliable predictions, which is actually why the risk banner often ends up showing high risk due to how many matches are inside.",
    "Our advice is to always stake a little less than what your weekly budget allows, and only raise your stake when you're playing with winnings.",
    "If Paul the Octopus eats the tuna, we skip it; if he eats the scallop, we add it. 🐙 rules!",
  ],
};

export const addiction = {
  questions: [
    "How do I know if I have a gambling problem?",
    "Is there a limit to how many bets I should place per week?",
    "Who do I reach out to if I realize I need help?",
    "How does this site help reduce the risk of gambling addiction?",
    "I know I have a gambling problem and I can't stop—what should I do?",
  ],
  answers: [
    "Honestly, we can't give you a definitive answer because we don't think one exists. What we can tell you is this: if gambling starts creeping into your life—if it causes problems at work or with your family, makes it hard to cover your expenses, or leads to even a single argument with someone you love—that's not okay for you, and you should stop playing immediately.",
    "We don't think there's a limit to the number of bets, but we do think there's a limit to how much you stake. If your budget is set rationally so that it never causes you problems, there's not much difference between placing one €10 bet a week or five €2 bets. Many people may potentially be predisposed to a gambling issue, yet sticking strictly to a harmless budget prevents them from ever developing a real disorder. It's a bit like alcohol: plenty of people know they could be at risk of alcoholism, so they make a conscious effort never to overdo it. Of course, neither gambling nor drinking is a healthy habit, but there is a massive difference between having an unhealthy vice and developing a full-blown addiction.",
    "We'd love to give you a direct contact, but it's impossible—as you know, we don't collect user data, so we don't even know where you live. Gambling addiction is widespread, though, so there are almost certainly professionals or support organizations in your city that can help. If you don't have access to any, do this instead: stop betting real money and use our bet tracker. It's living proof that you're never just 'one big hit away' from changing your life—once you stop putting real cash on the line, you'll see that every time you thought 'this is the one,' you were wrong.",
    "We use the exact same techniques as betting sites, just in reverse. Sportsbooks use a mix of colors, design, and copywriting to nudge people into taking higher risks and betting more and more; we use those very same tools with the opposite goal in mind. That's why you should log your bet first, check the odds second, and only place it at the very end.",
    "If you really can't find a professional or support group to help you deal with this, the very first thing you need to do is delete your account on whatever betting site you use. That alone won't stop you—you'll probably start walking into a local betting shop—but not having a sportsbook in your pocket 24/7 is already a step toward pushing back against the habit. The best move you can make, though, is to take yourself out of control of your money: hand your bank card over to your partner or a family member. Until you get this under control, the less cash you have in your hands, the better.",
  ],
};

export const legal = {
  questions: [
    "Where is your registered office located?",
    "Is this a real betting site?",
    "Who owns this website?",
    "What does it mean that this is a portfolio project?",
    "Where can I find more information about this site?",
  ],
  answers: [
    "In Narnia, at 10503 Flock of Hippos Street.",
    "No, it's a showcase project built for my portfolio.",
    "Paul the Octopus is legally registered as the CEO.",
    "It means I'm looking for a job.",
    "On my GitHub. And don't ask me what GitHub is—what are you even still doing here? If you ended up here by accident, move along; otherwise, call me and book an interview.",
  ],
};
