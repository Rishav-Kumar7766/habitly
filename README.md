HABITLY - CODGEN WEEK 2 (ENHANCED VISUALS)

FILES
- index.html: app structure and page metadata
- style.css: responsive layout and visual styling
- script.js: add, complete/undo, delete, validation, LocalStorage and India-focused daily thoughts
- assets/: Habitly logo mark and eight matching 3D habit icons (WebP)

IMPORTANT
Keep index.html, style.css, script.js and the assets folder together. Do not rename the assets folder.
The LocalStorage key remains habitly-week2-habits, so existing Week 2 saved habits are preserved in the same browser. Emoji values remain in the data array; 3D images are used for visual display.

RUN
Open index.html in Chrome, or open this folder in VS Code and use Live Server.

TEST
1. Add a new habit with a selected 3D icon.
2. Complete it, then undo it.
3. Delete a habit and confirm the dialog.
4. Refresh the page and check that the remaining data is still saved.
5. Turn the browser Network setting Offline and refresh to check the fallback quote.
6. Check Responsive sizes 360x800, 768x1024 and 1280x800.

DAILY INDIAN THOUGHTS
- The app contains 365 original short reflections inspired by 18 well-known Indian thinkers, reformers, scientists and athletes.
- These are not presented as verbatim quotations. The card labels each personality as "Inspired by" to avoid false attribution.
- A fixed date anchor selects one thought per local calendar day. Refreshing the page does not change the thought; the next date advances to the next thought.
- The Week 2 quote API is still requested and its response is validated for the task's fetch/error-handling requirement. Random API text is not displayed because it may be from a non-Indian author. If the request fails, the local Indian thought remains visible with an offline note.
- The 365-entry set includes original reflections inspired by Swami Vivekananda, Dr. A. P. J. Abdul Kalam, Mahatma Gandhi, Rabindranath Tagore, Dr. B. R. Ambedkar, Savitribai Phule, Subhas Chandra Bose, Sardar Vallabhbhai Patel, Chanakya, Gautama Buddha, Guru Nanak, Kabir, Rani Lakshmibai, Jawaharlal Nehru, C. V. Raman, Srinivasa Ramanujan, Verghese Kurien and Milkha Singh.
