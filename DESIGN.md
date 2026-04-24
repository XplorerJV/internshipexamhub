# Design Brief — Internship & Online Examination Management System

## Purpose & Tone
Enterprise dashboard for student internship applications and MCQ exams. Professional, trustworthy, minimalist. Confidence and clarity drive every interaction.

## Palette — Light/Dark Modes

| Token           | Light               | Dark                |
| --------------- | ------------------- | ------------------- |
| Primary         | `0.35 0.14 264`     | `0.65 0.14 264`     |
| Success         | `0.62 0.17 142`     | `0.72 0.17 142`     |
| Warning/Accent  | `0.65 0.18 56`      | `0.72 0.18 56`      |
| Destructive     | `0.55 0.22 25`      | `0.65 0.19 22`      |
| Foreground      | `0.18 0 269`        | `0.93 0.01 269`     |
| Background      | `0.98 0 0`          | `0.12 0 269`        |
| Muted           | `0.92 0.02 269`     | `0.2 0.02 269`      |

## Typography
**Display:** Space Grotesk (geometric, modern, sidebar headers)  
**Body:** General Sans (neutral, legible, product text)  
**Mono:** JetBrains Mono (timers, data tables, code snippets)

## Structural Zones

| Zone            | Treatment                                    | Purpose                                  |
| --------------- | -------------------------------------------- | ---------------------------------------- |
| Header          | `bg-card` + `border-b`, breadcrumbs centered | Global navigation, app context           |
| Sidebar         | `bg-sidebar`, icon-label items, active state | Main navigation, role-specific menu      |
| Main Content    | `bg-background`, card-grid layout            | Internships, applications, exam portal   |
| Data Tables     | Striped rows, `bg-muted/20` alternates       | Student lists, results, audit logs       |
| Forms           | Minimal inputs, focus ring primary           | Login, registration, profile edit        |
| Modals          | `bg-popover` + `border`, shadow-elevated     | Exam questions, confirmation dialogs     |

## Component Patterns
- **Status badges:** Applied (pending), Accepted (success), Rejected (destructive), In Progress (warning)
- **Card headers:** Title + metadata (CGPA, deadline, slots)
- **Buttons:** Primary (submit), Secondary (cancel), Tertiary (links)
- **Inputs:** Focus ring on primary color, clear labels, helper text
- **Timers:** Mono font, large display, red when <5min remaining

## Motion & Animation
- Fade-in entrance animations (200ms)
- Slide-down menu appearance (200ms)
- Smooth button hover (300ms, cubic-bezier)
- No excessive animations — focus on feedback and clarity

## Spacing & Rhythm
- Base unit: 4px (sm/md/lg: 4/8/12px)
- Card padding: 16–24px
- Form field gap: 12px
- List item height: 44–48px

## Signature Detail
Exam timer display with countdown in large mono font and color-coded urgency (green → amber → red). Applications timeline showing status progression (submitted → reviewed → accepted/rejected).

## Constraints & Exclusions
- No full-page gradients
- No generic gradients on buttons
- No rainbow palettes
- Sidebar always visible on desktop, collapsible on mobile
- High contrast text (AA+ WCAG)
- Dark mode mirrors light mode's hierarchy, not inverted
