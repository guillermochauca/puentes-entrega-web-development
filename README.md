# Puentes de Aprendizaje

An English-language field guide to a fictional after-school nonprofit in Lima, Peru. Seven static pages present a reading kit, a buddy session and a shared-computer activity. No services, participants, partners or results are claimed.

## Open and review

1. Extract the entire ZIP. Open the top-level `index.html`, not the file inside a ZIP preview. Keep `assets/` beside the HTML files. No install, build command, login or server is needed.
2. Start on Home. Choose **Meet the activity** on the buddy card; the corresponding Programs panel opens. Follow **Try the mentoring interest** and use only invented details. Try **Stories** to hear the local WAV and read the same words underneath.
3. To reproduce a Pages-style subpath, put the extracted contents in a folder named `learning-bridges`. Serve its parent with any static HTTP server and open `/learning-bridges/index.html`. The three Google Fonts load online; the local illustrations, WAV, interactions and fallback fonts do not need an internet connection.

**Files:** seven `.html` files; `assets/` (shared CSS/JS, nine supplied JPEG images including the logo, and a synthesized WAV narration); [site map and wireframes](SITE_MAP_AND_WIREFRAMES.md); [three-speaker guide](PRESENTATION_GUIDE.md); [contributor verification notes](VERIFICATION.md). The private evaluation is intentionally outside this package.

## Package organization

This handoff ZIP places the shared stylesheet and JavaScript, illustrations, logo, and audio inside `assets/`, matching the paths used by the HTML pages. The two copies of `index.html` in the incoming archive were identical, so the package keeps one top-level `index.html`. Apple `__MACOSX` metadata files were omitted. The Stories WAV is a synthesized sample generated from the on-page fictional passage because it was referenced by the site but absent from the incoming ZIP.

## Why these choices

- **Reading practice.** The [Minedu release on ENLA 2025](https://www.gob.pe/institucion/minedu/noticias/1390772-enla-2025-se-mantienen-avances-en-lectura-y-matematica-con-mejoras-en-las-zonas-rurales) discusses participation and feedback in relation to learning. Instead of promising better scores, the buddy activity gives the learner a second turn to read and explain a line. The bird prediction is an original classroom exercise, not a Ministry lesson. The suggested [UMC results hub](https://umc.minedu.gob.pe/resultadosenla2025/) returned a certificate error during review; no figures were copied from it.
- **Access in Lima.** [INEI, household ICT, first quarter 2026](https://www.gob.pe/institucion/inei/informes-publicaciones/8304477-las-tecnologias-de-informacion-y-comunicacion-en-los-hogares-i-trimestre-2026) distinguishes household internet access from household computer ownership in Metropolitan Lima. A household measure does not tell us what a particular child has. That distinction informed the phone layout, shared-device review exercise and paper alternative. The site publishes no survey statistics.
- **Finding a next step.** [Room to Read](https://www.roomtoread.org/) separates “Our Work,” “About Us” and “Take Action.” Here, the content and actions are likewise separated: Programs explains the choices, and Get involved lets visitors try a choice. Its claims, imagery and donation flow are not used.
- **Color and type.** Ink green is the primary reading color, mint groups related material, clay marks sections and gold identifies the main action. Lora headings, DM Sans body text and Manrope navigation/labels load through the [Google Fonts CSS2 API](https://developers.google.com/fonts/docs/css2), with two local alternatives per stack. No font binaries are redistributed.

## Credits and limits

The project name, three program ideas, demo fields, example counts and P favicon come from the supplied classroom draft. The JPEG illustrations and logo were supplied with the group project. The river crossing is imagined, not a map or a claim about a particular neighborhood. The short bird passage and its transcript are part of the supplied prototype. The local PCM WAV is a synthesized sample generated from that passage; it is not a student recording, commercial music or testimonial. Report actual student contributions separately.

The form registers no one. It has no data endpoint, no named controls for serialization, no analytics and no storage calls. `method="dialog"`, disabled pre-init controls and a `form-action 'none'` content policy protect the non-submitting default. Its JS enables the demo only after installing the submit handler. Google Fonts may request public font files on page load, independently of form entries. Footer social links open platform home pages only.

## Publishing later, only after group approval

**Current state:** no repository or public URL has been confirmed; no deployment or Canvas submission was made. On a group member’s approved account:

1. Create or select the intended repository. Put the seven HTML files and `assets/` at the root of `main`. Upload the extracted files, not a ZIP file or a nested project folder. Keep the private evaluation off GitHub.
2. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then **main**, **/ (root)** and **Save**. See the [GitHub Pages publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Wait for deployment. Copy the URL GitHub actually displays. In a signed-out browser, open Home and follow every nav link; confirm images/audio, phone/tablet menu, program buttons, keyboard behavior and demo form. Check the Network and Console panels. Do not treat a local URL or predicted hostname as the submission URL.

## Course handoff, not a submission

The three live CSCY-2000 assignments showed **Wednesday, December 16, 2026 at 11:59 p.m.** when checked December 4. The linked requirements PDF still lists **Thursday, April 23, 2026 at 11:59 p.m.** Use the current Canvas date for planning; the group should confirm the discrepancy with the instructor.

| Canvas item | Requested submission | Current state |
|---|---|---|
| [Final Project File Submissions](https://suu.instructure.com/courses/1205945/assignments/18389950) | ZIP; HTML 30, CSS 30, JS 15 | Prepared locally; not submitted |
| [Final Project Github Pages Link](https://suu.instructure.com/courses/1205945/assignments/18389951) | Actual verified public website URL | Pending approved repository and deployment |
| [Final Project Presentation](https://suu.instructure.com/courses/1205945/assignments/18389952) | **Recording URL**, 5–8 minutes; visuals 10, delivery 10, walkthrough 5 | English guide prepared; group must record and verify viewing permissions |

**Separate and private:** each person should record only verifiable contributions. Follow the instructor’s process for emailing the group evaluation. Do not place it in the ZIP or repository. Nothing should be sent until the group approves it.
