/* 澳門四校聯考 · 微積分測驗前練習 — 第四部分 變上限積分求導、極值定理與定積分求平面圖形面積 (選擇題 25~30) (支援原生 OMML) */
(function() {
  const DECK = window.DECK = window.DECK || [];
  DECK.push(
{
  "id": "prep-04",
  "ch": "第四部分 變上限積分與平面面積",
  "year": "測驗前練習",
  "paper": "微積分測驗複習",
  "title": "第四部分 變上限積分求導、極值定理與定積分求平面圖形面積 (選擇題 25~30)",
  "color": "#059669",
  "sections": [
    "題 25 · 變上限積分對自變量求導與求值",
    "題 26 · 變上限積分函數局部極小值",
    "題 27 · 拋物線在軸下方與軸圍成面積",
    "題 28 · 二次拋物線與割線圍成封閉面積",
    "題 29 · 倒數雙曲線與坐標軸所圍面積",
    "題 30 · 上凸拋物線與直線相交圍成面積"
  ],
  "slides": [
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 25",
      "topic": "變上限積分求導 · 微積分第一基本定理",
      "score": "2分",
      "q": "設 $g(x) = \\int_1^x (3t^2 + 1) \\, dt$，則 $g'(2)$ 等於（　　）。",
      "options": [
        "(A) $8$",
        "(B) $12$",
        "(C) $10$",
        "(D) $6$",
        "(E) $13$"
      ],
      "knowledge": {
        "formulas": [
          "\\frac{d}{dx} \\int_a^x f(t) \\, dt = f(x)",
          "g'(x) = 3x^2 + 1"
        ],
        "points": [
          "<b>變上限求導核心定理</b>：當上限為 $x$、下限為常數時，對 $x$ 求導直接將被積函數中的變量 $t$ 替換為 $x$！",
          "<b>完全不需要先積分</b>：切忌先辛辛苦苦積分再求導，直接套定理只需 1 秒鐘。"
        ],
        "pitfall": "誤以為下限 1 會產生非零項而減去下限數值。"
      },
      "solution": {
        "thinking": "利用微積分第一基本定理，變上限積分的導數直接等於被積函數以 $x$ 為自變量的值，再將 $x=2$ 代入。",
        "steps": [
          "由微積分基本定理：$g'(x) = \\frac{d}{dx} \\int_1^x (3t^2 + 1) \\, dt = 3x^2 + 1$；",
          "代入 $x = 2$：$g'(2) = 3(2^2) + 1 = 3(4) + 1 = 12 + 1 = 13$。"
        ],
        "ans": "(E)",
        "quickTip": "直接將 $t=2$ 代入被積式：$3(2^2) + 1 = 13$，口算 2 秒選 (E)！",
        "latexAns": "13",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>13</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 26",
      "topic": "變上限積分函數極值 · 駐點與定積分求值",
      "score": "2分",
      "q": "設 $F(x) = \\int_0^x (t^2 - 2t) \\, dt$，則 $F(x)$ 的局部極小值為（　　）。",
      "options": [
        "(A) $-\\frac{4}{3}$",
        "(B) $2$",
        "(C) $0$",
        "(D) $-\\frac{2}{3}$",
        "(E) $\\frac{4}{3}$"
      ],
      "knowledge": {
        "formulas": [
          "F'(x) = x^2 - 2x = x(x-2)",
          "F(x_{\\text{極小}}) = \\int_0^2 (t^2 - 2t) \\, dt"
        ],
        "points": [
          "<b>求導定駐點</b>：$F'(x) = x(x-2) = 0 \\implies x_1 = 0, x_2 = 2$。",
          "<b>極小值符號判斷</b>：在 $x=2$ 處，$F'(x)$ 由負變正，達到局部極小值。",
          "<b>代入原函數求值</b>：計算定積分 $F(2) = \\int_0^2 (t^2 - 2t) dt$。"
        ],
        "pitfall": "算出極小值點 $x=2$ 誤將 2 當作極小值（選項 B 陷阱）；或符號算反得 $\\frac{4}{3}$（選項 E 陷阱）。"
      },
      "solution": {
        "thinking": "先對變上限積分求導找出駐點，確定極小值點 $x=2$，再計算 $F(2)$ 的定積分數值。",
        "steps": [
          "求導得：$F'(x) = x^2 - 2x = x(x - 2)$；",
          "令 $F'(x) = 0$ 得駐點 $x = 0$ 或 $x = 2$；",
          "符號檢驗：當 $0 < x < 2$ 時 $F'<0$；當 $x > 2$ 時 $F'>0$；因此在 $x = 2$ 處達到局部極小值；",
          "求極小值：$F(2) = \\int_0^2 (t^2 - 2t) \\, dt = [\\frac{t^3}{3} - t^2]_0^2 = (\\frac{8}{3} - 4) - 0 = -\\frac{4}{3}$。"
        ],
        "ans": "(A)",
        "quickTip": "極小點在 $x=2$，$F(2) = 8/3 - 4 = -4/3$，秒選 (A)！",
        "latexAns": "-\\frac{4}{3}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>−</m:t></m:r><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>4</m:t></m:r></m:num><m:den><m:r><m:t>3</m:t></m:r></m:den></m:f></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 27",
      "topic": "定積分求面積 · 軸下方圖形面積",
      "score": "2分",
      "q": "拋物線 $y = x^2 - 4$ 與 $x$ 軸所圍成的平面圖形面積為（　　）。",
      "options": [
        "(A) $-\\frac{32}{3}$",
        "(B) $\\frac{16}{3}$",
        "(C) $\\frac{32}{3}$",
        "(D) $8$",
        "(E) $16$"
      ],
      "knowledge": {
        "formulas": [
          "S = \\int_a^b |f(x)| \\, dx",
          "\\text{當 } f(x) \\le 0 \\text{ 時，} S = \\int_a^b (-f(x)) \\, dx = \\int_{-2}^2 (4 - x^2) \\, dx"
        ],
        "points": [
          "<b>面積非負性</b>：面積恆大於零，若直接算 $\\int_{-2}^2 (x^2-4)dx$ 會得到負數 $-\\frac{32}{3}$（非面積）！",
          "<b>上曲線減下曲線</b>：$x$ 軸為 $y=0$，拋物線在下方，故被積函數為 $0 - (x^2-4) = 4 - x^2$。",
          "<b>偶函數對稱簡化</b>：$S = 2\\int_0^2 (4 - x^2) dx$。"
        ],
        "pitfall": "誤選負值 $-\\frac{32}{3}$（選項 A）；或忘記乘 2 得 $\\frac{16}{3}$（選項 B）。"
      },
      "solution": {
        "thinking": "求拋物線與 $x$ 軸交點，判斷曲線在軸下方，取相反數積分求面積。",
        "steps": [
          "求交點坐標：令 $x^2 - 4 = 0 \\implies x = \\pm 2$；",
          "判斷正負：在區間 $[-2, 2]$ 上，$x^2 - 4 \\le 0$，拋物線位於 $x$ 軸下方；",
          "列面積定積分式：$S = \\int_{-2}^2 [0 - (x^2 - 4)] \\, dx = \\int_{-2}^2 (4 - x^2) \\, dx$；",
          "利用偶函數對稱性計算：$S = 2 \\int_0^2 (4 - x^2) \\, dx = 2 [4x - \\frac{x^3}{3}]_0^2 = 2 \\left(8 - \\frac{8}{3}\\right) = 2 \\times \\frac{16}{3} = \\frac{32}{3}$。"
        ],
        "ans": "(C)",
        "quickTip": "阿基米德拋物線面積公式：$S = \\frac{1}{6}|a|(x_2-x_1)^3 = \\frac{1}{6} \\times 1 \\times 4^3 = \\frac{64}{6} = \\frac{32}{3}$，3秒搞定！",
        "latexAns": "\\frac{32}{3}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>32</m:t></m:r></m:num><m:den><m:r><m:t>3</m:t></m:r></m:den></m:f></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 28",
      "topic": "定積分求面積 · 拋物線與直線圍成面積",
      "score": "2分",
      "q": "拋物線 $y = x^2$ 與直線 $y = 2x$ 所圍成的平面圖形面積為（　　）。",
      "options": [
        "(A) $\\frac{8}{3}$",
        "(B) $\\frac{4}{3}$",
        "(C) $4$",
        "(D) $\\frac{2}{3}$",
        "(E) $\\frac{16}{3}$"
      ],
      "knowledge": {
        "formulas": [
          "S = \\int_a^b [y_{\\text{上}} - y_{\\text{下}}] \\, dx",
          "x^2 = 2x \\implies x(x-2) = 0 \\implies x = 0, 2"
        ],
        "points": [
          "<b>求交點確定積分區間</b>：聯立兩方程求得交點橫坐標 $x=0$ 與 $x=2$。",
          "<b>上下界判定</b>：在 $(0, 2)$ 內取測試點 $x=1$：直線 $y=2$，拋物線 $y=1$，直線在上方！",
          "<b>被積函數</b>：上減下 $2x - x^2$。"
        ],
        "pitfall": "上下曲線減反算成負數 $-\\frac{4}{3}$。"
      },
      "solution": {
        "thinking": "聯立方程求交點橫坐標確定積分區間，用上方直線減去下方拋物線求定積分。",
        "steps": [
          "聯立求交點：$x^2 = 2x \\implies x^2 - 2x = 0 \\implies x = 0$ 或 $x = 2$；",
          "確定上下位置：在 $0 < x < 2$ 範圍內，$2x > x^2$（直線在上方，拋物線在下方）；",
          "列定積分式：$S = \\int_0^2 (2x - x^2) \\, dx$；",
          "計算定積分：$[x^2 - \\frac{x^3}{3}]_0^2 = (2^2 - \\frac{2^3}{3}) - 0 = 4 - \\frac{8}{3} = \\frac{4}{3}$。"
        ],
        "ans": "(B)",
        "quickTip": "阿基米德拋物線割線公式：$\\frac{1}{6}|a|(2-0)^3 = \\frac{1}{6} \\times 8 = \\frac{4}{3}$，直接秒選 (B)！",
        "latexAns": "\\frac{4}{3}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>4</m:t></m:r></m:num><m:den><m:r><m:t>3</m:t></m:r></m:den></m:f></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 29",
      "topic": "定積分求面積 · 雙曲線幾何面積",
      "score": "2分",
      "q": "曲線 $y = \\frac{1}{x}$ 與直線 $x = 1$、$x = e$ 及 $x$ 軸所圍成的面積為（　　）。",
      "options": [
        "(A) $1$",
        "(B) $e$",
        "(C) $e - 1$",
        "(D) $\\ln 2$",
        "(E) $1 - \\frac{1}{e}$"
      ],
      "knowledge": {
        "formulas": [
          "S = \\int_1^e \\frac{1}{x} \\, dx = [\\ln x]_1^e",
          "\\ln e = 1, \\quad \\ln 1 = 0"
        ],
        "points": [
          "<b>自然對數的幾何定義</b>：自然對數 $\\ln x$ 在數學史上的原始幾何定義，正是雙曲線 $y=\\frac{1}{t}$ 從 $1$ 到 $x$ 的曲邊梯形面積！",
          "<b>因此 $\\ln e = 1$</b>：從 $1$ 到 $e$ 的雙曲線面積精確等於 $1$。"
        ],
        "pitfall": "誤將原函數寫成冪函數 $-\\frac{1}{x^2}$ 導致算錯為 $1 - \\frac{1}{e}$（選項 E 陷阱）。"
      },
      "solution": {
        "thinking": "在 $[1, e]$ 上 $\\frac{1}{x} > 0$，直接列定積分計算原函數對數值之差。",
        "steps": [
          "列定積分式：$S = \\int_1^e \\frac{1}{x} \\, dx$；",
          "求原函數：$[\\ln|x|]_1^e$；",
          "代入上下限：$\\ln e - \\ln 1 = 1 - 0 = 1$。"
        ],
        "ans": "(A)",
        "quickTip": "雙曲線在 $[1, e]$ 圍成的面積是自然對數底 $e$ 的幾何定義，數值為 1，秒選 (A)！",
        "latexAns": "1",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:r><m:t>1</m:t></m:r></m:oMath>"
      }
    },
    {
      "year": "測驗前練習",
      "paper": "微積分測驗複習",
      "qNum": "題 30",
      "topic": "定積分求面積 · 拋物線與直線相交圍成面積",
      "score": "2分",
      "q": "拋物線 $y = 5 - x^2$ 與直線 $y = x + 3$ 所圍成的平面圖形面積為（　　）。",
      "options": [
        "(A) $\\frac{7}{2}$",
        "(B) $\\frac{27}{2}$",
        "(C) $\\frac{9}{4}$",
        "(D) $\\frac{9}{2}$",
        "(E) $6$"
      ],
      "knowledge": {
        "formulas": [
          "S = \\int_{x_1}^{x_2} [(5-x^2) - (x+3)] \\, dx = \\int_{-2}^1 (2 - x - x^2) \\, dx",
          "S_{\\text{拋物線弦}} = \\frac{1}{6}|a|(x_2 - x_1)^3"
        ],
        "points": [
          "<b>求交點橫坐標</b>：$5 - x^2 = x + 3 \\implies x^2 + x - 2 = 0 \\implies (x+2)(x-1) = 0 \\implies x_1 = -2, x_2 = 1$。",
          "<b>弦長跨度</b>：$x_2 - x_1 = 1 - (-2) = 3$。",
          "<b>阿基米德秒殺公式</b>：面積必為 $\\frac{1}{6} \\times 1 \\times 3^3 = \\frac{27}{6} = \\frac{9}{2}$！"
        ],
        "pitfall": "代入下限 $-2$ 時多重負號容易算錯，建議使用阿基米德公式驗算。"
      },
      "solution": {
        "thinking": "聯立方程求交點橫坐標，確定積分區間，以拋物線減直線列定積分計算面積。",
        "steps": [
          "聯立方程求交點：$5 - x^2 = x + 3 \\implies x^2 + x - 2 = 0$；",
          "因式分解：$(x - 1)(x + 2) = 0 \\implies x_1 = -2, x_2 = 1$；",
          "在 $(-2, 1)$ 上拋物線在直線上方，列定積分式：$S = \\int_{-2}^1 [(5 - x^2) - (x + 3)] \\, dx = \\int_{-2}^1 (2 - x - x^2) \\, dx$；",
          "求原函數：$[2x - \\frac{x^2}{2} - \\frac{x^3}{3}]_{-2}^1$；",
          "代入上限 $x=1$：$2(1) - \\frac{1}{2} - \\frac{1}{3} = 2 - \\frac{5}{6} = \\frac{7}{6}$；",
          "代入下限 $x=-2$：$2(-2) - \\frac{(-2)^2}{2} - \\frac{(-2)^3}{3} = -4 - 2 + \\frac{8}{3} = -6 + \\frac{8}{3} = -\\frac{10}{3} = -\\frac{20}{6}$；",
          "相減得面積：$\\frac{7}{6} - (-\\frac{20}{6}) = \\frac{27}{6} = \\frac{9}{2}$。"
        ],
        "ans": "(D)",
        "quickTip": "阿基米德秒殺公式：$S = \\frac{1}{6} \\times 1 \\times (1 - (-2))^3 = \\frac{27}{6} = \\frac{9}{2}$，口算秒殺選 (D)！",
        "latexAns": "\\frac{9}{2}",
        "omml": "<m:oMath xmlns:m=\"http://schemas.openxmlformats.org/officeDocument/2006/math\" xmlns:mml=\"http://www.w3.org/1998/Math/MathML\"><m:f><m:fPr><m:type m:val=\"bar\"/></m:fPr><m:num><m:r><m:t>9</m:t></m:r></m:num><m:den><m:r><m:t>2</m:t></m:r></m:den></m:f></m:oMath>"
      }
    }
  ]
}
  );
})();
