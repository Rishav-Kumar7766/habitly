HABITLY - CODGEN FRONTEND DEVELOPMENT INTERNSHIP (WEEK 3)

WEEK 3 FEATURES
- A streak counter on every habit card, showing consecutive completed days.
- calculateStreak(completedDates) returns the current streak as a number.
- If a habit is not complete today, the streak is counted back from yesterday.
- A seven-day bar chart shows the percentage of habits completed on each day, labels every day, and highlights today.
- Live summary statistics show Best Streak (the highest current streak across all habits) and This Week (completion rate over the last seven days).
- Done Today remains live from Week 2.
- Filters: All, Done today and Pending. The selected filter stays active after adding, completing, undoing or deleting a habit.
- Empty-state handling: with no habits, summary values and all chart bars show zero without division by zero.

WEEK 2 FEATURES PRESERVED
- Add habits and choose the matching 3D icon.
- Complete today and undo completion.
- Delete a habit after confirmation.
- LocalStorage persistence using the unchanged key: habitly-week2-habits.
- Date-selected daily Indian thoughts and the Week 2 quote API request/fallback behavior.
- Existing Habitly logo and 3D icon assets.

FILES
- index.html: app structure, summary cards, seven-day chart and filter buttons.
- style.css: responsive layout, chart bars, today highlight, active filter states and habit cards.
- script.js: date helper, current streak function, best-current-streak summary, weekly completion calculation, chart rendering and filters.
- test.js: automated Week 2 regression and Week 3 feature tests.
- assets/: Habitly logo and 3D habit icons (WebP).

RUN LOCALLY
1. Keep index.html, style.css, script.js and the assets folder together.
2. Open the folder in VS Code and run it with Live Server, or open index.html in Chrome.
3. Run `npm test` from this folder to execute the automated tests.

TEST CHECKLIST
1. Complete a habit today and verify its streak increments.
2. Leave today pending when yesterday was completed and verify the streak remains visible.
3. Add a gap between completed dates and verify the streak resets to zero.
4. Check that the chart shows the last seven days, percentages, day labels and a highlight on today.
5. Complete/undo habits and verify Done Today, Best Streak, This Week and chart update immediately.
6. Select each filter, then add, complete, undo and delete habits. The selected filter must remain active.
7. Delete all habits and verify all summary stats and chart values show zero without errors.
8. Refresh and verify saved habit data remains present.
9. Deploy to GitHub Pages, open the live link in an incognito window and repeat the key interactions.
10. Share a screenshot of the weekly chart on LinkedIn and tag the official CodGen company page.

SUBMISSION
Submit both links in the CodGen Week 3 submission form:
https://forms.gle/19W5JnHYqde8jgJr6

GitHub repository:
https://github.com/Rishav-Kumar7766/habitly

GitHub Pages:
https://rishav-kumar7766.github.io/habitly/

The CodGen brief lists 5 December 2026 as the deadline.
