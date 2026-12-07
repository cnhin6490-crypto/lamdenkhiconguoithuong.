# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Young Grade 12 students studying Biology, created and shared by their teacher (`giáo viên`) for seasonal exam preparation on both mobile phones and desktop browsers.

## Product Purpose

Help students review Grade 12 Biology through a warm, encouraging Christmas-themed practice and mock-exam web app (`Đề đóm Giáng Sinh - Học vui nha`) that keeps study sessions engaging without login friction.

## Positioning

Pairs 105 curriculum-aligned Grade 12 Biology questions (across 6 lessons and 3 exam formats: MCQ, True/False, and Short Answer) with a cozy Liquid Glass interface, an interactive Dynamic Island music/settings/study hub, 3D parallax snowy mountains, flying Santa gift drops, and GSAP + Lenis smooth motion.

## Operating Context

- Students launch directly into the home menu with no accounts, selecting full lessons, timed mock exams (`Thi thử`), a 10-question quick warmup, or wrong-answer review (`Ôn lại câu làm sai`).
- Progress, answers, theme, and player preferences persist locally in `localStorage`.
- Built-in background music (14 local MP3 tracks) and ambient fireplace audio run directly from the Dynamic Island without interrupting reading.
- Both mobile phones and desktop browsers are active study environments; floating controls (like Dynamic Island auto-minimizing on mobile/scroll) yield space to question reading.

## Capabilities and Constraints

- Static HTML/CSS/vanilla JS (`index.html`, `styles.css`, `app.js`, `questions-data.js`) served by Express (`server.js`), using Tailwind CSS CDN, Liquid Glass CSS, local GSAP, and local Lenis.
- Physics (`Vật lý`) and Informatics (`Tin học`) subject cards are intentionally kept as placeholders (`Sẽ cập nhật nếu có nội dung`) for potential future expansion.
- Primary device priority (`mobile` vs `desktop`) is kept open so both phone and desktop views remain equally responsive.
- No top progress bar, no daily goal tracker, and no `"THPT 2025"` label in the study UI.

## Brand Commitments

- Brand title: `🎄 Đề đóm Giáng Sinh - Học vui nha` (footer credit: `Yuki 🎄`).
- Preserve verbatim all original Vietnamese greetings (`ORIGINAL_GREETINGS`), right/wrong popups (`RIGHT_MESSAGES`, `WRONG_MESSAGES` including `"Đồ ngốc này! 💗"`), completion modal wording (`"Giỏi quá!"`, `"Noel này chắc chắn điểm cao nha ❄️"`), and all 105 questions and inline SVG diagrams in `questions-data.js`.

## Evidence on Hand

- `questions-data.js`: 6 Biology lessons (`LESSONS`), 3 exam question parts (`PARTS`), and 105 questions (`QUESTIONS`) with explanations and inline SVG diagrams.
- Local MP3 playlist (14 files in project root) and local Christmas artwork in `src/assets/images/`.
- Do not fabricate Physics/Informatics content, extra quiz items, testimonials, or usage claims.

## Product Principles

- Keep the teacher-to-student encouragement playful, warm, and intact across all popups and gift drops.
- Protect study readability: ambient motion and floating controls never block question text or answer controls.
- Keep zero-friction instant access with local persistence and `prefers-reduced-motion` support.
- Preserve responsive parity across phones and desktop screens.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion: reduce` across CSS transitions, Snow canvas, Santa gift drops, GSAP animations, and Lenis scrolling.
- Maintain `2px solid #0A84FF` keyboard focus outlines and keyboard shortcuts (`A/B/C/D`, `←/→`, `Esc`).
