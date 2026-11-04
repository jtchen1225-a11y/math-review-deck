/* 澳門四校聯考 · 微積分測驗前練習 — 第二部分 定積分基礎計算、換元法與對稱區間性質 (選擇題 11~16) (支援原生 OMML) */
(function() {
  const DECK = window.DECK = window.DECK || [];
  DECK.push(
{
  "id": "prep-02",
  "ch": "第二部分 定積分計算與性質",
  "year": "測驗前練習",
  "paper": "微積分測驗複習",
  "title": "第二部分 定積分基礎計算、換元法與對稱區間性質 (選擇題 11~16)",
  "color": "#0284c7",
  "sections": [
    "題 11 · 多項式基本定積分計算",
    "題 12 · 分式與對數型定積分",
    "題 13 · 三角函數正弦定積分",
    "題 14 · 根式分數指數定積分",
    "題 15 · 定積分換元法與上下限同步變換",
    "題 16 · 對稱區間奇偶函數定積分性質"
  ],
  "slides": [
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 11",
      "topic": "多項式定積分 · 牛頓-萊布尼茲公式",
      "score": "2分",
      "q": "計算定積分：$$\\int_0^2 (3x^2 + 2x) \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $8$",
        "(B) $12$",
        "(C) $16$",
        "(D) $10$",
        "(E) $14$"
      ],
      "knowledge": {
        "formulas": [
          "\\int_a^b f(x) \\, dx = F(b) - F(a) = [F(x)]_a^b",
          "\\int (3x^2 + 2x) \\, dx = x^3 + x^2 + C"
        ],
        "points": [
          "<b>微積分基本定理</b>：定積分的值等於原函數在上限的值減去在下限的值。",
          "<b>下限為零簡化</b>：當下限為 0 且原函數為純多項式時，$F(0) = 0$，只需代入上限計算。"
        ],
        "pitfall": "代入上限 $2$ 時，計算 $2^3$ 不要誤算成 $6$（應為 $8$）。"
      },
      "solution": {
        "thinking": "先求出被積函數的原函數 $x^3 + x^2$，再代入上下限 $x=2$ 與 $x=0$ 相減。",
        "steps": [
          "求原函數：$\\int (3x^2 + 2x) \\, dx = x^3 + x^2$；",
          "代入上下限：$[x^3 + x^2]_0^2 = (2^3 + 2^2) - (0^3 + 0^2)$；",
          "計算數值：$(8 + 4) - 0 = 12$。"
        ],
        "ans": "(B)",
        "quickTip": "$2^3 + 2^2 = 8 + 4 = 12$，下限為 0 直接口算秒殺 (B)！",
        "latexAns": "12",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>12</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 12",
      "topic": "分式與對數型定積分 · 拆項計算",
      "score": "2分",
      "q": "計算定積分：$$\\int_1^2 \\left(x + \\frac{2}{x}\\right) dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $2 + 2\\ln 2$",
        "(B) $\\frac{3}{2} + 2\\ln 2$",
        "(C) $\\frac{3}{2} + \\ln 2$",
        "(D) $\\frac{1}{2}$",
        "(E) $\\frac{3}{2} + \\ln 4 + 1$"
      ],
      "knowledge": {
        "formulas": [
          "\\int \\left(x + \\frac{2}{x}\\right) dx = \\frac{x^2}{2} + 2\\ln x + C",
          "\\ln 1 = 0, \\quad \\ln 2 \\approx 0.693"
        ],
        "points": [
          "<b>原函數拆項</b>：$x$ 積分為 $\\frac{x^2}{2}$，$\\frac{2}{x}$ 積分為 $2\\ln x$。",
          "<b>上下限代入精確值</b>：代入 1 時，$\\ln 1 = 0$；代入 2 時產生 $2\\ln 2$。"
        ],
        "pitfall": "下限 1 代入多項式項得 $\\frac{1}{2}$，千萬不要漏減下限！"
      },
      "solution": {
        "thinking": "求原函數 $\\frac{x^2}{2} + 2\\ln x$，分別代入上限 2 與下限 1 相減求得精確值。",
        "steps": [
          "求原函數：$[\\frac{x^2}{2} + 2\\ln x]_1^2$；",
          "代入上限 $x=2$：$\\frac{2^2}{2} + 2\\ln 2 = 2 + 2\\ln 2$；",
          "代入下限 $x=1$：$\\frac{1^2}{2} + 2\\ln 1 = \\frac{1}{2} + 0 = \\frac{1}{2}$；",
          "上限減下限：$(2 + 2\\ln 2) - \\frac{1}{2} = \\frac{3}{2} + 2\\ln 2$。"
        ],
        "ans": "(B)",
        "quickTip": "代入代數項得 $2 - 1/2 = 3/2$，對數項得 $2\\ln 2$，立刻選 (B)！",
        "latexAns": "\\frac{3}{2} + 2\\ln 2",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>3</m:t></m:r></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f><m:r><m:t>+2</m:t></m:r><m:r><m:rPr><m:sty m:val=\"p\"/></m:rPr><m:t>ln</m:t></m:r><m:r><m:t>2</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 13",
      "topic": "三角函數定積分 · 幾何面積對稱",
      "score": "2分",
      "q": "計算定積分：$$\\int_0^\\pi \\sin x \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $0$",
        "(B) $-2$",
        "(C) $1$",
        "(D) $\\pi$",
        "(E) $2$"
      ],
      "knowledge": {
        "formulas": [
          "\\int \\sin x \\, dx = -\\cos x + C",
          "\\cos \\pi = -1, \\quad \\cos 0 = 1"
        ],
        "points": [
          "<b>正弦拱形面積</b>：正弦函數在 $[0, \\pi]$ 區間為單一完整正拱形，幾何面積常識為 $2$。",
          "<b>符號注意</b>：原函數為 $-\\cos x$，負號容易搞錯。"
        ],
        "pitfall": "誤記 $\\cos \\pi = 0$ 或將 $-\\cos \\pi - (-\\cos 0)$ 算成 $-1 - 1 = -2$。"
      },
      "solution": {
        "thinking": "利用基本公式求原函數 $-\\cos x$，再代入 $\\pi$ 與 $0$ 計算差值。",
        "steps": [
          "求原函數：$\\int_0^\\pi \\sin x \\, dx = [-\\cos x]_0^\\pi$；",
          "代入上限與下限：$(-\\cos \\pi) - (-\\cos 0)$；",
          "計算值：$-(-1) - (-1) = 1 + 1 = 2$。"
        ],
        "ans": "(E)",
        "quickTip": "正弦半波拱形面積是四校聯考高頻常識，直接記住答案為 $2$！",
        "latexAns": "2",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>2</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 14",
      "topic": "根式定積分 · 分數指數計算",
      "score": "2分",
      "q": "計算定積分：$$\\int_1^9 \\sqrt{x} \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{52}{3}$",
        "(B) $18$",
        "(C) $\\frac{26}{3}$",
        "(D) $\\frac{2}{3}$",
        "(E) $\\frac{80}{3}$"
      ],
      "knowledge": {
        "formulas": [
          "\\int x^{1/2} \\, dx = \\frac{2}{3}x^{3/2} + C",
          "9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27, \\quad 1^{3/2} = 1"
        ],
        "points": [
          "<b>分數指數冪求值</b>：$9^{3/2} = (\\sqrt{9})^3 = 27$。",
          "<b>係數提取</b>：提取 $\\frac{2}{3}$ 後算差值：$\\frac{2}{3}(27 - 1) = \\frac{52}{3}$。"
        ],
        "pitfall": "把 $9^{3/2}$ 誤算為 $9 \\times 1.5 = 13.5$ 或漏減下限 $1^{3/2}=1$ 得 $18$（選項 B 陷阱）。"
      },
      "solution": {
        "thinking": "將 $\\sqrt{x}$ 寫作 $x^{1/2}$，求原函數 $\\frac{2}{3}x^{3/2}$，代入 9 與 1 求差值。",
        "steps": [
          "求原函數：$[\\frac{2}{3}x^{3/2}]_1^9$；",
          "提取常數係數：$\\frac{2}{3} \\left(9^{3/2} - 1^{3/2}\\right)$；",
          "計算指數冪：$9^{3/2} = (\\sqrt{9})^3 = 27$，$1^{3/2} = 1$；",
          "計算結果：$\\frac{2}{3}(27 - 1) = \\frac{2}{3} \\times 26 = \\frac{52}{3}$。"
        ],
        "ans": "(A)",
        "quickTip": "$\\frac{2}{3} \\times (27 - 1) = \\frac{52}{3}$，速算選 (A)！",
        "latexAns": "\\frac{52}{3}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>52</m:t></m:r></m:num><m:den><m:r><m:t>3</m:t></m:r></m:den></m:f></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 15",
      "topic": "定積分換元法 · 上下限同步變換",
      "score": "2分",
      "q": "計算定積分：$$\\int_0^1 2x(x^2 + 1)^3 \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $4$",
        "(B) $14$",
        "(C) $\\frac{15}{2}$",
        "(D) $\\frac{17}{4}$",
        "(E) $\\frac{15}{4}$"
      ],
      "knowledge": {
        "formulas": [
          "\\int_a^b f(g(x))g'(x) \\, dx = \\int_{g(a)}^{g(b)} f(u) \\, du",
          "u = x^2 + 1 \\implies du = 2x \\, dx"
        ],
        "points": [
          "<b>換元必換限</b>：令 $u = x^2 + 1$，當 $x=0$ 時 $u=1$；當 $x=1$ 時 $u=2$。",
          "<b>換限後不回代</b>：在新積分變量 $u$ 的區間 $[1, 2]$ 上直接求值，無需回代 $x$。"
        ],
        "pitfall": "忘記變換上下限，仍用原區間 $[0, 1]$ 計算，導致全題失分。"
      },
      "solution": {
        "thinking": "令 $u = x^2 + 1$，同步變換上下限，轉化為 $u$ 的簡單單項冪積分。",
        "steps": [
          "換元設定：設 $u = x^2 + 1$，則 $du = 2x \\, dx$；",
          "變換積分限：當 $x = 0$ 時，$u = 0^2 + 1 = 1$；當 $x = 1$ 時，$u = 1^2 + 1 = 2$；",
          "轉化定積分：$\\int_1^2 u^3 \\, du$；",
          "求值：$[\\frac{u^4}{4}]_1^2 = \\frac{2^4 - 1^4}{4} = \\frac{16 - 1}{4} = \\frac{15}{4}$。"
        ],
        "ans": "(E)",
        "quickTip": "換限得 $u \\in [1, 2]$，$\\frac{16 - 1}{4} = \\frac{15}{4}$，直接鎖定 (E)！",
        "latexAns": "\\frac{15}{4}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>15</m:t></m:r></m:num><m:den><m:r><m:t>4</m:t></m:r></m:den></m:f></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 16",
      "topic": "對稱區間定積分 · 奇偶性簡化",
      "score": "2分",
      "q": "計算對稱區間定積分：$$\\int_{-1}^1 (x^3 + 3x^2) \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $0$",
        "(B) $4$",
        "(C) $\\frac{5}{2}$",
        "(D) $-2$",
        "(E) $2$"
      ],
      "knowledge": {
        "formulas": [
          "\\int_{-a}^a f_{odd}(x) \\, dx = 0",
          "\\int_{-a}^a f_{even}(x) \\, dx = 2 \\int_0^a f_{even}(x) \\, dx"
        ],
        "points": [
          "<b>對稱區間核心性質</b>：區間 $[-a, a]$ 對稱於原點時，奇函數積分為 0，偶函數積分翻倍。",
          "<b>奇偶拆分</b>：$x^3$ 是奇函數（積分為 0）；$3x^2$ 是偶函數（積分為 $2 \\int_0^1 3x^2 dx$）。"
        ],
        "pitfall": "不用性質硬算容易在代入 $-1$ 的高次冪符號時出錯。"
      },
      "solution": {
        "thinking": "利用對稱區間奇函數積分為 0 的性質消去 $x^3$，偶函數部分改寫為 2 倍的 $[0, 1]$ 積分。",
        "steps": [
          "拆開積分：$\\int_{-1}^1 x^3 \\, dx + \\int_{-1}^1 3x^2 \\, dx$；",
          "由奇函數性質：$\\int_{-1}^1 x^3 \\, dx = 0$；",
          "由偶函數性質：$\\int_{-1}^1 3x^2 \\, dx = 2 \\int_0^1 3x^2 \\, dx = 2 [x^3]_0^1 = 2(1 - 0) = 2$；",
          "若用牛頓-萊布尼茲公式常規驗算：$[\\frac{x^4}{4} + x^3]_{-1}^1 = (\\frac{1}{4} + 1) - (\\frac{1}{4} - 1) = \\frac{5}{4} - (-\\frac{3}{4}) = 2$。"
        ],
        "ans": "(E)",
        "quickTip": "看到 $[-1, 1]$，奇次方 $x^3$ 直接劃掉！偶函數 $3x^2$ 在 $[0, 1]$ 面積為 1，兩倍得 2，秒選 (E)！",
        "latexAns": "2",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>2</m:t></m:r></m:oMath>"
      }
    }
  ]
}
  );
})();
