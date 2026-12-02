/* 2026 澳門四校聯考 · 數學正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "2026 正卷",
    year: "2026",
    paper: "正卷",
    title: "2026 澳門四校聯考 數學正卷",
    color: "#2563eb",
    sections: ["選擇題 1~15 題", "解答題 1~5 題"],
    slides: [
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 一元二次不等式與絕對值不等式",
        "score": "4分",
        "q": "設集合 $A = \\{x : x^2 + x - 2 \\le 0\\}$，$B = \\{x : |x - 1| \\ge 1\\}$，則 $A \\cap B = (\\quad)$。",
        "options": [
          "A. $[-2, 0]$",
          "B. $[-2, 1]$",
          "C. $[0, 2]$",
          "D. $[-2, 2]$",
          "E. $(-\\infty, +\\infty)$"
        ],
        "knowledge": {
          "formulas": [
            "x^2 + x - 2 = (x+2)(x-1) \\le 0 \\iff -2 \\le x \\le 1",
            "|x - 1| \\ge 1 \\iff x - 1 \\ge 1 \\text{ 或 } x - 1 \\le -1"
          ],
          "points": [
            "<b>二次不等式</b>：小於取兩根之間，故 $A = [-2, 1]$。",
            "<b>絕對值不等式</b>：大於取兩邊，故 $B = (-\\infty, 0] \\cup [2, +\\infty)$。"
          ],
          "pitfall": "求交集 $A \\cap B$ 時可畫數軸標出端點，注意兩集合端點均為實心閉區間！"
        },
        "solution": {
          "thinking": "分別解出集合 $A$ 與集合 $B$ 的區間表示，再取兩者的交集。",
          "steps": [
            "解 $x^2 + x - 2 \\le 0$，因式分解得 $(x + 2)(x - 1) \\le 0$，故 $A = [-2, 1]$。",
            "解 $|x - 1| \\ge 1$，得 $x - 1 \\le -1$ 或 $x - 1 \\ge 1$，即 $x \\le 0$ 或 $x \\ge 2$，故 $B = (-\\infty, 0] \\cup [2, +\\infty)$。",
            "取交集：$A \\cap B = [-2, 1] \\cap ((-\\infty, 0] \\cup [2, +\\infty)) = [-2, 0]$。"
          ],
          "ans": "A",
          "quickTip": "端點代入檢驗：$x = 1$ 不在 $B$ 中（$|1-1|=0 < 1$），排除 B、D、E；$x = -2$ 在 $A$ 且 $|-2-1|=3 \\ge 1$ 在 $B$ 中，排除 C，秒選 A！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "代數方程 · 分式化簡與比值",
        "score": "4分",
        "q": "若實數 $x$ 及 $y$ 滿足 $\\frac{3x + 5y}{2y - x} = 5$，則 $\\frac{x}{y} = (\\quad)$。",
        "options": [
          "A. $\\frac{8}{5}$",
          "B. $\\frac{5}{8}$",
          "C. $\\frac{15}{8}$",
          "D. $\\frac{8}{15}$",
          "E. $\\frac{5}{2}$"
        ],
        "knowledge": {
          "formulas": [
            "\\frac{3x + 5y}{2y - x} = 5 \\implies 3x + 5y = 5(2y - x)"
          ],
          "points": [
            "<b>去分母化線性關係</b>：交叉相乘化為 $ax = by$ 形式。",
            "<b>特值法</b>：設 $y = 1$（或 $y = 8$）直接解出 $x$。"
          ],
          "pitfall": "最後要求的是 $\\frac{x}{y}$ 而非 $\\frac{y}{x}$，移項後切勿把分子分母寫反！"
        },
        "solution": {
          "thinking": "將分式方程交叉相乘化為整式方程，整理 $x$ 與 $y$ 的比例。",
          "steps": [
            "兩邊同乘 $(2y - x)$（其中 $2y - x \\ne 0$），得 $3x + 5y = 5(2y - x) = 10y - 5x$。",
            "移項合併同類項：$3x + 5x = 10y - 5y \\implies 8x = 5y$。",
            "兩邊同除以 $8y$，得 $\\frac{x}{y} = \\frac{5}{8}$。"
          ],
          "ans": "B",
          "quickTip": "令 $y = 8$，若選 B 則 $x = 5$，代入原式 $\\frac{15+40}{16-5} = \\frac{55}{11} = 5$，一步驗算無誤！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "一元一次方程 · 解的個數討論",
        "score": "4分",
        "q": "若關於 $x$ 的方程 $3x - a = 5 - bx$ 有無數多個解，則 $a - b = (\\quad)$。",
        "options": [
          "A. 2",
          "B. 8",
          "C. $-2$",
          "D. $-8$",
          "E. 15"
        ],
        "knowledge": {
          "formulas": [
            "Ax = B \\text{ 有無數多解} \\iff A = 0 \\text{ 且 } B = 0"
          ],
          "points": [
            "<b>標準形式歸一</b>：將所有含 $x$ 項移到左邊，常數項移到右邊。",
            "<b>恆等式思維</b>：方程對任意實數 $x$ 成立，故兩邊一次項係數與常數項必須分別相等。"
          ],
          "pitfall": "注意符號：$-a = 5 \\implies a = -5$，$3 + b = 0 \\implies b = -3$，相減時負負得正！"
        },
        "solution": {
          "thinking": "將方程整理為 $(3+b)x = 5+a$，利用一元一次方程有無數多解的充要條件求解。",
          "steps": [
            "移項整理得 $(3 + b)x = 5 + a$。",
            "方程有無數多個解，若且唯若 $x$ 的係數與常數項皆為 $0$：$\\begin{cases} 3 + b = 0 \\\\ 5 + a = 0 \\end{cases}$。",
            "解得 $a = -5$，$b = -3$。",
            "因此 $a - b = -5 - (-3) = -2$。"
          ],
          "ans": "C",
          "quickTip": "直接比較左右兩邊係數：$3 = -b \\implies b = -3$；$-a = 5 \\implies a = -5$，故 $a - b = -5 + 3 = -2$。"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "一元二次方程 · 判別式與實根個數",
        "score": "4分",
        "q": "若二次方程 $x^2 - 6x + k = 0$ 有兩個不相等的實根，則 $k$ 的取值範圍是 $(\\quad)$。",
        "options": [
          "A. $k > 36$",
          "B. $k > 9$",
          "C. $k = 9$",
          "D. $k < 36$",
          "E. $k < 9$"
        ],
        "knowledge": {
          "formulas": [
            "\\Delta = b^2 - 4ac > 0 \\iff \\text{有兩個不相等實根}"
          ],
          "points": [
            "<b>判別式符號</b>：$\\Delta > 0$（兩不等實根）；$\\Delta = 0$（兩相等實根）；$\\Delta < 0$（無實根）。"
          ],
          "pitfall": "題目要求「兩個不相等的實根」，因此是嚴格大於 $\\Delta > 0$，不包含等號！"
        },
        "solution": {
          "thinking": "代入二次方程判別式 $\\Delta = b^2 - 4ac > 0$ 求解 $k$。",
          "steps": [
            "由 $x^2 - 6x + k = 0$ 得 $a = 1, b = -6, c = k$。",
            "判別式 $\\Delta = (-6)^2 - 4(1)(k) = 36 - 4k > 0$。",
            "解得 $4k < 36 \\implies k < 9$。"
          ],
          "ans": "E",
          "quickTip": "配方視角：$x^2 - 6x + k = (x-3)^2 + (k - 9) = 0$，要使 $(x-3)^2 = 9 - k > 0$ 有兩解，必有 $k < 9$！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "多項式餘數定理 · 等比數列求和",
        "score": "4分",
        "q": "若多項式 $x^{1000} + x^{999} + x^{998} + \\cdots + x^2 + x + 1$ 除以 $x + 3$，則餘數為 $(\\quad)$。",
        "options": [
          "A. $\\frac{1}{4}$",
          "B. $3^{1000} + 1$",
          "C. $\\frac{1 - 3^{1001}}{3}$",
          "D. $\\frac{1 + 3^{1001}}{4}$",
          "E. $\\frac{1 + 3^{1001}}{3}$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{餘數定理：} P(x) \\text{ 除以 } (x - c) \\text{ 的餘數為 } P(c)",
            "S_n = \\frac{a_1(1 - q^n)}{1 - q} \\quad (q \\ne 1)"
          ],
          "points": [
            "<b>餘數定理</b>：除以 $x + 3 = x - (-3)$，故將 $x = -3$ 代入多項式。",
            "<b>項數確認</b>：從 $x^0$ 到 $x^{1000}$ 共有 $1000 - 0 + 1 = 1001$ 項！"
          ],
          "pitfall": "注意項數是 $1001$ 項而非 $1000$ 項，且 $(-3)^{1001} = -3^{1001}$，分母為 $1 - (-3) = 4$！"
        },
        "solution": {
          "thinking": "利用餘數定理求 $P(-3)$，再以等比數列求和公式計算。",
          "steps": [
            "設 $P(x) = 1 + x + x^2 + \\cdots + x^{1000}$。由餘數定理，所求餘數為 $P(-3)$。",
            "$P(-3) = 1 + (-3) + (-3)^2 + \\cdots + (-3)^{1000}$，這是首項為 $1$、公比為 $-3$、項數為 $1001$ 的等比數列之和。",
            "代入求和公式：$P(-3) = \\frac{1 \\cdot [1 - (-3)^{1001}]}{1 - (-3)} = \\frac{1 - (-3^{1001})}{4} = \\frac{1 + 3^{1001}}{4}$。"
          ],
          "ans": "D",
          "quickTip": "奇偶性檢查：$P(-3)$ 最高次項 $(-3)^{1000} = 3^{1000} > 0$，且與次高項合併均為正，故餘數必大於 $0$，先排除 C；分母 $1 - (-3) = 4$，直接鎖定 D！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "一元二次方程 · 韋達定理對稱式",
        "score": "4分",
        "q": "若 $\\alpha$ 和 $\\beta$ 為二次方程 $2x^2 - 5x + 1 = 0$ 的根，則 $\\alpha^2 + \\beta^2 = (\\quad)$。",
        "options": [
          "A. $\\frac{1}{4}$",
          "B. $\\frac{3}{4}$",
          "C. $\\frac{21}{4}$",
          "D. $\\frac{23}{4}$",
          "E. $\\frac{25}{4}$"
        ],
        "knowledge": {
          "formulas": [
            "\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}",
            "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta"
          ],
          "points": [
            "<b>完全平方公式變形</b>：將平方和轉化為「兩根之和」與「兩根之積」。"
          ],
          "pitfall": "別忘記首項係數 $a = 2$！切勿誤寫成 $\\alpha+\\beta = 5$ 或 $\\alpha\\beta = 1$。"
        },
        "solution": {
          "thinking": "由韋達定理求出 $\\alpha+\\beta$ 與 $\\alpha\\beta$，再利用恆等式計算 $\\alpha^2+\\beta^2$。",
          "steps": [
            "由韋達定理得 $\\alpha + \\beta = \\frac{5}{2}$，$\\alpha\\beta = \\frac{1}{2}$。",
            "因此 $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = \\left(\\frac{5}{2}\\right)^2 - 2\\left(\\frac{1}{2}\\right) = \\frac{25}{4} - 1 = \\frac{21}{4}$。"
          ],
          "ans": "C",
          "quickTip": "口算：$(\frac{5}{2})^2 - 1 = \frac{25}{4} - \frac{4}{4} = \frac{21}{4}$，選 C。"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "對數運算 · 換底公式與對數性質",
        "score": "4分",
        "q": "若 $\\log_a(ab) = x$，則 $\\log_b(ab) = (\\quad)$。",
        "options": [
          "A. $\\frac{x}{x + 1}$",
          "B. $\\frac{x}{x - 1}$",
          "C. $\\frac{1}{x}$",
          "D. $\\frac{x}{1 - x}$",
          "E. 以上皆非"
        ],
        "knowledge": {
          "formulas": [
            "\\log_a(ab) = \\log_a a + \\log_a b = 1 + \\log_a b",
            "\\log_b a = \\frac{1}{\\log_a b}"
          ],
          "points": [
            "<b>積的對數拆解</b>：將 $\\log_a(ab)$ 拆成 $1 + \\log_a b$。",
            "<b>倒數關係</b>：$\log_a b$ 與 $\\log_b a$ 互為倒數。"
          ],
          "pitfall": "切勿誤認為 $\\log_b(ab)$ 等於 $\\frac{1}{\\log_a(ab)} = \\frac{1}{x}$，兩者並不互為倒數！"
        },
        "solution": {
          "thinking": "先由 $\\log_a(ab) = x$ 求出 $\\log_a b$，取倒數得 $\\log_b a$，再代入 $\\log_b(ab) = \\log_b a + 1$。",
          "steps": [
            "已知 $\\log_a(ab) = \\log_a a + \\log_a b = 1 + \\log_a b = x$，故 $\\log_a b = x - 1$。",
            "由換底公式得 $\\log_b a = \\frac{1}{\\log_a b} = \\frac{1}{x - 1}$。",
            "因此 $\\log_b(ab) = \\log_b a + \\log_b b = \\frac{1}{x - 1} + 1 = \\frac{x}{x - 1}$。"
          ],
          "ans": "B",
          "quickTip": "特值檢驗：取 $a = 2, b = 4$，則 $\\log_2(8) = 3 = x$；所求 $\\log_4(8) = \\frac{3}{2}$。將 $x = 3$ 代入選項，只有 B. $\\frac{3}{3-1} = \\frac{3}{2}$ 符合！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "解析幾何 · 圓的切線方程",
        "score": "4分",
        "q": "若圓 $x^2 + y^2 + 2x - 6y - 15 = 0$ 和直線 $\\ell$ 相切於點 $(-4, -1)$，則直線 $\\ell$ 的方程為 $(\\quad)$。",
        "options": [
          "A. $4x - 3y + 13 = 0$",
          "B. $3x - 4y + 8 = 0$",
          "C. $4x - 3y - 13 = 0$",
          "D. $3x + 4y + 16 = 0$",
          "E. $3x + 4y - 16 = 0$"
        ],
        "knowledge": {
          "formulas": [
            "x^2 + y^2 + Dx + Ey + F = 0 \\implies \\text{圓心 } \\left(-\\frac{D}{2}, -\\frac{E}{2}\\right)",
            "\\text{過圓上一點 } (x_0, y_0) \\text{ 的切線：圓心與切點連線垂直於切線}"
          ],
          "points": [
            "<b>切線幾何性質</b>：半徑 $OP$ 垂直於切線 $\\ell$，故向量 $\\overrightarrow{OP}$ 即為切線 $\\ell$ 的法向量！"
          ],
          "pitfall": "求出圓心坐標 $(-1, 3)$ 時，符號務必取一般式一次項係數的一半再變號！"
        },
        "solution": {
          "thinking": "先配方找出圓心坐標，計算圓心到切點 $(-4, -1)$ 的斜率（或法向量），進而寫出切線方程。",
          "steps": [
            "將圓方程配方：$(x + 1)^2 + (y - 3)^2 = 1 + 9 + 15 = 25$，得圓心 $C(-1, 3)$，半徑 $r = 5$。",
            "切點 $P(-4, -1)$，向量 $\\overrightarrow{CP} = (-4 - (-1), -1 - 3) = (-3, -4)$。",
            "因切線 $\\ell \\perp CP$，故直線 $\\ell$ 的法向量為 $(3, 4)$，方程可設為 $3x + 4y + c = 0$。",
            "將切點 $P(-4, -1)$ 代入：$3(-4) + 4(-1) + c = 0 \\implies c = 16$。故切線方程為 $3x + 4y + 16 = 0$。"
          ],
          "ans": "D",
          "quickTip": "代入點 $(-4, -1)$ 檢驗：A 得 $-16+3+13=0$，B 得 $-12+4+8=0$，D 得 $-12-4+16=0$。再看圓心 $(-1,3)$ 到 $P(-4,-1)$ 向量為 $(-3,-4)$，法向量必平行 $(3,4)$，只有 D 的法向量是 $(3,4)$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              ⭕ 動態探究：圓 $(x+1)^2+(y-3)^2=25$ 與過點 $P$ 的切線
            </div>
            <div id="vis-q8" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>切點角度 $\\theta$：</label>
              <input type="range" id="q8Slider" min="0" max="360" value="233" step="1">
              <span class="ival" id="q8Val">233° (題目點 P)</span>
            </div>
            <div class="step-txt" id="q8Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-q8');
          const slider = host.querySelector('#q8Slider');
          const valLbl = host.querySelector('#q8Val');
          const info = host.querySelector('#q8Info');

          function update(deg) {
            const rad = deg * Math.PI / 180;
            const px = -1 + 5 * Math.cos(rad);
            const py = 3 + 5 * Math.sin(rad);
            const W = 340, H = 220, ox = 185, oy = 135, sc = 17;
            const sx = x => ox + x * sc;
            const sy = y => oy - y * sc;
            const cx = sx(-1), cy = sy(3), ppx = sx(px), ppy = sy(py);
            const tx = -Math.sin(rad), ty = Math.cos(rad);
            const t1x = sx(px - tx * 6), t1y = sy(py - ty * 6);
            const t2x = sx(px + tx * 6), t2y = sy(py + ty * 6);

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#cbd5e1" stroke-width="1.3"/>
                <circle cx="${cx}" cy="${cy}" r="${5*sc}" fill="rgba(37,99,235,0.07)" stroke="#2563eb" stroke-width="2.2"/>
                <line x1="${cx}" y1="${cy}" x2="${ppx}" y2="${ppy}" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
                <line x1="${t1x}" y1="${t1y}" x2="${t2x}" y2="${t2y}" stroke="#e11d48" stroke-width="2.2"/>
                <circle cx="${cx}" cy="${cy}" r="3.5" fill="#2563eb"/>
                <text x="${cx+6}" y="${cy-6}" font-size="11" font-weight="700" fill="#2563eb">C(-1,3)</text>
                <circle cx="${ppx}" cy="${ppy}" r="4.5" fill="#e11d48"/>
                <text x="${ppx-10}" y="${ppy+15}" font-size="11" font-weight="700" fill="#e11d48">P(${px.toFixed(1)}, ${py.toFixed(1)})</text>
              </svg>
            `;
            const isTarget = Math.abs(px + 4) < 0.15 && Math.abs(py + 1) < 0.15;
            valLbl.textContent = `${deg}°` + (isTarget ? ' ★ 題目點 P(-4,-1)' : '');
            info.innerHTML = isTarget
              ? '<b style="color:#e11d48;">★ 當 $P=(-4,-1)$ 時，法向量 $\\overrightarrow{CP}=(-3,-4)$，切線為 $3x+4y+16=0$</b>'
              : '拖動滑桿觀察半徑 $CP$ 始終與切線 $\\ell$ 垂直';
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(233);
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "函數性質 · 奇偶性整體代換",
        "score": "4分",
        "q": "設 $f(x) = ax^3 - 8x^2 + bx - 4$，其中 $a$ 和 $b$ 是常數。若 $f(2) = -6$，則 $f(-2) = (\\quad)$。",
        "options": [
          "A. 6",
          "B. 36",
          "C. 66",
          "D. $-36$",
          "E. $-66$"
        ],
        "knowledge": {
          "formulas": [
            "g(x) = ax^3 + bx \\text{ 為奇函數，滿足 } g(-x) = -g(x)",
            "f(x) + f(-x) = -16x^2 - 8"
          ],
          "points": [
            "<b>奇偶拆項技巧</b>：無需分別求出 $a$ 和 $b$，直接計算 $f(x) + f(-x)$ 即可消去所有奇次項！"
          ],
          "pitfall": "計算 $-8(-2)^2 = -32$ 時，注意負號在平方外面，結果仍是負數 $-32$！"
        },
        "solution": {
          "thinking": "觀察 $f(x)$ 的奇次項與偶次項，將 $f(2) + f(-2)$ 相加消去未知數 $a, b$。",
          "steps": [
            "計算 $f(2) + f(-2)$：",
            "$f(2) = 8a - 8(4) + 2b - 4 = 8a + 2b - 36$。",
            "$f(-2) = -8a - 8(4) - 2b - 4 = -(8a + 2b) - 36$。",
            "兩式相加得 $f(2) + f(-2) = -72$。",
            "代入 $f(2) = -6$，得 $f(-2) = -72 - (-6) = -66$。"
          ],
          "ans": "E",
          "quickTip": "特值秒殺：因 $a, b$ 為任意常數不影響結果，直接設 $a = 0$，則 $f(2) = -36 + 2b = -6 \\implies b = 15$，立即算出 $f(-2) = -36 - 30 = -66$！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "排列組合 · 至少型分類計數",
        "score": "4分",
        "q": "若從 6 名男生和 4 名女生中選出 5 人組成一個委員會，其中必須包括至少 3 名男生和至少 1 名女生，則有 $(\\quad)$ 種不同的組合方式。",
        "options": [
          "A. 180",
          "B. 200",
          "C. 240",
          "D. 252",
          "E. 280"
        ],
        "knowledge": {
          "formulas": [
            "C_n^k = \\frac{n!}{k!(n-k)!}"
          ],
          "points": [
            "<b>分類討論</b>：選 5 人且「至少 3 男、至少 1 女」，僅有兩種人數分配：(3男2女) 與 (4男1女)。"
          ],
          "pitfall": "切勿忘記「至少 1 名女生」的限制，5男0女是不符合題意的！"
        },
        "solution": {
          "thinking": "依男生與女生人數分類計算組合數後相加。",
          "steps": [
            "情況一：3 名男生與 2 名女生，組合數為 $C_6^3 \\cdot C_4^2 = 20 \\times 6 = 120$。",
            "情況二：4 名男生與 1 名女生，組合數為 $C_6^4 \\cdot C_4^1 = 15 \\times 4 = 60$。",
            "由加法原理，共有 $120 + 60 = 180$ 種不同的組合方式。"
          ],
          "ans": "A",
          "quickTip": "注意總組合數 $C_{10}^5 = 252$，扣掉不符合的（5男0女 $C_6^5=6$、2男3女 $C_6^2 C_4^3 = 60$、1男4女 $C_6^1 C_4^4 = 6$），即 $252 - 6 - 60 - 6 = 180$，雙重驗證！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "無理方程 · 換元法或共軛有理化",
        "score": "4分",
        "q": "無理方程 $\\sqrt{3x^2 - 4x + 1} - \\sqrt{3x^2 - 2x + 4} = -1$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $\\{0\\}$",
          "B. $\\{1\\}$",
          "C. $\\{0, 2\\}$",
          "D. $\\{0, 3\\}$",
          "E. 以上皆非"
        ],
        "knowledge": {
          "formulas": [
            "(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B"
          ],
          "points": [
            "<b>選擇題驗證優先</b>：將選項中的數值直接代入無理方程，既快又不會產生增根誤判。",
            "<b>正統解法</b>：移項後兩邊平方，最後務必驗根！"
          ],
          "pitfall": "無理方程平方後容易產生增根，解出 $x$ 後一定要代回原方程檢查是否滿足右邊為 $-1$！"
        },
        "solution": {
          "thinking": "移項兩邊平方消去根號，或利用共軛相乘求兩根式之和，再解二次方程並驗根。",
          "steps": [
            "移項得 $\\sqrt{3x^2 - 4x + 1} + 1 = \\sqrt{3x^2 - 2x + 4}$。",
            "兩邊平方：$3x^2 - 4x + 1 + 2\\sqrt{3x^2 - 4x + 1} + 1 = 3x^2 - 2x + 4$。",
            "化簡得 $2\\sqrt{3x^2 - 4x + 1} = 2x + 2 \\implies \\sqrt{3x^2 - 4x + 1} = x + 1$（需 $x + 1 \\ge 0$）。",
            "再平方：$3x^2 - 4x + 1 = x^2 + 2x + 1 \\implies 2x^2 - 6x = 0 \\implies x = 0$ 或 $x = 3$。",
            "檢驗：$x = 0$ 時，$\\sqrt{1} - \\sqrt{4} = -1$（成立）；$x = 3$ 時，$\\sqrt{16} - \\sqrt{25} = 4 - 5 = -1$（成立）。故解集為 $\\{0, 3\\}$。"
          ],
          "ans": "D",
          "quickTip": "直接代入選項中的 $0, 1, 2, 3$：$x=0 \\implies 1-2=-1$（對）；$x=3 \\implies 4-5=-1$（對），秒選 D！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "三角函數 · 誘導公式與二倍角化簡",
        "score": "4分",
        "q": "若 $\\tan\\left(\\frac{9\\pi}{4} + x\\right) = -7$，則 $\\frac{1 - \\sin 2x}{\\cos 2x} = (\\quad)$。",
        "options": [
          "A. $-\\frac{1}{7}$",
          "B. $-7$",
          "C. $2$",
          "D. $\\frac{1}{5}$",
          "E. $-5$"
        ],
        "knowledge": {
          "formulas": [
            "\\tan(\\alpha + 2\\pi) = \\tan \\alpha",
            "\\frac{1 - \\sin 2x}{\\cos 2x} = \\frac{(\\cos x - \\sin x)^2}{\\cos^2 x - \\sin^2 x} = \\frac{\\cos x - \\sin x}{\\cos x + \\sin x} = \\frac{1 - \\tan x}{1 + \\tan x}"
          ],
          "points": [
            "<b>週期化簡</b>：$\\frac{9\\pi}{4} = 2\\pi + \\frac{\\pi}{4}$，利用正切週期 $\\pi$ 化簡為 $\\tan\\left(\\frac{\\pi}{4} + x\\right) = -7$。",
            "<b>兩角和正切公式</b>：$\\tan\\left(\\frac{\\pi}{4} + x\\right) = \\frac{1 + \\tan x}{1 - \\tan x}$。"
          ],
          "pitfall": "注意分子與分母順序：$\\tan\\left(\\frac{\\pi}{4} + x\\right) = \\frac{1 + \\tan x}{1 - \\tan x}$，而目標式是 $\\frac{1 - \\tan x}{1 + \\tan x}$，兩者互為倒數！"
        },
        "solution": {
          "thinking": "化簡已知的正切條件與目標三角分式，發現兩者剛好互為倒數。",
          "steps": [
            "由正切函數週期性：$\\tan\\left(\\frac{9\\pi}{4} + x\\right) = \\tan\\left(2\\pi + \\frac{\\pi}{4} + x\\right) = \\tan\\left(\\frac{\\pi}{4} + x\\right) = \\frac{1 + \\tan x}{1 - \\tan x} = -7$。",
            "化簡目標式：$\\frac{1 - \\sin 2x}{\\cos 2x} = \\frac{\\cos^2 x - 2\\sin x\\cos x + \\sin^2 x}{\\cos^2 x - \\sin^2 x} = \\frac{(\\cos x - \\sin x)^2}{(\\cos x - \\sin x)(\\cos x + \\sin x)} = \\frac{\\cos x - \\sin x}{\\cos x + \\sin x}$。",
            "分子分母同除以 $\\cos x$，得 $\\frac{1 - \\tan x}{1 + \\tan x} = \\frac{1}{\\tan\\left(\\frac{\\pi}{4} + x\\right)} = -\\frac{1}{7}$。"
          ],
          "ans": "A",
          "quickTip": "記住經典結論：$\\frac{1 - \\sin 2x}{\\cos 2x} = \\tan\\left(\\frac{\\pi}{4} - x\\right) = \\cot\\left(\\frac{\\pi}{4} + x\\right) = \\frac{1}{-7} = -\\frac{1}{7}$，5 秒完成！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "等比數列 · 前 n 項和與公比性質",
        "score": "4分",
        "q": "設等比數列 $\\{a_n\\}_{n=1}^{\\infty}$ 的前 $n$ 項和為 $S_n$。若 $2S_3 = a_4 - a_1$，$a_3 + a_5 = 7$，則 $a_5 + a_7 = (\\quad)$。",
        "options": [
          "A. 5",
          "B. 7",
          "C. 21",
          "D. 63",
          "E. 35"
        ],
        "knowledge": {
          "formulas": [
            "a_4 - a_1 = a_1(q^3 - 1) = a_1(q - 1)(1 + q + q^2)",
            "S_3 = a_1(1 + q + q^2)"
          ],
          "points": [
            "<b>公比提取技巧</b>：$a_5 + a_7 = q^2(a_3 + a_5)$，無需求出 $a_1$，只需求出 $q^2$ 即可！",
            "<b>立方差分解</b>：$a_4 - a_1 = (q - 1)S_3$ 對任意公比 $q$ 均成立。"
          ],
          "pitfall": "在實數等比數列中，$1 + q + q^2 = \\left(q + \\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0$ 恆成立，因此可直接兩邊約去 $S_3$！"
        },
        "solution": {
          "thinking": "利用 $a_4 - a_1 = (q - 1)S_3$ 直接求出公比 $q$，再乘以 $q^2$ 得到 $a_5 + a_7$。",
          "steps": [
            "由等比數列性質，$S_3 = a_1(1 + q + q^2)$，且 $a_4 - a_1 = a_1(q^3 - 1) = a_1(q - 1)(1 + q + q^2) = (q - 1)S_3$。",
            "代入 $2S_3 = a_4 - a_1$，得 $2S_3 = (q - 1)S_3$。",
            "因 $a_3 + a_5 = 7 \\ne 0$ 且實數域中 $1 + q + q^2 > 0$，故 $S_3 \\ne 0$，兩邊約去得 $q - 1 = 2 \\implies q = 3$。",
            "因此 $a_5 + a_7 = q^2(a_3 + a_5) = 3^2 \\times 7 = 63$。"
          ],
          "ans": "D",
          "quickTip": "記住等比數列前後項差與和的關係：$a_{k+1} - a_1 = (q - 1)S_k$，直接得 $q - 1 = 2 \\implies q = 3$，故 $7 \\times 9 = 63$！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "二次函數 · 單調性與對稱軸範圍",
        "score": "4分",
        "q": "設二次函數 $f(x) = -3x^2 + 2(a - 1)x + 2$，$a \\in \\mathbb{R}$。若對任意不同的 $x_1, x_2 \\in (-1, +\\infty)$ 皆有 $(x_1 - x_2)(f(x_1) - f(x_2)) < 0$，則 $a$ 的取值範圍為 $(\\quad)$。",
        "options": [
          "A. $[-2, +\\infty)$",
          "B. $(-\\infty, -2]$",
          "C. $[-1, +\\infty)$",
          "D. $(-\\infty, -1]$",
          "E. $[-2, -1]$"
        ],
        "knowledge": {
          "formulas": [
            "(x_1 - x_2)(f(x_1) - f(x_2)) < 0 \\iff f(x) \\text{ 在該區間嚴格單調遞減}",
            "\\text{拋物線對稱軸：} x = -\\frac{b}{2a}"
          ],
          "points": [
            "<b>單調性等價刻畫</b>：自變量與函數值變化方向相反，即函數遞減。",
            "<b>開口向下拋物線</b>：在對稱軸右側遞減，故要求區間 $(-1, +\\infty)$ 完全位於對稱軸右側。"
          ],
          "pitfall": "對稱軸恰好等於端點 $-1$ 時，拋物線在 $(-1, +\\infty)$ 上仍然嚴格遞減，所以等號是可以取到的！"
        },
        "solution": {
          "thinking": "翻譯單調性條件，計算拋物線對稱軸並使其小於或等於區間左端點 $-1$。",
          "steps": [
            "條件 $(x_1 - x_2)(f(x_1) - f(x_2)) < 0$ 表示 $f(x)$ 在 $(-1, +\\infty)$ 上嚴格單調遞減。",
            "二次函數 $f(x) = -3x^2 + 2(a - 1)x + 2$ 開口向下（$-3 < 0$），其對稱軸為 $x = -\\frac{2(a-1)}{2(-3)} = \\frac{a - 1}{3}$，在 $\\left[\\frac{a-1}{3}, +\\infty\\right)$ 上單調遞減。",
            "要使 $(-1, +\\infty) \\subseteq \\left[\\frac{a-1}{3}, +\\infty\\right)$，必須滿足 $\\frac{a - 1}{3} \\le -1$。",
            "解得 $a - 1 \\le -3 \\implies a \\le -2$，即 $a \\in (-\\infty, -2]$。"
          ],
          "ans": "B",
          "quickTip": "開口向下求遞減區間，直接用導數 $f'(x) = -6x + 2(a-1) \\le 0$ 對所有 $x > -1$ 成立，即 $2(a-1) \\le 6(-1) = -6 \\implies a \\le -2$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📉 動態探究：對稱軸 $x=\\frac{a-1}{3}$ 與區間 $(-1,+\\infty)$ 單調性
            </div>
            <div id="vis-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>參數 $a$ 值：</label>
              <input type="range" id="q14Slider" min="-40" max="20" value="-20" step="2">
              <span class="ival" id="q14Val">a = -2.0</span>
            </div>
            <div class="step-txt" id="q14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-q14');
          const slider = host.querySelector('#q14Slider');
          const valLbl = host.querySelector('#q14Val');
          const info = host.querySelector('#q14Info');

          function update(v) {
            const a = v / 10;
            const sym = (a - 1) / 3;
            const f = x => -3 * x * x + 2 * (a - 1) * x + 2;
            const W = 340, H = 210, ox = 180, oy = 115, scx = 34, scy = 8;
            const sx = x => ox + x * scx;
            const sy = y => oy - y * scy;
            let path = '';
            for (let x = -4.2; x <= 2.8; x += 0.1) {
              const p = `${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`;
              path += (path === '' ? 'M' : 'L') + p;
            }
            const ok = sym <= -1 + 1e-6;
            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <rect x="${sx(-1)}" y="10" width="${W-10-sx(-1)}" height="${H-20}" fill="${ok ? 'rgba(5,150,105,0.08)' : 'rgba(225,29,72,0.08)'}"/>
                <line x1="10" y1="${oy}" x2="${W-10}" y2="${oy}" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="${sx(-1)}" y1="10" x2="${sx(-1)}" y2="${H-10}" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
                <text x="${sx(-1)+4}" y="24" font-size="10.5" font-weight="700" fill="#059669">x = -1</text>
                <line x1="${sx(sym)}" y1="10" x2="${sx(sym)}" y2="${H-10}" stroke="#2563eb" stroke-width="1.8"/>
                <text x="${sx(sym)-42}" y="38" font-size="10.5" font-weight="700" fill="#2563eb">軸 x=${sym.toFixed(2)}</text>
                <path d="${path}" fill="none" stroke="${ok ? '#2563eb' : '#e11d48'}" stroke-width="2.4"/>
              </svg>
            `;
            valLbl.textContent = `a = ${a.toFixed(1)}`;
            info.innerHTML = ok
              ? `<span style="color:#059669; font-weight:800;">✓ 對稱軸 $x=${sym.toFixed(2)} \\le -1$，在 $(-1,+\\infty)$ 嚴格遞減！</span>`
              : `<span style="color:#e11d48; font-weight:800;">✗ 對稱軸 $x=${sym.toFixed(2)} > -1$，區間內先增後減，不合題意！</span>`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(-20);
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "分段函數與複合函數 · 值域分析",
        "score": "4分",
        "q": "設 $f(x) = \\begin{cases} \\sqrt{|x|}, & |x| \\ge 4 \\\\ x, & |x| < 4 \\end{cases}$ 且 $g(x)$ 是二次函數。若複合函數 $f(g(x))$ 的值域是 $[0, +\\infty)$，則 $g(x)$ 的值域為 $(\\quad)$。",
        "options": [
          "A. $(-\\infty, -4] \\cup [0, +\\infty)$",
          "B. $(-\\infty, -4] \\cup [4, +\\infty)$",
          "C. $[0, +\\infty)$",
          "D. $[4, +\\infty)$",
          "E. $[-4, +\\infty)$"
        ],
        "knowledge": {
          "formulas": [
            "g(x) = ax^2 + bx + c \\text{ 之值域必為單一無界閉區間 } [m, +\\infty) \\text{ 或 } (-\\infty, M]"
          ],
          "points": [
            "<b>二次函數值域連續性</b>：二次函數圖像是一條拋物線，值域不可能是兩段斷開區間的並集，先排除 A、B！",
            "<b>分段檢驗</b>：當 $u \\in (-4, 0)$ 時 $f(u) = u < 0$；當 $u \\ge 4$ 時 $f(u) = \\sqrt{u} \\ge 2$。"
          ],
          "pitfall": "若 $g(x)$ 值域為 $[4, +\\infty)$，則 $f(g(x))$ 只能取到 $[2, +\\infty)$，漏掉了 $[0, 2)$！"
        },
        "solution": {
          "thinking": "分析外層函數 $f(u)$ 輸出 $[0, +\\infty)$ 時對內層輸入 $u = g(x)$ 的限制，並結合二次函數值域必為單一閉區間的性質。",
          "steps": [
            "分析 $f(u)$ 在各區間的取值：",
            "① 當 $u \\in (-4, 0)$ 時，$f(u) = u \\in (-4, 0)$（含負值，不可被 $g(x)$ 取到）；",
            "② 當 $u \\in [0, 4)$ 時，$f(u) = u \\in [0, 4)$；",
            "③ 當 $u \\in [4, +\\infty)$ 時，$f(u) = \\sqrt{u} \\in [2, +\\infty)$；",
            "④ 當 $u \\in (-\\infty, -4]$ 時，$f(u) = \\sqrt{-u} \\in [2, +\\infty)$。",
            "因 $g(x)$ 為二次函數，其值域必為 $[m, +\\infty)$ 或 $(-\\infty, M]$ 之一。為使 $f(g(x))$ 值域恰為 $[0, +\\infty)$，必須取到 $[0, 2)$（這要求 $g(x)$ 值域包含 $[0, 2)$），且不能取到 $(-4, 0)$，同時要能取到任意大的正數。故 $g(x)$ 的值域只能是 $[0, +\\infty)$。"
          ],
          "ans": "C",
          "quickTip": "排除法秒殺：二次函數值域不會是兩段並集（排除 A、B）；若選 D $[4,+\\infty)$ 則 $f(g(x)) \\ge 2$ 取不到 $0$；若選 E $[-4,+\\infty)$ 則 $g(x)=-1$ 時 $f(-1)=-1 < 0$ 超出範圍。只剩 C！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "解答題 第1題",
        "topic": "機率統計 · 獨立事件分布列與條件組合機率",
        "score": "8分",
        "q": "A 和 B 兩隊參加射擊比賽，每隊 3 人，每人射擊一次。擊中目標者為本隊贏得一分，否則零分。假設 A 隊中 3 人擊中目標的概率分別為 $\\frac{3}{4}, \\frac{2}{3}$ 和 $\\frac{1}{2}$，B 隊中各人擊中目標的概率均為 $\\frac{3}{4}$。假設隊員能否擊中目標相互之間沒有影響。<br>(a) 填寫下面表格中 A 隊得分的概率（用最簡分數表示）。(4分)<br><table style=\"margin:6px auto; border-collapse:collapse; text-align:center; font-size:0.9em;\"><tr><th style=\"border:1px solid #94a3b8; padding:4px 12px;\">A 隊得分</th><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">0</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">1</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">2</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">3</td></tr><tr><th style=\"border:1px solid #94a3b8; padding:4px 12px;\">概率</th><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">$\\frac{1}{24}$</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">？</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">？</td><td style=\"border:1px solid #94a3b8; padding:4px 12px;\">$\\frac{1}{4}$</td></tr></table>(b) 求事件「A 和 B 兩隊得分之和等於 3，且 B 隊得分高於 A 隊的得分」的概率。(4分)",
        "knowledge": {
          "formulas": [
            "P(A=1) = p_1(1-p_2)(1-p_3) + (1-p_1)p_2(1-p_3) + (1-p_1)(1-p_2)p_3",
            "P(B=k) = C_3^k \\left(\\frac{3}{4}\\right)^k \\left(\\frac{1}{4}\\right)^{3-k}"
          ],
          "points": [
            "<b>A 隊為不同概率獨立事件</b>：不可直接套用二項分布公式，需分情況列出。",
            "<b>B 隊為二項分布</b>：$B \\sim B\\left(3, \\frac{3}{4}\\right)$。",
            "<b>事件拆解</b>：「$A+B=3$ 且 $B>A$」僅包含 $(A=0, B=3)$ 與 $(A=1, B=2)$ 兩種互斥情況。"
          ],
          "pitfall": "填完表格後務必驗證四項概率之和 $\\frac{1}{24} + P(A=1) + P(A=2) + \\frac{1}{4} = 1$，確保計算零失誤！"
        },
        "solution": {
          "thinking": "(a) 按獨立事件乘法公式分別算出 A 隊得 1 分與 2 分的概率；(b) 列出滿足 $A+B=3$ 且 $B>A$ 的兩種組合並相加。",
          "steps": [
            "(a) A 隊 3 人未擊中的概率分別為 $\\frac{1}{4}, \\frac{1}{3}, \\frac{1}{2}$。",
            "$P(A=1) = \\frac{3}{4}\\cdot\\frac{1}{3}\\cdot\\frac{1}{2} + \\frac{1}{4}\\cdot\\frac{2}{3}\\cdot\\frac{1}{2} + \\frac{1}{4}\\cdot\\frac{1}{3}\\cdot\\frac{1}{2} = \\frac{3 + 2 + 1}{24} = \\frac{6}{24} = \\frac{1}{4}$。",
            "$P(A=2) = \\frac{3}{4}\\cdot\\frac{2}{3}\\cdot\\frac{1}{2} + \\frac{3}{4}\\cdot\\frac{1}{3}\\cdot\\frac{1}{2} + \\frac{1}{4}\\cdot\\frac{2}{3}\\cdot\\frac{1}{2} = \\frac{6 + 3 + 2}{24} = \\frac{11}{24}$。",
            "（驗算：$\\frac{1}{24} + \\frac{6}{24} + \\frac{11}{24} + \\frac{6}{24} = 1$。）",
            "(b) 因 $A + B = 3$ 且 $B > A$，僅有兩種情況：$(A=0, B=3)$ 與 $(A=1, B=2)$。",
            "① $P(A=0, B=3) = P(A=0) \\cdot P(B=3) = \\frac{1}{24} \\times \\left(\\frac{3}{4}\\right)^3 = \\frac{1}{24} \\times \\frac{27}{64} = \\frac{9}{512}$。",
            "② $P(A=1, B=2) = P(A=1) \\cdot P(B=2) = \\frac{1}{4} \\times C_3^2 \\left(\\frac{3}{4}\\right)^2 \\left(\\frac{1}{4}\\right) = \\frac{1}{4} \\times \\frac{27}{64} = \\frac{27}{256}$。",
            "故所求總概率為 $\\frac{9}{512} + \\frac{27}{256} = \\frac{9 + 54}{512} = \\frac{63}{512}$。"
          ],
          "ans": "(a) $P(A=1) = \\frac{1}{4}$，$P(A=2) = \\frac{11}{24}$；(b) $\\frac{63}{512}$",
          "quickTip": "算完 $P(A=1)=\\frac{1}{4}$ 後，直接用 $1 - \\frac{1}{24} - \\frac{1}{4} - \\frac{1}{4} = \\frac{11}{24}$ 即可得 $P(A=2)$！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "解答題 第2題",
        "topic": "二次函數與解析幾何 · 將軍飲馬最短路徑",
        "score": "8分",
        "q": "考慮二次函數 $y = -x^2 + 4x + 5$。該函數圖像與 $y$ 軸的交點為 $P$ 且頂點為 $Q$。<br>(a) 求點 $P$ 和點 $Q$ 的坐標。(3分)<br>(b) 設 $M$ 為 $x$ 軸上任意一點。求 $|PM| + |QM|$ 的最小值，並求此時 $M$ 的坐標。(5分)",
        "knowledge": {
          "formulas": [
            "y = -x^2 + 4x + 5 = -(x - 2)^2 + 9",
            "|PM| + |QM| = |P'M| + |QM| \\ge |P'Q|"
          ],
          "points": [
            "<b>將軍飲馬模型</b>：兩定點 $P, Q$ 在 $x$ 軸同側，作其中一點 $P(0, 5)$ 關於 $x$ 軸的對稱點 $P'(0, -5)$，連接 $P'Q$ 與 $x$ 軸的交點即為所求 $M$！"
          ],
          "pitfall": "對稱點 $P'$ 是關於 $x$ 軸對稱，即「橫坐標不變、縱坐標變號」：$P(0,5) \\to P'(0,-5)$！"
        },
        "solution": {
          "thinking": "(a) 令 $x=0$ 得 $P$，配方得頂點 $Q$；(b) 利用對稱性將折線和轉化為兩點間線段長。",
          "steps": [
            "(a) 令 $x = 0$，得 $y = 5$，故 $P(0, 5)$。",
            "配方得 $y = -(x^2 - 4x + 4) + 9 = -(x - 2)^2 + 9$，故頂點坐標為 $Q(2, 9)$。",
            "(b) 作點 $P(0, 5)$ 關於 $x$ 軸的對稱點 $P'(0, -5)$，則對 $x$ 軸上任意點 $M$ 恆有 $|PM| = |P'M|$。",
            "因此 $|PM| + |QM| = |P'M| + |QM| \\ge |P'Q|$，當且僅當 $P', M, Q$ 三點共線時取等號。",
            "最小值為 $|P'Q| = \\sqrt{(2 - 0)^2 + (9 - (-5))^2} = \\sqrt{4 + 196} = \\sqrt{200} = 10\\sqrt{2}$。",
            "直線 $P'Q$ 的斜率為 $\\frac{9 - (-5)}{2 - 0} = 7$，方程為 $y = 7x - 5$。",
            "令 $y = 0$，得 $x = \\frac{5}{7}$，故此時 $M$ 的坐標為 $\\left(\\frac{5}{7}, 0\\right)$。"
          ],
          "ans": "(a) $P(0, 5), Q(2, 9)$；(b) 最小值 $10\\sqrt{2}$，$M\\left(\\frac{5}{7}, 0\\right)$",
          "quickTip": "求 $M$ 橫坐標可用相似三角形比值：$x_M = \\frac{5}{5+9} \\times 2 = \\frac{5}{7}$，免寫直線方程！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：將軍飲馬 $|PM|+|QM|$ 最短路徑
            </div>
            <div id="vis-q2-std" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>動點 $M(x,0)$：</label>
              <input type="range" id="q2StdSlider" min="-10" max="30" value="7" step="1">
              <span class="ival" id="q2StdVal">x = 0.7</span>
            </div>
            <div class="step-txt" id="q2StdInfo" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-q2-std');
          const slider = host.querySelector('#q2StdSlider');
          const valLbl = host.querySelector('#q2StdVal');
          const info = host.querySelector('#q2StdInfo');

          function update(v) {
            const xm = v / 10;
            const d1 = Math.hypot(xm - 0, 5);
            const d2 = Math.hypot(2 - xm, 9);
            const total = d1 + d2;
            const minVal = 10 * Math.SQRT2;
            const W = 340, H = 220, ox = 110, oy = 140, scx = 34, scy = 11;
            const sx = x => ox + x * scx;
            const sy = y => oy - y * scy;
            let para = '';
            for (let x = -1.2; x <= 5.2; x += 0.15) {
              const y = -x * x + 4 * x + 5;
              const p = `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
              para += (para === '' ? 'M' : 'L') + p;
            }
            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.4"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.4"/>
                <path d="${para}" fill="none" stroke="#93c5fd" stroke-width="2"/>
                <line x1="${sx(0)}" y1="${sy(-5)}" x2="${sx(2)}" y2="${sy(9)}" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
                <line x1="${sx(0)}" y1="${sy(5)}" x2="${sx(xm)}" y2="${sy(0)}" stroke="#e11d48" stroke-width="2.2"/>
                <line x1="${sx(xm)}" y1="${sy(0)}" x2="${sx(2)}" y2="${sy(9)}" stroke="#e11d48" stroke-width="2.2"/>
                <line x1="${sx(0)}" y1="${sy(-5)}" x2="${sx(xm)}" y2="${sy(0)}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3,2"/>
                <circle cx="${sx(0)}" cy="${sy(5)}" r="4" fill="#2563eb"/>
                <text x="${sx(0)-34}" y="${sy(5)+4}" font-size="10.5" font-weight="700" fill="#2563eb">P(0,5)</text>
                <circle cx="${sx(0)}" cy="${sy(-5)}" r="4" fill="#059669"/>
                <text x="${sx(0)-42}" y="${sy(-5)+4}" font-size="10.5" font-weight="700" fill="#059669">P'(0,-5)</text>
                <circle cx="${sx(2)}" cy="${sy(9)}" r="4" fill="#2563eb"/>
                <text x="${sx(2)+6}" y="${sy(9)+4}" font-size="10.5" font-weight="700" fill="#2563eb">Q(2,9)</text>
                <circle cx="${sx(xm)}" cy="${sy(0)}" r="4.5" fill="#e11d48"/>
                <text x="${sx(xm)+5}" y="${sy(0)+13}" font-size="10.5" font-weight="700" fill="#e11d48">M(${xm.toFixed(1)},0)</text>
              </svg>
            `;
            const isMin = Math.abs(xm - 5 / 7) < 0.06;
            valLbl.textContent = `x = ${xm.toFixed(2)}` + (isMin ? ' (最優)' : '');
            info.innerHTML = `$|PM| + |QM| = <b>${total.toFixed(3)}</b>$（理論最小值 $10\\sqrt{2} \\approx ${minVal.toFixed(3)}$）` +
              (isMin ? '<br><span style="color:#059669; font-weight:800;">★ $P\', M, Q$ 三點共線，路徑最短！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(7);
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "解答題 第3題",
        "topic": "數列與不等式 · 等差數列與裂項相消",
        "score": "8分",
        "q": "已知 $S_n$ 為等差數列 $\\{a_n\\}_{n=1}^{\\infty}$ 的前 $n$ 項和，$a_5 = 44$ 且 $S_5 = 140$。<br>(a) 求數列 $\\{a_n\\}_{n=1}^{\\infty}$ 的通項公式。(3分)<br>(b) 設 $b_n = \\frac{1}{S_n}$，數列 $\\{b_n\\}_{n=1}^{\\infty}$ 的前 $n$ 項和為 $T_n$。求 $T_n$ 的表達式。(3分)<br>(c) 證明 $\\frac{1}{12} \\le T_n < \\frac{3}{16}$。(2分)",
        "knowledge": {
          "formulas": [
            "S_n = \\frac{n(a_1 + a_n)}{2} = na_1 + \\frac{n(n-1)}{2}d",
            "\\frac{1}{k(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)"
          ],
          "points": [
            "<b>隔項裂項相消</b>：分母為 $4k(k+2)$，相差 $2$，故前兩項 $\\frac{1}{1}, \\frac{1}{2}$ 與最後兩項 $-\\frac{1}{n+1}, -\\frac{1}{n+2}$ 會保留下來！",
            "<b>數列單調性證下界</b>：因每項 $b_n > 0$，故 $T_n$ 嚴格遞增，最小值在首項 $T_1$ 處取得。"
          ],
          "pitfall": "裂項相消時分母相差 $2$，展開後別漏了留下「兩頭各兩項」：$\\frac{1}{1} + \\frac{1}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}$！"
        },
        "solution": {
          "thinking": "(a) 聯立方程求首項 $a_1$ 與公差 $d$；(b) 求 $S_n$ 後用裂項相消求 $T_n$；(c) 利用 $T_n$ 的單調遞增性與極限上界證明不等式。",
          "steps": [
            "(a) 由 $a_5 = a_1 + 4d = 44$ 及 $S_5 = \\frac{5(a_1 + a_5)}{2} = 140 \\implies a_1 + 44 = 56$，解得 $a_1 = 12$，$d = 8$。",
            "故通項公式為 $a_n = 12 + 8(n - 1) = 8n + 4$。",
            "(b) $S_n = \\frac{n(12 + 8n + 4)}{2} = 4n(n + 2)$，因此 $b_n = \\frac{1}{4n(n + 2)} = \\frac{1}{8}\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)$。",
            "$T_n = \\sum_{k=1}^n b_k = \\frac{1}{8}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{2} - \\frac{1}{4}\\right) + \\cdots + \\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)\\right] = \\frac{1}{8}\\left(\\frac{3}{2} - \\frac{1}{n + 1} - \\frac{1}{n + 2}\\right) = \\frac{3}{16} - \\frac{1}{8}\\left(\\frac{1}{n + 1} + \\frac{1}{n + 2}\\right)$。",
            "(c) 因為 $\\frac{1}{n + 1} + \\frac{1}{n + 2} > 0$，所以 $T_n < \\frac{3}{16}$。",
            "又因每項 $b_n = \\frac{1}{4n(n + 2)} > 0$，故 $T_n$ 隨 $n$ 單調遞增，因此 $T_n \\ge T_1 = b_1 = \\frac{1}{12}$。綜上，$\\frac{1}{12} \\le T_n < \\frac{3}{16}$。"
          ],
          "ans": "(a) $a_n = 8n + 4$；(b) $T_n = \\frac{3}{16} - \\frac{1}{8}\\left(\\frac{1}{n+1} + \\frac{1}{n+2}\\right)$；(c) 證畢",
          "quickTip": "利用 $S_5 = 5a_3 = 140 \\implies a_3 = 28$，馬上口算出 $2d = a_5 - a_3 = 16 \\implies d = 8$！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "解答題 第4題",
        "topic": "解析幾何 · 雙曲線方程與直線垂直證明",
        "score": "8分",
        "q": "設雙曲線 $\\mathcal{C} : \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\ (a > 0, b > 0)$ 過點 $(2\\sqrt{3}, 2)$ 且離心率為 $e = \\frac{\\sqrt{6}}{2}$。斜率為 $1$ 且過點 $(6, 0)$ 的直線 $\\ell$ 與 $\\mathcal{C}$ 相交於點 $A$ 和點 $B$。<br>(a) 求 $\\mathcal{C}$ 的方程。(4分)<br>(b) 若點 $M$ 的坐標為 $(2, 0)$，證明直線 $AM$ 和直線 $BM$ 相互垂直。(4分)",
        "knowledge": {
          "formulas": [
            "c^2 = a^2 + b^2, \\quad e = \\frac{c}{a}",
            "AM \\perp BM \\iff k_{AM} \\cdot k_{BM} = -1 \\text{ (或 } \\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0\\text{)}"
          ],
          "points": [
            "<b>設而不求 + 韋達定理</b>：聯立直線與雙曲線消去 $y$，得關於 $x$ 的二次方程，用 $x_1+x_2$ 與 $x_1x_2$ 整體代入驗證斜率積為 $-1$！"
          ],
          "pitfall": "在雙曲線中，$c^2 = a^2 + b^2$（加號！），切勿與橢圓的 $c^2 = a^2 - b^2$ 混淆！"
        },
        "solution": {
          "thinking": "(a) 代入點坐標與離心率聯立解 $a, b$；(b) 聯立直線與雙曲線方程，用韋達定理計算 $k_{AM} \\cdot k_{BM}$。",
          "steps": [
            "(a) 由 $e = \\frac{c}{a} = \\frac{\\sqrt{6}}{2}$ 得 $c^2 = \\frac{3}{2}a^2$，又 $b^2 = c^2 - a^2 = \\frac{1}{2}a^2$。",
            "將點 $(2\\sqrt{3}, 2)$ 代入雙曲線方程：$\\frac{12}{a^2} - \\frac{4}{\\frac{1}{2}a^2} = 1 \\implies \\frac{12 - 8}{a^2} = 1 \\implies a^2 = 4$，故 $b^2 = 2$。",
            "因此 $\\mathcal{C}$ 的方程為 $\\frac{x^2}{4} - \\frac{y^2}{2} = 1$。",
            "(b) 直線 $\\ell$ 的方程為 $y = x - 6$。設 $A(x_1, y_1)$，$B(x_2, y_2)$。",
            "聯立 $\\frac{x^2}{4} - \\frac{(x - 6)^2}{2} = 1$，化簡得 $x^2 - 2(x^2 - 12x + 36) = 4 \\implies x^2 - 24x + 76 = 0$。",
            "由韋達定理，$x_1 + x_2 = 24$，$x_1 x_2 = 76$（且 $\\Delta = 24^2 - 304 > 0$，顯然 $x_1, x_2 \\ne 2$）。",
            "計算斜率乘積：$k_{AM} \\cdot k_{BM} = \\frac{y_1}{x_1 - 2} \\cdot \\frac{y_2}{x_2 - 2} = \\frac{(x_1 - 6)(x_2 - 6)}{(x_1 - 2)(x_2 - 2)} = \\frac{x_1 x_2 - 6(x_1 + x_2) + 36}{x_1 x_2 - 2(x_1 + x_2) + 4}$。",
            "代入數值：$\\frac{76 - 6(24) + 36}{76 - 2(24) + 4} = \\frac{76 - 144 + 36}{76 - 48 + 4} = \\frac{-32}{32} = -1$，故 $AM \\perp BM$。"
          ],
          "ans": "(a) $\\frac{x^2}{4} - \\frac{y^2}{2} = 1$；(b) 證畢",
          "quickTip": "用向量內積 $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = (x_1-2)(x_2-2) + y_1 y_2 = (x_1-2)(x_2-2) + (x_1-6)(x_2-6) = 2x_1x_2 - 8(x_1+x_2) + 40 = 152 - 192 + 40 = 0$，還可避免分母為 $0$ 的討論！"
        }
      },
      {
        "year": "2026",
        "paper": "正卷",
        "qNum": "解答題 第5題",
        "topic": "遞迴數列與數學歸納法 · 基本不等式最值",
        "score": "8分",
        "q": "設函數 $f(x) = \\frac{3x}{x + 3}$。<br>(a) (i) 若 $x_1 = \\frac{3}{2}$，$x_n = f(x_{n-1})$，求 $x_2$ 和 $x_3$。(2分)<br>(ii) 猜測 $x_n$ 的通項公式並用數學歸納法證明。(4分)<br>(b) 設 $g(x) = \\frac{f(x^2)}{x}$，$x > 0$。求 $g(x)$ 的最大值。(2分)",
        "knowledge": {
          "formulas": [
            "\\text{數學歸納法步驟：(1) 奠基 } n=1 \\text{；(2) 假設 } n=k \\text{ 成立，推證 } n=k+1 \\text{ 成立}",
            "\\text{基本不等式：} a + b \\ge 2\\sqrt{ab} \\ (a, b > 0)"
          ],
          "points": [
            "<b>寫出分數觀察規律</b>：將 $x_1 = \\frac{3}{2}, x_2 = \\frac{3}{3}, x_3 = \\frac{3}{4}$ 統一寫成分子為 $3$ 的形式，即可看出通項 $x_n = \\frac{3}{n+1}$！",
            "<b>均值不等式求最值</b>：分子分母同除 $x$ 湊成「對勾函數」$x + \\frac{3}{x}$。"
          ],
          "pitfall": "使用基本不等式求最值時，務必寫明「等號成立的條件」（即 $x = \\frac{3}{x} \\implies x = \\sqrt{3}$）！"
        },
        "solution": {
          "thinking": "(a) 依遞迴關係算出前幾項並猜測通項，再用數學歸納法證明；(b) 化簡 $g(x)$ 並用基本不等式求最大值。",
          "steps": [
            "(a)(i) $x_2 = f(x_1) = \\frac{3 \\cdot \\frac{3}{2}}{\\frac{3}{2} + 3} = \\frac{\\frac{9}{2}}{\\frac{9}{2}} = 1$；$x_3 = f(x_2) = \\frac{3 \\cdot 1}{1 + 3} = \\frac{3}{4}$。",
            "(ii) 觀察 $x_1 = \\frac{3}{2}, x_2 = \\frac{3}{3}, x_3 = \\frac{3}{4}$，猜測通項公式為 $x_n = \\frac{3}{n + 1}$。",
            "數學歸納法證明：",
            "① 當 $n = 1$ 時，$x_1 = \\frac{3}{1 + 1} = \\frac{3}{2}$，公式成立。",
            "② 假設當 $n = k \\ (k \\ge 1)$ 時公式成立，即 $x_k = \\frac{3}{k + 1}$。",
            "則當 $n = k + 1$ 時，$x_{k+1} = f(x_k) = \\frac{3 \\cdot \\frac{3}{k+1}}{\\frac{3}{k+1} + 3} = \\frac{9}{3 + 3(k + 1)} = \\frac{3}{(k + 1) + 1}$，公式對 $n = k + 1$ 也成立。",
            "由數學歸納法原理，對所有正整數 $n$，$x_n = \\frac{3}{n + 1}$ 恆成立。",
            "(b) $g(x) = \\frac{f(x^2)}{x} = \\frac{3x^2}{x(x^2 + 3)} = \\frac{3x}{x^2 + 3} = \\frac{3}{x + \\frac{3}{x}}$。",
            "因 $x > 0$，由基本不等式 $x + \\frac{3}{x} \\ge 2\\sqrt{x \\cdot \\frac{3}{x}} = 2\\sqrt{3}$，當且僅當 $x = \\sqrt{3}$ 時取等號。",
            "故 $g(x) \\le \\frac{3}{2\\sqrt{3}} = \\frac{\\sqrt{3}}{2}$，即 $g(x)$ 的最大值為 $\\frac{\\sqrt{3}}{2}$。"
          ],
          "ans": "(a)(i) $x_2 = 1, x_3 = \\frac{3}{4}$；(ii) $x_n = \\frac{3}{n+1}$；(b) 最大值 $\\frac{\\sqrt{3}}{2}$",
          "quickTip": "取倒數驗證遞迴：$\\frac{1}{x_n} = \\frac{x_{n-1} + 3}{3x_{n-1}} = \\frac{1}{x_{n-1}} + \\frac{1}{3}$，立即看出 $\\{\\frac{1}{x_n}\\}$ 是首項 $\\frac{2}{3}$、公差 $\\frac{1}{3}$ 的等差數列，即 $\\frac{1}{x_n} = \\frac{n+1}{3}$！"
        }
      }
    ]
  });
})();
