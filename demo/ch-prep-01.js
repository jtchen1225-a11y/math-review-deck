/* 澳門四校聯考 · 微積分測驗前練習 — 第一部分 不定積分基本公式、化簡與第一類換元法 (選擇題 01~10) (支援原生 OMML) */
(function() {
  const DECK = window.DECK = window.DECK || [];
  DECK.push(
{
  "id": "prep-01",
  "ch": "第一部分 不定積分與換元法",
  "year": "測驗前練習",
  "paper": "微積分測驗複習",
  "title": "第一部分 不定積分基本公式、化簡與第一類換元法 (選擇題 01~10)",
  "color": "#2563eb",
  "sections": [
    "題 01 · 冪函數多項式不定積分",
    "題 02 · 三角一次複合函數求積",
    "題 03 · 自然指數一次複合求積",
    "題 04 · 倒數對數與指數混合求積",
    "題 05 · 分數指數冪化簡與冪求積",
    "題 06 · 乘積因式展開後求積",
    "題 07 · 分式多項式拆項分別求積",
    "題 08 · 第一類換元積分（冪複合）",
    "題 09 · 第一類換元積分（對數複合）",
    "題 10 · 第一類換元積分（三次冪複合）"
  ],
  "slides": [
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 01",
      "topic": "多項式不定積分 · 冪函數求積",
      "score": "2分",
      "q": "求多項式不定積分：$$\\int (6x^2 - 4x + 7) \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $12x - 4 + C$",
        "(B) $2x^3 - 4x^2 + 7x + C$",
        "(C) $2x^3 - 2x^2 + 7x + C$",
        "(D) $6x^3 - 4x^2 + 7x + C$",
        "(E) $2x^3 - 2x^2 + 7 + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int x^n \\, dx = \\frac{1}{n+1} x^{n+1} + C \\quad (n \\ne -1)",
          "\\int [a f(x) + b g(x)] \\, dx = a \\int f(x) \\, dx + b \\int g(x) \\, dx"
        ],
        "points": [
          "<b>線性法則</b>：各項分別積分，常數倍直接提出。",
          "<b>常數項求積</b>：常數 $k$ 的原函數為 $kx$（$\\int 7 \\, dx = 7x$）。",
          "<b>任意常數</b>：不定積分運算結果必加 $+C$。"
        ],
        "pitfall": "常數項 $7$ 容易誤積為 $0$（求導與求積搞混），或漏寫積分常數 $+C$。"
      },
      "solution": {
        "thinking": "利用冪函數積分基本公式對多項式各項逐一求積，冪次加 1 並除以新冪次，最後加上常數 $C$。",
        "steps": [
          "$\\int 6x^2 \\, dx = 6 \\cdot \\frac{x^3}{3} = 2x^3$；",
          "$\\int (-4x) \\, dx = -4 \\cdot \\frac{x^2}{2} = -2x^2$；",
          "$\\int 7 \\, dx = 7x$；",
          "合併各項得：$2x^3 - 2x^2 + 7x + C$。"
        ],
        "ans": "(C)",
        "quickTip": "冪次加 1、係數除以新指數：$6/3=2$、$4/2=2$，3秒口算直接選 (C)！",
        "latexAns": "2x^3 - 2x^2 + 7x + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>2</m:t></m:r><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>3</m:t></m:r></m:sup></m:sSup><m:r><m:t>−2</m:t></m:r><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup><m:r><m:t>+7x+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 02",
      "topic": "三角函數求積 · 一次複合係數",
      "score": "2分",
      "q": "求三角函數不定積分：$$\\int \\sin 4x \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{1}{4}\\cos 4x + C$",
        "(B) $-4\\cos 4x + C$",
        "(C) $4\\cos 4x + C$",
        "(D) $-\\frac{1}{4}\\cos 4x + C$",
        "(E) $-\\frac{1}{4}\\sin 4x + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int \\sin x \\, dx = -\\cos x + C",
          "\\int \\sin(ax+b) \\, dx = -\\frac{1}{a}\\cos(ax+b) + C \\quad (a \\ne 0)"
        ],
        "points": [
          "<b>複合係數倒數法則</b>：內層一次式 $ax+b$ 積分時外層須除以係數 $a$（乘以 $\\frac{1}{a}$）。",
          "<b>正負號法則</b>：正弦的原函數為負餘弦，切記帶負號。"
        ],
        "pitfall": "容易把係數乘進去得到 $-4\\cos 4x$（求導才乘 4，求積要除以 4），或漏掉負號。"
      },
      "solution": {
        "thinking": "利用一次複合函數微積分對偶律，湊微分 $dx = \\frac{1}{4}d(4x)$，再利用正弦求積公式。",
        "steps": [
          "湊微分：$\\int \\sin 4x \\, dx = \\frac{1}{4} \\int \\sin 4x \\, d(4x)$；",
          "應用公式得：$-\\frac{1}{4}\\cos 4x + C$。"
        ],
        "ans": "(D)",
        "quickTip": "求導驗算：$(-\\frac{1}{4}\\cos 4x)' = -\\frac{1}{4}(-\\sin 4x \\cdot 4) = \\sin 4x$，完全一致！",
        "latexAns": "-\\frac{1}{4}\\cos 4x + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>−</m:t></m:r><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>1</m:t></m:r></m:num><m:den><m:r><m:t>4</m:t></m:r></m:den></m:f><m:r><m:rPr><m:sty m:val=\"p\"/></m:rPr><m:t>cos</m:t></m:r><m:r><m:t>4x+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 03",
      "topic": "自然指數求積 · 一次複合係數",
      "score": "2分",
      "q": "求指數函數不定積分：$$\\int e^{2x} \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $2e^{2x} + C$",
        "(B) $\\frac{1}{2}e^{2x} + C$",
        "(C) $e^{2x} + C$",
        "(D) $-\\frac{1}{2}e^{2x} + C$",
        "(E) $\\frac{1}{2}e^x + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int e^x \\, dx = e^x + C",
          "\\int e^{ax} \\, dx = \\frac{1}{a}e^{ax} + C \\quad (a \\ne 0)"
        ],
        "points": [
          "<b>指數不變性</b>：自然底數指數積分本體不變，但因鏈式法則逆用需除以指數的一次項係數 $a$。",
          "<b>係數關係</b>：$(e^{2x})' = 2e^{2x}$，故 $\\int e^{2x} dx = \\frac{1}{2}e^{2x} + C$。"
        ],
        "pitfall": "容易誤將求導法則套在積分上，寫成 $2e^{2x}$。"
      },
      "solution": {
        "thinking": "湊微分 $dx = \\frac{1}{2}d(2x)$，直接應用自然指數求積公式。",
        "steps": [
          "$\\int e^{2x} \\, dx = \\frac{1}{2} \\int e^{2x} \\, d(2x)$；",
          "求積得：$\\frac{1}{2}e^{2x} + C$。"
        ],
        "ans": "(B)",
        "quickTip": "看到 $e^{2x}$，求導乘 2，積分除以 2，直接秒殺選 (B)！",
        "latexAns": "\\frac{1}{2}e^{2x} + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>1</m:t></m:r></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f><m:sSup><m:e><m:r><m:t>e</m:t></m:r></m:e><m:sup><m:r><m:t>2x</m:t></m:r></m:sup></m:sSup><m:r><m:t>+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 04",
      "topic": "倒數與指數求積 · 自然對數定義域",
      "score": "2分",
      "q": "求不定積分：$$\\int \\left(\\frac{5}{x} + 2e^x\\right) dx \\quad (x > 0) = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $-\\frac{5}{x^2} + 2e^x + C$",
        "(B) $5\\ln x + 2xe^x + C$",
        "(C) $5\\ln x + 2e^x + C$",
        "(D) $\\frac{5}{2}x^2 + 2e^x + C$",
        "(E) $5\\ln x + e^{2x} + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int \\frac{1}{x} \\, dx = \\ln|x| + C",
          "\\int e^x \\, dx = e^x + C"
        ],
        "points": [
          "<b>倒數原函數</b>：$\\frac{1}{x}$ 是唯一積分得到對數的冪函數（$n=-1$ 特例）。",
          "<b>定義域條件</b>：題幹明確給出 $x>0$，因此 $|x|=x$，$\\ln|x|$ 寫為 $\\ln x$。"
        ],
        "pitfall": "將 $\\frac{5}{x}$ 誤求導為 $-\\frac{5}{x^2}$（選項 A 陷阱）。"
      },
      "solution": {
        "thinking": "拆分為兩項分別求積，常數提出：$5\\int \\frac{1}{x}dx + 2\\int e^x dx$。",
        "steps": [
          "$\\int \\frac{5}{x} \\, dx = 5\\ln|x| = 5\\ln x$（因 $x > 0$）；",
          "$\\int 2e^x \\, dx = 2e^x$；",
          "綜合結果：$5\\ln x + 2e^x + C$。"
        ],
        "ans": "(C)",
        "quickTip": "$\\frac{1}{x} \\to \\ln x$，$e^x \\to e^x$，直接對號入座選 (C)。",
        "latexAns": "5\\ln x + 2e^x + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>5</m:t></m:r><m:r><m:rPr><m:sty m:val=\"p\"/></m:rPr><m:t>ln</m:t></m:r><m:r><m:t>x+2</m:t></m:r><m:sSup><m:e><m:r><m:t>e</m:t></m:r></m:e><m:sup><m:r><m:t>x</m:t></m:r></m:sup></m:sSup><m:r><m:t>+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 05",
      "topic": "分數指數冪化簡 · 冪函數求積",
      "score": "2分",
      "q": "求不定積分：$$\\int x\\sqrt{x} \\, dx \\quad (x > 0) = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{2}{3}x^{3/2} + C$",
        "(B) $\\frac{2}{5}x^{5/2} + C$",
        "(C) $\\frac{5}{2}x^{5/2} + C$",
        "(D) $\\frac{3}{2}x^{1/2} + C$",
        "(E) $\\frac{x^2}{2} \\cdot \\frac{2}{3}x^{3/2} + C$"
      ],
      "knowledge": {
        "formulas": [
          "x\\sqrt{x} = x^1 \\cdot x^{1/2} = x^{3/2}",
          "\\int x^n \\, dx = \\frac{1}{n+1} x^{n+1} + C"
        ],
        "points": [
          "<b>指數化簡優先</b>：先將根式相乘合併為單一指數 $x^{3/2}$ 再積分。",
          "<b>新指數與倒數係數</b>：$\\frac{3}{2}+1 = \\frac{5}{2}$，除以 $\\frac{5}{2}$ 即乘以 $\\frac{2}{5}$。"
        ],
        "pitfall": "切勿將乘積兩因式分別求積後相乘（選項 E 經典錯誤）！"
      },
      "solution": {
        "thinking": "將根式轉化為指數形式 $x^{3/2}$，套用冪函數不定積分公式求積。",
        "steps": [
          "化簡被積式：$x\\sqrt{x} = x^{1 + 1/2} = x^{3/2}$；",
          "套用公式：$\\int x^{3/2} \\, dx = \\frac{x^{5/2}}{\\frac{5}{2}} + C = \\frac{2}{5}x^{5/2} + C$；",
          "亦可寫為 $\\frac{2}{5}x^2\\sqrt{x} + C$。"
        ],
        "ans": "(B)",
        "quickTip": "指數加 1 是 $5/2$，係數必為倒數 $2/5$，秒選 (B)！",
        "latexAns": "\\frac{2}{5}x^{5/2} + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>2</m:t></m:r></m:num><m:den><m:r><m:t>5</m:t></m:r></m:den></m:f><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:f><m:fPr><m:type m:val=\"lin\"/></m:fPr><m:num><m:r><m:t>5</m:t></m:r></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f></m:sup></m:sSup><m:r><m:t>+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 06",
      "topic": "因式乘積展開 · 多項式逐項求積",
      "score": "2分",
      "q": "求不定積分：$$\\int (x+2)(x-3) \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{x^3}{3} - \\frac{x^2}{2} - 6x + C$",
        "(B) $\\frac{x^3}{3} + \\frac{x^2}{2} - 6x + C$",
        "(C) \\left(\\frac{x^2}{2} + 2x\\right)\\left(\\frac{x^2}{2} - 3x\\right) + C",
        "(D) $x^3 - x^2 - 6x + C$",
        "(E) $\\frac{x^3}{3} - \\frac{x^2}{2} - 6 + C$"
      ],
      "knowledge": {
        "formulas": [
          "(x+a)(x+b) = x^2 + (a+b)x + ab",
          "\\int (x^2 - x - 6) \\, dx = \\frac{x^3}{3} - \\frac{x^2}{2} - 6x + C"
        ],
        "points": [
          "<b>沒有乘積積分法則</b>：微積分中沒有 $\\int uv = \\int u \\cdot \\int v$，必須先多項式展開！",
          "<b>展開核對</b>：$(x+2)(x-3) = x^2 - x - 6$。"
        ],
        "pitfall": "選項 C 是將兩項分別求積相乘，此乃嚴重概念性錯誤；選項 E 常數項漏乘 $x$。"
      },
      "solution": {
        "thinking": "先利用乘法分配律將括號完全展開為一般二次多項式，再逐項求積。",
        "steps": [
          "展開被積函數：$(x+2)(x-3) = x^2 - 3x + 2x - 6 = x^2 - x - 6$；",
          "逐項積分：$\\int (x^2 - x - 6) \\, dx = \\frac{x^3}{3} - \\frac{x^2}{2} - 6x + C$。"
        ],
        "ans": "(A)",
        "quickTip": "展開一次項係數為 $2-3=-1$，其積分必為 $-\\frac{x^2}{2}$，快速排除 (B)。",
        "latexAns": "\\frac{x^3}{3} - \\frac{x^2}{2} - 6x + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>3</m:t></m:r></m:sup></m:sSup></m:num><m:den><m:r><m:t>3</m:t></m:r></m:den></m:f><m:r><m:t>−</m:t></m:r><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f><m:r><m:t>−6x+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 07",
      "topic": "分式多項式拆項 · 混合求積",
      "score": "2分",
      "q": "求不定積分：$$\\int \\frac{2x^2 - x + 4}{x} \\, dx \\quad (x > 0) = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $x^2 - x - \\frac{4}{x^2} + C$",
        "(B) $x^2 - x + 4\\ln x + C$",
        "(C) $2x^2 - x + 4\\ln x + C$",
        "(D) $x^2 - x + \\frac{4}{x} + C$",
        "(E) $x^2 + x + 4\\ln x + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\frac{A + B + C}{D} = \\frac{A}{D} + \\frac{B}{D} + \\frac{C}{D}",
          "\\int \\frac{1}{x} \\, dx = \\ln|x| + C"
        ],
        "points": [
          "<b>單項式分母拆項</b>：分母為單項式 $x$ 時，逐項除以分母降次：$\\frac{2x^2}{x} - \\frac{x}{x} + \\frac{4}{x} = 2x - 1 + \\frac{4}{x}$。",
          "<b>各項分別求積</b>：一次項變二次、常數項變一次、倒數項變對數。"
        ],
        "pitfall": "常數項 $-1$ 積分為 $-x$，注意正負號不要錯寫成 $+x$（排除 E）。"
      },
      "solution": {
        "thinking": "將分子各項逐一除以分母 $x$，拆成三個基本函數的和，再分別積分。",
        "steps": [
          "拆項化簡：$\\frac{2x^2 - x + 4}{x} = 2x - 1 + \\frac{4}{x}$；",
          "逐項積分：$\\int 2x \\, dx = x^2$；",
          "$\\int (-1) \\, dx = -x$；",
          "$\\int \\frac{4}{x} \\, dx = 4\\ln x$（因 $x > 0$）；",
          "綜合結果：$x^2 - x + 4\\ln x + C$。"
        ],
        "ans": "(B)",
        "quickTip": "看到分母為 $x$，最後一項必出 $4\\ln x$；第一項 $2x$ 積分為 $x^2$，直接鎖定 (B)！",
        "latexAns": "x^2 - x + 4\\ln x + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup><m:r><m:t>−x+4</m:t></m:r><m:r><m:rPr><m:sty m:val=\"p\"/></m:rPr><m:t>ln</m:t></m:r><m:r><m:t>x+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 08",
      "topic": "第一類換元積分法 · 冪函數複合",
      "score": "2分",
      "q": "求不定積分：$$\\int x(x^2 - 3)^5 \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{(x^2 - 3)^6}{6} + C$",
        "(B) $\\frac{x^2(x^2 - 3)^6}{12} + C$",
        "(C) $\\frac{(x^2 - 3)^6}{2} + C$",
        "(D) $\\frac{(x^2 - 3)^6}{12} + C$",
        "(E) $10x(x^2 - 3)^4 + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int f(g(x))g'(x) \\, dx = \\int f(u) \\, du \\quad (u = g(x))",
          "d(x^2 - 3) = 2x \\, dx \\implies x \\, dx = \\frac{1}{2}d(x^2 - 3)"
        ],
        "points": [
          "<b>湊微分特徵</b>：被積式中外層為 $x^2$ 的多項式，外側剛好有一次因式 $x\\,dx$，必定是 $d(x^2)$ 的形式！",
          "<b>補齊常數</b>：$x\\,dx = \\frac{1}{2}d(x^2-3)$，求積後係數為 $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$。"
        ],
        "pitfall": "容易漏掉湊微分補上的 $\\frac{1}{2}$，誤選 (A) 的 $\\frac{1}{6}$。"
      },
      "solution": {
        "thinking": "令 $u = x^2 - 3$，則 $du = 2x\\,dx$，即 $x\\,dx = \\frac{1}{2}du$。",
        "steps": [
          "令 $u = x^2 - 3$，則 $du = 2x\\,dx$；",
          "代入原式：$\\int (x^2-3)^5 \\cdot (x\\,dx) = \\int u^5 \\cdot \\left(\\frac{1}{2}du\\right) = \\frac{1}{2} \\int u^5 \\, du$；",
          "積分得：$\\frac{1}{2} \\cdot \\frac{u^6}{6} + C = \\frac{u^6}{12} + C$；",
          "回代 $u$：$\\frac{(x^2 - 3)^6}{12} + C$。"
        ],
        "ans": "(D)",
        "quickTip": "指數升到 6（分母 6），湊微分提出 $1/2$，分母必為 $6 \\times 2 = 12$，秒選 (D)！",
        "latexAns": "\\frac{(x^2 - 3)^6}{12} + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>(</m:t></m:r><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup><m:r><m:t>−3</m:t></m:r><m:sSup><m:e><m:r><m:t>)</m:t></m:r></m:e><m:sup><m:r><m:t>6</m:t></m:r></m:sup></m:sSup></m:num><m:den><m:r><m:t>12</m:t></m:r></m:den></m:f><m:r><m:t>+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 09",
      "topic": "第一類換元積分法 · 對數分式求積",
      "score": "2分",
      "q": "求不定積分：$$\\int \\frac{2x}{x^2 + 4} \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $2\\ln(x^2 + 4) + C$",
        "(B) $\\frac{1}{x^2 + 4} + C$",
        "(C) $x^2\\ln(x^2 + 4) + C$",
        "(D) $\\ln(x^2 + 4) + C$",
        "(E) $-\\frac{1}{(x^2 + 4)^2} + C$"
      ],
      "knowledge": {
        "formulas": [
          "\\int \\frac{g'(x)}{g(x)} \\, dx = \\ln|g(x)| + C",
          "d(x^2 + 4) = 2x \\, dx"
        ],
        "points": [
          "<b>分子恰為分母導數型</b>：分子 $2x$ 恰好為分母 $x^2+4$ 的導數 $(x^2+4)' = 2x$！",
          "<b>恆正省略絕對值</b>：因為 $x^2 + 4 \\ge 4 > 0$，所以 $\\ln|x^2+4| = \\ln(x^2+4)$。"
        ],
        "pitfall": "分子已有係數 $2$，此時分子恰等於 $d(x^2+4)$，外側不再需要乘以任何常數，千萬別多乘 2！"
      },
      "solution": {
        "thinking": "觀察分子 $2x$ 恰為分母 $x^2+4$ 的微分，直接套用 $\\int \\frac{du}{u} = \\ln|u|+C$。",
        "steps": [
          "注意到 $d(x^2 + 4) = 2x \\, dx$；",
          "原式直接寫為：$\\int \\frac{d(x^2 + 4)}{x^2 + 4}$；",
          "積分得：$\\ln(x^2 + 4) + C$（因 $x^2 + 4 > 0$ 恆成立）。"
        ],
        "ans": "(D)",
        "quickTip": "標準公式型 $\\int \\frac{f'}{f} dx = \\ln|f| + C$，一眼看出選 (D)。",
        "latexAns": "\\ln(x^2 + 4) + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:rPr><m:sty m:val=\"p\"/></m:rPr><m:t>ln</m:t></m:r><m:r><m:t>(</m:t></m:r><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>2</m:t></m:r></m:sup></m:sSup><m:r><m:t>+4)+C</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 10",
      "topic": "第一類換元積分法 · 三次項複合求積",
      "score": "2分",
      "q": "求不定積分：$$\\int x^2 (x^3 + 1)^3 \\, dx = \\underline{\\quad\\quad\\quad\\quad\\quad\\quad\\quad\\quad}$$",
      "options": [
        "(A) $\\frac{(x^3 + 1)^4}{4} + C$",
        "(B) $\\frac{(x^3 + 1)^4}{3} + C$",
        "(C) $\\frac{x^3(x^3 + 1)^4}{12} + C$",
        "(D) $9x^4(x^3 + 1)^2 + C$",
        "(E) $\\frac{(x^3 + 1)^4}{12} + C$"
      ],
      "knowledge": {
        "formulas": [
          "d(x^3 + 1) = 3x^2 \\, dx \\implies x^2 \\, dx = \\frac{1}{3}d(x^3 + 1)",
          "\\int u^3 \\, du = \\frac{u^4}{4} + C"
        ],
        "points": [
          "<b>湊微分係數配平</b>：內層為 $x^3+1$，其微分為 $3x^2 dx$，外側有 $x^2 dx$，補 $\\frac{1}{3}$。",
          "<b>分母累積乘積</b>：$\\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$。"
        ],
        "pitfall": "容易漏掉湊微分的 $\\frac{1}{3}$ 係數而誤選 (A)。"
      },
      "solution": {
        "thinking": "令 $u = x^3 + 1$，則 $du = 3x^2 dx$，即 $x^2 dx = \\frac{1}{3}du$。",
        "steps": [
          "令 $u = x^3 + 1$，則 $du = 3x^2 \\, dx$；",
          "原式 $= \\int u^3 \\cdot \\left(\\frac{1}{3}du\\right) = \\frac{1}{3}\\int u^3 \\, du$；",
          "求積：$\\frac{1}{3} \\cdot \\frac{u^4}{4} + C = \\frac{u^4}{12} + C$；",
          "回代得：$\\frac{(x^3 + 1)^4}{12} + C$。"
        ],
        "ans": "(E)",
        "quickTip": "指數 $3 \\to 4$，係數補 $1/3$，分母 $3 \\times 4 = 12$，瞬間選 (E)！",
        "latexAns": "\\frac{(x^3 + 1)^4}{12} + C",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>(</m:t></m:r><m:sSup><m:e><m:r><m:t>x</m:t></m:r></m:e><m:sup><m:r><m:t>3</m:t></m:r></m:sup></m:sSup><m:r><m:t>+1</m:t></m:r><m:sSup><m:e><m:r><m:t>)</m:t></m:r></m:e><m:sup><m:r><m:t>4</m:t></m:r></m:sup></m:sSup></m:num><m:den><m:r><m:t>12</m:t></m:r></m:den></m:f><m:r><m:t>+C</m:t></m:r></m:oMath>"
      }
    }
  ]
}
  );
})();
