const questions = [
  {
    text: "ツヤ感は、好き?",
    lead: "仕上がりの印象で、似合うコスメの方向が変わるよ。",
    left: { label: "NO / さらっとした質感が好き", glow: 0, matte: 1 },
    right: { label: "YES / ツヤっぽくて、やわらかい雰囲気が好き", glow: 1, matte: 0 },
    small: true,
  },
  {
    text: "メイクは、\n時短でサッと派?",
    lead: "毎日使うなら、使いやすさも大事。",
    left: { label: "NO / じっくり仕上げたい", glow: 1, matte: 0 },
    right: { label: "YES / できるだけ時短がいい", glow: 0, matte: 1 },
    small: true,
  },
  {
    text: "持ち歩くなら、\nかわいさも大事?",
    lead: "ポーチを開くたびに、きゅんとするのがうれしい。",
    left: { label: "NO / 使いやすさを重視したい", glow: 0, matte: 1 },
    right: { label: "YES / かわいい見た目が好き", glow: 1, matte: 0 },
    small: true,
  },
];

const resultCopy = {
  glow: {
    title: "あなたにいちばん推したいのは、\nこのうるツヤコスメ。",
    text: "やわらかい印象と、きらっとした可愛さが似合うあなたへ。広告として見ても、商品の魅力がひと目で伝わる1本です。",
    highlight: "うるツヤ仕上げで、印象まで明るく見せる",
    highlightText: "診断結果と相性のいい“主役級”アイテムとして、今の気分にぴったりなコスメを前面に出しています。",
    productName: "うるツヤ リップティント",
    productDesc: "ぽっと色づく発色と、みずみずしいツヤ感がポイント。ひと塗りで“かわいい”をつくる定番アイテム。",
    productImage: "./cosmetics-glow-product.png",
    productLink: "https://example.com/cosme-glow",
    points: ["高発色で顔色がパッと明るい", "みずみずしいツヤが長く続く", "持ち歩きやすくて毎日使いやすい"],
  },
  matte: {
    title: "あなたにいちばん推したいのは、\nこのさらふわコスメ。",
    text: "すっきりした印象と、毎日使いやすい実用感を重視するあなたへ。落ち着いたのにちゃんと映える、頼れる1本です。",
    highlight: "さらっと仕上がって、きれい見えがすぐ完成",
    highlightText: "広告として見ても、実用性と見た目の両方をしっかり押し出せるようにしています。",
    productName: "ふわマット フェイスパウダー",
    productDesc: "さらっと仕上がる質感で、やさしい雰囲気をつくるアイテム。朝のメイクを時短で整えたい人にもおすすめ。",
    productImage: "./cosmetics-matte-product.png",
    productLink: "https://example.com/cosme-matte",
    points: ["テカりをおさえてきれい見え", "毎日使いやすい軽い仕上がり", "シーンを選ばず合わせやすい"],
  },
  tie: {
    title: "あなたにいちばん推したいのは、この気分で選べるコスメ。",
    text: "ツヤもマットもどちらも似合うあなたへ。1つで印象を変えられるから、広告としても“選べる楽しさ”が伝わります。",
    highlight: "その日の気分で、仕上がりを切り替えられる",
    highlightText: "選択式広告の強みをいかして、商品そのものが“選ぶ楽しさ”を持つ見せ方にしています。",
    productName: "きらふわ ビューティーセット",
    productDesc: "ツヤもマットも楽しめる、気分で選べるミックスセット。ひとつで印象チェンジできるのが魅力。",
    productImage: "./cosmetics-tie-product.png",
    productLink: "https://example.com/cosme-set",
    points: ["気分に合わせて使い分けできる", "1つで印象チェンジが楽しめる", "はじめてでも選びやすい"],
  },
};

const questionText = document.getElementById("questionText");
const leadText = document.getElementById("leadText");
const leftChoice = document.getElementById("leftChoice");
const rightChoice = document.getElementById("rightChoice");
const progressText = document.getElementById("progressText");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const resetBtn = document.getElementById("resetBtn");
const resultTitle = document.getElementById("resultTitle");
const resultText = document.getElementById("resultText");
const resultHighlight = document.getElementById("resultHighlight");
const resultHighlightText = document.getElementById("resultHighlightText");
const productImage = document.getElementById("productImage");
const productName = document.getElementById("productName");
const productDesc = document.getElementById("productDesc");
const productLink = document.getElementById("productLink");
const sellPoint1 = document.getElementById("sellPoint1");
const sellPoint2 = document.getElementById("sellPoint2");
const sellPoint3 = document.getElementById("sellPoint3");
const glowScoreEl = document.getElementById("glowScore").querySelector("strong");
const matteScoreEl = document.getElementById("matteScore").querySelector("strong");

let step = 0;
let scores = { glow: 0, matte: 0 };

function renderQuestion() {
  const current = questions[step];
  questionText.textContent = current.text;
  questionText.classList.toggle("question-small", Boolean(current.small));
  leadText.textContent = current.lead;
  leftChoice.querySelector(".choice-text").textContent = current.left.label;
  rightChoice.querySelector(".choice-text").textContent = current.right.label;
  progressText.textContent = `${step + 1} / ${questions.length}`;
}

function setResultVisible(isVisible) {
  resultScreen.setAttribute("aria-hidden", String(!isVisible));
  document.querySelector(".phone").classList.toggle("show-result", isVisible);
}

function renderResult() {
  glowScoreEl.textContent = scores.glow;
  matteScoreEl.textContent = scores.matte;

  if (step < questions.length) {
    resultTitle.textContent = "質問に答えると、ぴったりの1本が見えてくる";
    resultText.textContent = "左か右を選ぶたびに、あなたに合うコスメの方向が少しずつはっきりするよ。";
    return;
  }

  const winner = scores.glow > scores.matte ? "glow" : scores.matte > scores.glow ? "matte" : "tie";
  const copy = resultCopy[winner];
  resultTitle.textContent = copy.title;
  resultText.textContent = copy.text;
  resultHighlight.textContent = copy.highlight;
  resultHighlightText.textContent = copy.highlightText;
  productImage.src = copy.productImage;
  productImage.alt = copy.productName;
  productName.textContent = copy.productName;
  productDesc.textContent = copy.productDesc;
  productLink.href = copy.productLink;
  [sellPoint1.textContent, sellPoint2.textContent, sellPoint3.textContent] = copy.points;
  questionText.textContent = "あなたに合うコスメの雰囲気をおすすめしました。";
  leadText.textContent = "もう一度やると、質問の流れを最初から見直せます。";
  leftChoice.querySelector(".choice-text").textContent = "NO / もう一度やる";
  rightChoice.querySelector(".choice-text").textContent = "YES / もう一度やる";
  progressText.textContent = "完了";
}

function answer(side) {
  if (step >= questions.length) {
    reset();
    return;
  }

  scores.glow += questions[step][side].glow;
  scores.matte += questions[step][side].matte;
  step += 1;

  if (step < questions.length) {
    renderQuestion();
    renderResult();
    return;
  }

  setResultVisible(true);
  quizScreen.style.pointerEvents = "none";
  renderResult();
}

function reset() {
  step = 0;
  scores = { glow: 0, matte: 0 };
  setResultVisible(false);
  quizScreen.style.pointerEvents = "auto";
  renderQuestion();
  renderResult();
}

leftChoice.addEventListener("click", () => answer("left"));
rightChoice.addEventListener("click", () => answer("right"));
resetBtn.addEventListener("click", reset);

renderQuestion();
renderResult();
