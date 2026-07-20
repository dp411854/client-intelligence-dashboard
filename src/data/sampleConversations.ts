export interface SampleConversation {
  title: string;
  description: string;
  transcript: string;
}

export const sampleConversations: SampleConversation[] = [
  {
    title: "Client A: Stressed & Sleep Deprived (Default)",
    description: "Highly stressed working professional experiencing sleep issues, skipping workouts, but maintaining moderate nutrition.",
    transcript: `Coach: Good morning! How was your week? Let's do our weekly check-in.
Client: Hey Coach! Pretty busy, honestly. I skipped two workouts because of work deadlines.
Coach: I understand. Work can be demanding. Let's look at the workouts you did complete. How was your exercise consistency otherwise?
Client: I only did 2 workouts this week instead of my target of 4. Consistency was pretty poor. My average steps were around 4,500 per day because of sitting at my desk all day.
Coach: Okay, 2 workouts is still better than zero. Let's get that step count up next week. How was your sleep?
Client: Sleep was awful. I slept only around five hours for three nights due to stress, and maybe six hours on other nights. I feel exhausted.
Coach: That explains the fatigue. High stress from work and low sleep is a tough combination. Are you experiencing any symptoms?
Client: Yeah, I've had mild headaches in the afternoon, probably from stress and dehydration.
Coach: That makes sense. Let's talk about hydration. What was your average water intake?
Client: Water intake was around 1.5 liters daily. I know my goal is 2.5 liters, so I'm definitely below target.
Coach: Let's focus on small increases. How about nutrition? Did you manage to stick to your meal plan?
Client: Mostly home-cooked food during the week, which was good, but I got overwhelmed and ordered greasy pizza twice when working late.
Coach: Home-cooked food for most days is excellent! Ordered meals happen when stress is high. Let's discuss stress directly. How would you rate your stress on a scale of 1 to 10?
Client: High because of deadlines. I'd say an 8 or 9 out of 10. My mood has been pretty irritable and my mental wellbeing feels drained.
Coach: Thank you for sharing. We will adjust our plan. How are you feeling about your motivation for next week?
Client: I want to get back on track, but I feel so tired. My motivation is medium. I am responsive to your messages but struggling with execution.
Coach: We will focus on recovery and stress management first. We'll outline some simple pending actions. Let's do this together!`
  },
  {
    title: "Client B: Highly Compliant & High Performance",
    description: "An elite fitness client showing excellent compliance in workouts, sleep, and nutrition, but with high stress due to competition prep.",
    transcript: `Coach: Welcome back! Ready to review your high-performance week?
Client: Hey Coach! Yes, absolutely. I smashed my goals this week.
Coach: That's amazing to hear! Let's go through the details. Tell me about your exercise and workouts.
Client: I completed all 5 scheduled strength sessions, and my daily steps averaged 12,500. Consistency was 100%. Coach confirmed my weight reduced by 2 kg this week.
Coach: Incredible progress! That 2 kg drop is confirmed on the tracking sheet. What about nutrition?
Client: Followed the meal plan perfectly for 6 days. Clean eating. I had one small cheat meal on Saturday evening, but kept it within my macronutrient bounds. I'd rate my nutrition adherence as Excellent.
Coach: Outstanding adherence! How was your sleep? We increased your target to 8 hours.
Client: Sleep was good. I averaged 7.5 hours of sleep per night. The quality felt deep and restful, no real issues. I feel very recovered.
Coach: Perfect. Recovery is key for muscle synthesis. How was your hydration?
Client: I drank exactly 3 liters of water daily. Hit my goal every single day.
Coach: Solid hydration. How are your stress levels and general wellbeing?
Client: My physical stress is high from training intensity, maybe a 4 out of 10, but mentally I feel very focused. No symptoms of injury or fatigue. Mood is energetic!
Coach: Excellent. Your engagement continues to be super high. Let's prep for next week's peak phase.`
  },
  {
    title: "Client C: Minimal Discussion (Missing Metrics)",
    description: "A very brief conversation that leaves many key metrics undiscussed. Tests how the AI handles missing information.",
    transcript: `Coach: Hi! Let's do a quick check-in for this week.
Client: Hey Coach. Sorry, I've had a crazy week. I was traveling for a family emergency.
Coach: I'm sorry to hear about the emergency. Don't worry about the plan too much, family comes first. Did you manage any activity?
Client: No exercise at all, stayed in hotel rooms. I didn't track steps either.
Coach: That's completely fine. How are you feeling overall?
Client: Just highly stressed about the family situation.
Coach: I hear you. We can pause active targets. Let's talk next week when you're back home. Take care!
Client: Thanks coach, talk then.`
  }
];
