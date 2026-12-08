# Puentes de Aprendizaje | site map and wireframes

**Visitor question:** What could a learner actually do with a book, a buddy or a shared computer? Read down each mobile plan. In the desktop plans, `|` divides columns; each new line starts a row. The figures are illustrations, not photos of participants.

```text
Home: mission + program index
 ├─ About: who the project is for and how to listen first
 ├─ Programs: #books / #buddies / #digital
 │    ├─ #books → Stories: try the spoken activity → #books
 │    └─ #buddies or #digital → Get involved: try a local form
 ├─ Our approach: example targets, not outcomes → Stories
 ├─ Stories: sample reading and transcript
 ├─ Contact: discuss one activity with the presenters → Programs or form
 └─ Get involved: demonstrate a choice; no registration or message
```

**Shared frame:** skip link → brand and seven navigation links → unique page heading and main content → footer with project disclosure, project links and three clearly labeled demo social destinations. At small sizes the enhanced menu is a button; with JavaScript off, all links are shown.

### 1. Home · `index.html`
```
Phone:   [Mission + two routes] [Bridge illustration and caption]
         [Program index] [Kit] [Buddy] [Digital] [Kit illustration] [Prompt → Stories]
Desktop: [Mission + actions | Bridge illustration]
         [Index title | How to use it] [Kit | Buddy | Digital]
         [Content kit illustration | Try a prediction → Stories]
```
The cover names Lima and discloses the fiction. Each Grid card leads to a specific program fragment; the second illustration shows what a family would take home and counts as the non-hero content image.

### 2. About · `about.html`
```
Phone:   [Introduction] [Conversation illustration] [Listening questions] [Paper option] [What exists → Kit]
Desktop: [Introduction]
         [Conversation illustration | Questions, options, limits and kit link]
```
Give the reader an example of asking about languages, schedules and reading preferences before promising a service. The disclosure separates the prototype from partnerships.

### 3. Programs · `programs.html`
```
Phone:   [Intro] [Materials illustration] [Program list: Kit / Buddy / Digital] [Try form]
Desktop: [Intro]
         [Materials illustration | Three disclosure buttons with activity and next link; form route]
```
Each button expands its own description. Book leads to Stories; buddy and digital lead to the form. Following a Home card opens its matching activity. Without JS or in print all descriptions are available.

### 4. Our approach · `impact.html`
```
Phone:   [Intro] [Tally illustration] [How to read the plan] [Scrollable table] [Try prompt]
Desktop: [Intro]
         [Tally illustration | Planning question, captioned target table, guide and Stories link]
```
Each row pairs a proposed count with something it cannot answer alone. The scoped row/column headers and caption preserve context. On phones the table, not the document, scrolls sideways.

### 5. Stories · `stories.html`
```
Phone:   [Intro] [Bird illustration] [Instructions] [Local audio + voice credit] [Transcript] [Back to kit]
Desktop: [Intro]
         [Bird illustration | Listening exercise, controls, credit, transcript and kit link]
```
Play, pause and predict an ending. The transcript is always visible, even offline, with no audio required.

### 6. Get involved · `get-involved.html`
```
Phone:   [Demo disclosure] [Choice-card illustration + fictional example]
         [Form: 6 details] [4 interests] [Finish] [Status]
Desktop: [Demo disclosure]
         [Choice cards + example | Form: detail grid; checkboxes; finish button; status]
```
Two legends group six detail inputs and four optional interests. Labels indicate the three required details. Native validation comes first; a valid local action clears the form and announces completion. No-JS mode disables the form.

### 7. Contact · `contact.html`
```
Phone:   [Limits of contact] [Question-card illustration] [In-class prompt] [Form explanation] [Form / Programs]
Desktop: [Limits of contact]
         [Question-card illustration | In-class route, demo explanation and two next steps]
```
The real option is discussion with the presenters in class. The form and social links are demonstrations, not an inbox or official profiles.

**Viewport key:** below 40em the layout stacks. At 40em it adds paired columns where appropriate (Home cards: two). At 66em the full nav and three-card grid fit. At 90em gaps and column proportions change; the shell is capped at 80rem. Print returns to a light, single-column flow with all program text. See `VERIFICATION.md` for measured boundaries and test evidence.
