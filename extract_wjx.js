const fs = require("fs");
const path = require("path");

const inputPath = path.join(process.cwd(), "wjx_page.html");
const outputJsonPath = path.join(process.cwd(), "questions.json");
const outputJsPath = path.join(process.cwd(), "questions-data.js");
const answerKeyPath = path.join(process.cwd(), "answer-key.json");
const answerKeyTemplatePath = path.join(process.cwd(), "answer-key.template.json");

const raw = fs.readFileSync(inputPath, "utf8");

function stripTags(value) {
  return value.replace(/<[^>]+>/g, "");
}

function decodeHtml(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCharCode(parseInt(code, 16))
    )
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function cleanText(value) {
  return decodeHtml(stripTags(value))
    .replace(/\s+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim();
}

function loadAnswerKeyMap() {
  if (!fs.existsSync(answerKeyPath)) {
    return {
      byId: new Map(),
      byNumber: new Map(),
      byPrompt: new Map(),
    };
  }

  const parsed = JSON.parse(fs.readFileSync(answerKeyPath, "utf8"));
  const rows = Array.isArray(parsed)
    ? parsed
      : Array.isArray(parsed.questions)
        ? parsed.questions
        : [];

  const normalize = (row) => ({
    correctOptionKey: row.correctOptionKey || null,
    explanation: row.explanation || "",
    references: Array.isArray(row.references) ? row.references : [],
  });

  const byId = new Map();
  const byNumber = new Map();
  const byPrompt = new Map();

  for (const row of rows) {
    const value = normalize(row);
    if (row.questionId) {
      byId.set(String(row.questionId), value);
    }
    if (row.number !== undefined && row.number !== null && row.number !== "") {
      byNumber.set(String(row.number), value);
    }
    if (row.prompt) {
      byPrompt.set(cleanText(String(row.prompt)), value);
    }
  }

  return { byId, byNumber, byPrompt };
}

const answerKeyMap = loadAnswerKeyMap();

const questionBlockRegex =
  /<div class='field ui-field-contain'[^>]*?topic='(\d+)'[^>]*?type='3'>([\s\S]*?)<div class='errorMessage'><\/div><\/div>/g;

const questions = [];
let blockMatch;

while ((blockMatch = questionBlockRegex.exec(raw)) !== null) {
  const [, topicId, block] = blockMatch;
  const numberMatch = block.match(/<div class='topicnumber'>(\d+)\.<\/div>/);
  const promptMatch = block.match(/<div class='topichtml'>([\s\S]*?)<\/div><\/div>/);
  const inputNameMatch = block.match(/name='(q\d+)'/);

  if (!numberMatch || !promptMatch || !inputNameMatch) {
    continue;
  }

  const optionRegex =
    /<input type='radio' value='([^']+)'[^>]*?id='([^']+)'[^>]*?name='[^']+'[^>]*\/><a[^>]*><\/a><\/span><div class='label'[^>]*>([\s\S]*?)<\/div>/g;

  const options = [];
  let optionMatch;

  while ((optionMatch = optionRegex.exec(block)) !== null) {
    const [, value, inputId, labelHtml] = optionMatch;
    options.push({
      key: String.fromCharCode(65 + options.length),
      value,
      inputId,
      text: cleanText(labelHtml),
    });
  }

  const normalizedPrompt = cleanText(promptMatch[1]);
  const answerPatch =
    answerKeyMap.byId.get(inputNameMatch[1]) ||
    answerKeyMap.byNumber.get(String(Number(numberMatch[1]))) ||
    answerKeyMap.byPrompt.get(normalizedPrompt) ||
    {};

  questions.push({
    number: Number(numberMatch[1]),
    topicId: Number(topicId),
    questionId: inputNameMatch[1],
    type: "single-choice",
    prompt: normalizedPrompt,
    options,
    correctOptionKey: answerPatch.correctOptionKey || null,
    explanation: answerPatch.explanation || "",
    references: answerPatch.references || [],
  });
}

questions.sort((a, b) => a.number - b.number);

const payload = {
  title: "慧飞植保课程模拟试卷-23年",
  sourceUrl: "https://ks.wjx.top/vm/YhxLmZB.aspx",
  generatedAt: new Date().toISOString(),
  questionCount: questions.length,
  notes: [
    "题目与选项来自公开问卷页面源码提取。",
    "如存在 answer-key.json，将自动合并 correctOptionKey、explanation 与 references 字段。",
  ],
  questions,
};

const answerKeyTemplate = {
  title: payload.title,
  generatedAt: payload.generatedAt,
  notes: [
    "复制本文件为 answer-key.json 后填写。",
    "可按 questionId 或 number 匹配题目。",
  ],
  questions: questions.map((question) => ({
    questionId: question.questionId,
    number: question.number,
    prompt: question.prompt,
    correctOptionKey: question.correctOptionKey || "",
    explanation: question.explanation || "",
    references: question.references || [],
  })),
};

fs.writeFileSync(outputJsonPath, JSON.stringify(payload, null, 2), "utf8");
fs.writeFileSync(
  outputJsPath,
  `window.QUIZ_DATA = ${JSON.stringify(payload, null, 2)};\n`,
  "utf8"
);
fs.writeFileSync(
  answerKeyTemplatePath,
  JSON.stringify(answerKeyTemplate, null, 2),
  "utf8"
);

console.log(`Extracted ${questions.length} questions.`);
