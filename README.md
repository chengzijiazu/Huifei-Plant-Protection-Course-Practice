# Huifei Plant Protection Course Practice

Mobile-friendly practice site extracted from the public questionnaire page for `慧飞植保课程模拟试卷-23年`.

## Contents

- `index.html`: static mobile practice page
- `questions-data.js`: embedded question bank used by the page
- `questions.json`: structured source data
- `answer-key.json`: explanation-only learning data with official references
- `extract_wjx.js`: rebuilds question data from the questionnaire HTML
- `generate_explanations.js`: regenerates explanation data

## Local Preview

Open `index.html` directly in a browser.

## GitHub Pages

This repository includes a GitHub Actions workflow that deploys the static site to GitHub Pages on pushes to `main`.
