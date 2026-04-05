# Produce Lesson

Takes a finished, QA-approved lesson markdown file and prepares it for publication.

Tell me which lesson file to process (e.g. "produce lesson 1" or give me the file path).

I will:

1. **Extract all Mermaid diagrams** — find every ```mermaid code block, save each as a numbered `.mmd` file, and output the `mmdc` render command for each:
   ```bash
   mmdc -i lesson-01-diagram-01.mmd -o lesson-01-diagram-01.png -t dark -b transparent -w 1200
   ```

2. **Generate a vhs tape script** — find every shell command in the Build It steps and write a `.tape` file that captures each step as a terminal screenshot:
   ```
   Output lesson-01-terminal-01.png
   Set Shell "zsh"
   Set FontSize 14
   Set Width 1200
   Set Height 400
   Set Theme "Catppuccin Mocha"
   Set Padding 24
   # [each command from Build It, with Sleep 500ms between steps]
   ```

3. **Add frontmatter** — if the lesson file doesn't have frontmatter, add it:
   ```yaml
   ---
   title: "[lesson title]"
   lesson: [number]
   section: [1, 2, or 3]
   tier: "[free | paid | enterprise]"
   time: "[X minutes]"
   description: "[one sentence — the student's problem this lesson solves]"
   artifact: "[name of the deliverable file or workflow]"
   ---
   ```

4. **Output a production checklist** for this specific lesson:
   - [ ] Diagrams rendered to PNG (`mmdc` commands above)
   - [ ] Terminal screenshots captured (`vhs` commands above)
   - [ ] Hero image exported from Figma (lesson number + title)
   - [ ] Frontmatter complete and accurate
   - [ ] Lesson file moved to `site/src/content/lessons/`
   - [ ] `COURSE_STATUS.md` updated to 🔄 In Review or ✅ Final
   - [ ] Download artifact file built and tested
   - [ ] Kit download form URL added to "Download Your Files" section

Output all of this as a single response I can copy and act on immediately.
