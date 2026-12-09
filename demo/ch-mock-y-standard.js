/* 澳門四校聯考數學模擬卷 Mock Y · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock Y 正卷",
    year: "Mock Y",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock Y 正卷",
    color: "#059669",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 描述法與交集",
        "score": "4分",
        "q": "設集合 $A = \\{1, 2, 3\\}$，$B = \\{x^2 : x \\in A\\}$，則 $A \\cap B = (\\quad)$。",
        "options": [
          "A. $\\{1, 2\\}$",
          "B. $\\{1, 3\\}$",
          "C. $\\{1, 2, 3\\}$",
          "D. $\\varnothing$",
          "E. $\\{1\\}$"
        ],
        "knowledge": {
          "formulas": [
            "A \\cap B = \\{x \\mid x \\in A \\text{ 且 } x \\in B\\}"
          ],
          "points": [
            "<b>集合描述法轉列舉法</b>：先將 $A$ 中每個元素逐一代入 $x^2$，明確列出 $B$ 的所有元素。",
            "<b>交集定義</b>：$A \\cap B$ 只取同時出現在 $A$ 與 $B$ 中的公共元素。"
          ],
          "pitfall": "看清楚 $B$ 的代表元素是 $x^2$ 而非 $x$，切勿誤以為 $B = A$ 而錯選 C！"
        },
        "solution": {
          "thinking": "先由 $A$ 的元素算出集合 $B$，再找出 $A$ 與 $B$ 的公共元素。",
          "steps": [
            "將 $x = 1, 2, 3$ 分別代入 $x^2$，得 $B = \\{1^2, 2^2, 3^2\\} = \\{1, 4, 9\\}$。",
            "比較 $A = \\{1, 2, 3\\}$ 與 $B = \\{1, 4, 9\\}$，兩者唯一的公共元素為 $1$。",
            "故 $A \\cap B = \\{1\\}$。"
          ],
          "ans": "E",
          "quickTip": "心算 $1^2=1, 2^2=4, 3^2=9$，只有 $1$ 落在 $\\{1, 2, 3\\}$ 中，秒選 E！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 韋達定理",
        "score": "4分",
        "q": "方程 $x^2 + 5x + 6 = 0$ 的兩根之和為 $(\\quad)$。",
        "options": [
          "A. $5$",
          "B. $-5$",
          "C. $6$",
          "D. $-6$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "ax^2 + bx + c = 0 \\implies x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}"
          ],
          "points": [
            "<b>韋達定理符號法則</b>：兩根之和等於一次項係數除以二次項係數後<b>取相反數</b>（$-\\frac{b}{a}$）。",
            "<b>實根檢驗</b>：判別式 $\\Delta = 5^2 - 4(1)(6) = 1 > 0$，方程確有兩相異實根。"
          ],
          "pitfall": "最常見失分點是忘記 $-\\frac{b}{a}$ 前面的負號，誤選成 $5$！"
        },
        "solution": {
          "thinking": "直接套用一元二次方程韋達定理（或十字相乘法求兩根相加）。",
          "steps": [
            "對方程 $x^2 + 5x + 6 = 0$，有 $a = 1, b = 5, c = 6$。",
            "由韋達定理，兩根之和為 $x_1 + x_2 = -\\frac{b}{a} = -5$。",
            "（驗證：$(x + 2)(x + 3) = 0 \\implies x_1 = -2, x_2 = -3$，和為 $-5$。）"
          ],
          "ans": "B",
          "quickTip": "首一二次方程「兩根和為一次項係數的相反數」，直接讀出 $-5$，秒選 B！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 球的體積公式",
        "score": "4分",
        "q": "球的體積為 $36\\pi$，其半徑為 $(\\quad)$。",
        "options": [
          "A. $2$",
          "B. $4$",
          "C. $6$",
          "D. $3$",
          "E. $9$"
        ],
        "knowledge": {
          "formulas": [
            "V_{\\text{球}} = \\frac{4}{3}\\pi r^3, \\quad S_{\\text{球}} = 4\\pi r^2"
          ],
          "points": [
            "<b>球體積反求半徑</b>：代入 $V = \\frac{4}{3}\\pi r^3$，約去 $\\pi$ 後解出 $r^3$ 再開立方。"
          ],
          "pitfall": "切勿把球體積公式 $\\frac{4}{3}\\pi r^3$ 與表面積公式 $4\\pi r^2$ 混淆！"
        },
        "solution": {
          "thinking": "將已知體積 $36\\pi$ 代入球體積公式，解出半徑 $r$。",
          "steps": [
            "由球體積公式得 $\\frac{4}{3}\\pi r^3 = 36\\pi$。",
            "兩邊同除以 $\\pi$ 並乘以 $\\frac{3}{4}$，得 $r^3 = 36 \\times \\frac{3}{4} = 27$。",
            "開立方得 $r = 3$。"
          ],
          "ans": "D",
          "quickTip": "熟記常見球半徑與體積：$r = 3 \\iff V = 36\\pi$，$S = 36\\pi$（數值恰好相等！），秒選 D！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "二次根式化簡 · 完全平方與絕對值",
        "score": "4分",
        "q": "若 $x > 1$，則 $\\sqrt{x^2 - 2x + 1} + \\sqrt{x^2 + 2x + 1} = (\\quad)$。",
        "options": [
          "A. $2x$",
          "B. $2$",
          "C. $2x + 2$",
          "D. $2x - 2$",
          "E. $0$"
        ],
        "knowledge": {
          "formulas": [
            "\\sqrt{a^2} = |a| = \\begin{cases} a, & a \\ge 0 \\\\ -a, & a < 0 \\end{cases}"
          ],
          "points": [
            "<b>先配成完全平方，再加絕對值</b>：$\\sqrt{x^2 \\pm 2x + 1} = \\sqrt{(x \\pm 1)^2} = |x \\pm 1|$。",
            "<b>依範圍去絕對值</b>：由 $x > 1$ 知 $x - 1 > 0$ 且 $x + 1 > 0$，兩者皆直接去絕對值。"
          ],
          "pitfall": "開根號時一定要先寫絕對值 $|x - 1|$ 再判斷正負，若題目改成 $x < 1$ 結果就會變成 $(1 - x) + (x + 1) = 2$！"
        },
        "solution": {
          "thinking": "將兩根號內化為完全平方式，利用 $x > 1$ 去絕對值後合併同類項。",
          "steps": [
            "原式 $= \\sqrt{(x - 1)^2} + \\sqrt{(x + 1)^2} = |x - 1| + |x + 1|$。",
            "因為 $x > 1$，所以 $x - 1 > 0$ 且 $x + 1 > 0$。",
            "故原式 $= (x - 1) + (x + 1) = 2x$。"
          ],
          "ans": "A",
          "quickTip": "特值驗證法：代入 $x = 2$，原式 $= \\sqrt{1} + \\sqrt{9} = 4$，選項中只有 A（$2 \\times 2 = 4$）吻合！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "指對數運算 · 換底公式與對數拆項",
        "score": "4分",
        "q": "若 $2^a = 7$，則 $\\log_7(4\\sqrt{7}) = (\\quad)$。",
        "options": [
          "A. $2a + \\frac{1}{2}$",
          "B. $\\frac{a}{2} + 2$",
          "C. $\\frac{2}{a} + \\frac{1}{2}$",
          "D. $\\frac{1}{2a}$",
          "E. $\\frac{5}{2a}$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_b(MN) = \\log_b M + \\log_b N",
            "2^a = 7 \\iff a = \\log_2 7 \\iff \\log_7 2 = \\frac{1}{a}"
          ],
          "points": [
            "<b>積的對數拆為和</b>：$\\log_7(4\\sqrt{7}) = \\log_7 4 + \\log_7 7^{1/2} = 2\\log_7 2 + \\frac{1}{2}$。",
            "<b>互為倒數關係</b>：$\\log_7 2 = \\frac{1}{\\log_2 7} = \\frac{1}{a}$。"
          ],
          "pitfall": "注意 $2^a = 7$ 對應的是 $\\log_2 7 = a$，而題目需要的是 $\\log_7 2 = \\frac{1}{a}$，切勿顛倒錯選 A！"
        },
        "solution": {
          "thinking": "將對數內的乘積拆開，再利用 $2^a = 7$ 求出 $\\log_7 2$ 代入。",
          "steps": [
            "由 $2^a = 7$ 兩邊取以 $7$ 為底的對數，得 $a\\log_7 2 = 1 \\implies \\log_7 2 = \\frac{1}{a}$。",
            "將目標式拆項化簡：$$\\log_7(4\\sqrt{7}) = \\log_7 2^2 + \\log_7 7^{1/2} = 2\\log_7 2 + \\frac{1}{2}$$",
            "代入 $\\log_7 2 = \\frac{1}{a}$，得 $\\frac{2}{a} + \\frac{1}{2}$。"
          ],
          "ans": "C",
          "quickTip": "另法：直接把 $4 = 2^2 = (7^{1/a})^2 = 7^{2/a}$ 代入，得 $\\log_7(7^{2/a + 1/2}) = \\frac{2}{a} + \\frac{1}{2}$，秒選 C！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "絕對值不等式 · 雙邊界解集",
        "score": "4分",
        "q": "不等式 $1 < |x + 1| \\le 2$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $[-3, 1]$",
          "B. $(-2, 0)$",
          "C. $[-3, -2] \\cup [0, 1]$",
          "D. $(-3, -2) \\cup (0, 1)$",
          "E. $[-3, -2) \\cup (0, 1]$"
        ],
        "knowledge": {
          "formulas": [
            "a < |u| \\le b \\iff -b \\le u < -a \\text{ 或 } a < u \\le b \\quad (b > a > 0)"
          ],
          "points": [
            "<b>分段去絕對值</b>：$|x + 1|$ 落在 $(1, 2]$ 等價於 $x + 1 \\in [-2, -1) \\cup (1, 2]$，再整體減 $1$ 即可。",
            "<b>嚴格與非嚴格端點區分</b>：外側 $\\le 2$ 給出閉端點 $-3, 1$；內側 $> 1$ 給出開端點 $-2, 0$。"
          ],
          "pitfall": "選項 C、D、E 區間數字完全相同，差別只在開閉括號！務必核對哪邊帶等號、哪邊嚴格大於！"
        },
        "solution": {
          "thinking": "將雙邊絕對值不等式拆成兩個區間條件，解出 $x$ 的範圍。",
          "steps": [
            "由 $1 < |x + 1| \\le 2$，得 $-2 \\le x + 1 < -1$ 或 $1 < x + 1 \\le 2$。",
            "各邊同減 $1$，得 $-3 \\le x < -2$ 或 $0 < x \\le 1$。",
            "故解集為 $[-3, -2) \\cup (0, 1]$。"
          ],
          "ans": "E",
          "quickTip": "代入邊界驗算：$x = 1$ 時 $|1+1| = 2$ 成立（含 $1$）；$x = 0$ 時 $|0+1| = 1$ 不嚴格大於 $1$（不含 $0$），立刻鎖定 E！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 分步計數與補集法",
        "score": "4分",
        "q": "從四對不同的男女學生中選一男一女，要求二人不屬同一對，共有多少種選法？",
        "options": [
          "A. $16$",
          "B. $12$",
          "C. $8$",
          "D. $4$",
          "E. $24$"
        ],
        "knowledge": {
          "formulas": [
            "N = 4 \\times 3 = 12 \\quad \\text{或} \\quad N = 4 \\times 4 - 4 = 12"
          ],
          "points": [
            "<b>分步乘法原理</b>：先從 $4$ 名男生中任選 $1$ 人（$4$ 種），再從其餘 $3$ 對的女生中任選 $1$ 人（$3$ 種）。",
            "<b>正難則反（補集法）</b>：無限制共 $4 \\times 4 = 16$ 種，扣除選到同一對的 $4$ 種。"
          ],
          "pitfall": "切勿把一男一女的選法當成排列乘以 $2!$，題目選的是「一男一女」兩個不同角色，無需再排順序！"
        },
        "solution": {
          "thinking": "用補集法（總數減去同對）或分步乘法直接計算。",
          "steps": [
            "若無限制，從 $4$ 名男生選 $1$ 名、$4$ 名女生選 $1$ 名，共有 $4 \\times 4 = 16$ 種選法。",
            "其中二人屬於同一對的情況恰有 $4$ 種。",
            "故滿足條件的選法共有 $16 - 4 = 12$ 種。"
          ],
          "ans": "B",
          "quickTip": "先選男（4種），再避開他的搭檔選女（3種），$4 \\times 3 = 12$，秒選 B！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計學 · 線性變換對平均數與方差的影響",
        "score": "4分",
        "q": "一組數據平均數為 $5$、方差為 $9$。每項乘 $-1$ 後再加 $2$，所得數據的平均數與方差依次為 $(\\quad)$。",
        "options": [
          "A. $-3, -9$",
          "B. $3, 9$",
          "C. $7, 9$",
          "D. $-3, 9$",
          "E. $-5, 11$"
        ],
        "knowledge": {
          "formulas": [
            "y_i = ax_i + b \\implies \\bar{y} = a\\bar{x} + b, \\quad s_y^2 = a^2 s_x^2"
          ],
          "points": [
            "<b>平均數隨線性變換同步變化</b>：$\\bar{y} = (-1)\\bar{x} + 2$。",
            "<b>方差只看倍率平方且恆非負</b>：平移 $+2$ 不改變離散程度，乘 $-1$ 使方差乘以 $(-1)^2 = 1$。"
          ],
          "pitfall": "方差是平方平均，永遠不可能為負數！切勿直接乘 $-1$ 而錯選 A（$-9$），也切勿給方差加上 $2$！"
        },
        "solution": {
          "thinking": "將 $a = -1, b = 2$ 代入線性變換的平均數與方差公式。",
          "steps": [
            "新數據為 $y_i = -x_i + 2$，其中原平均數 $\\bar{x} = 5$，原方差 $s_x^2 = 9$。",
            "新平均數為 $\\bar{y} = (-1) \\times 5 + 2 = -3$。",
            "新方差為 $s_y^2 = (-1)^2 \\times 9 = 9$。"
          ],
          "ans": "D",
          "quickTip": "記口訣：「平均跟加減乘，方差只乘平方不加減」，一眼得 $(-3, 9)$，秒選 D！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 展開式係數",
        "score": "4分",
        "q": "$(1 + x)^n$ 的 $x$ 項係數為 $6$，則 $x^2$ 項係數為 $(\\quad)$。",
        "options": [
          "A. $15$",
          "B. $6$",
          "C. $12$",
          "D. $20$",
          "E. $30$"
        ],
        "knowledge": {
          "formulas": [
            "(1 + x)^n = \\sum_{k=0}^n C_n^k x^k",
            "C_n^1 = n, \\quad C_n^2 = \\frac{n(n - 1)}{2}"
          ],
          "points": [
            "<b>一次項係數即冪次 $n$</b>：在 $(1 + x)^n$ 中，$x$ 項係數為 $C_n^1 = n$，可直接定出 $n$。",
            "<b>二次項係數公式</b>：$x^2$ 項係數為 $C_n^2 = \\frac{n(n - 1)}{2}$。"
          ],
          "pitfall": "計算 $C_6^2 = \\frac{6 \\times 5}{2} = 15$ 時，切勿忘記除以 $2!$ 而誤選 $30$！"
        },
        "solution": {
          "thinking": "由 $x$ 項係數定出 $n$，再求 $C_n^2$。",
          "steps": [
            "$(1 + x)^n$ 展開式中 $x$ 項係數為 $C_n^1 = n$，由題意得 $n = 6$。",
            "因此 $x^2$ 項係數為 $C_6^2 = \\frac{6 \\times 5}{2} = 15$。"
          ],
          "ans": "A",
          "quickTip": "楊輝三角第 $6$ 列：$1, 6, 15, 20, 15, 6, 1$，直接讀出 $15$，秒選 A！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "解析幾何 · 圓的直徑與半徑平方",
        "score": "4分",
        "q": "以 $A(-1, 2)$、$B(3, 4)$ 為直徑兩端的圓，其半徑平方為 $(\\quad)$。",
        "options": [
          "A. $10$",
          "B. $20$",
          "C. $5$",
          "D. $4$",
          "E. $\\sqrt{5}$"
        ],
        "knowledge": {
          "formulas": [
            "|AB|^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2",
            "r^2 = \\left(\\frac{|AB|}{2}\\right)^2 = \\frac{|AB|^2}{4}"
          ],
          "points": [
            "<b>直徑與半徑平方關係</b>：$d = 2r \\implies r^2 = \\frac{d^2}{4}$，無需先開根號再平方，避免計算失誤！",
            "<b>中點法</b>：亦可先求圓心 $M(1, 3)$，再算 $|MA|^2 = (1 - (-1))^2 + (3 - 2)^2 = 5$。"
          ],
          "pitfall": "看清楚題目求的是「半徑平方 $r^2$」，不是直徑平方 $20$，也不是半徑 $\\sqrt{5}$，更不是 $\\frac{20}{2} = 10$！"
        },
        "solution": {
          "thinking": "利用兩點距離公式算出直徑平方 $|AB|^2$，再除以 $4$ 得半徑平方 $r^2$。",
          "steps": [
            "直徑長度的平方為：$$|AB|^2 = (3 - (-1))^2 + (4 - 2)^2 = 4^2 + 2^2 = 20$$",
            "因半徑 $r = \\frac{|AB|}{2}$，故半徑平方為 $r^2 = \\frac{|AB|^2}{4} = \\frac{20}{4} = 5$。"
          ],
          "ans": "C",
          "quickTip": "求圓心 $M(1, 3)$ 到 $B(3, 4)$ 的平方距離：$2^2 + 1^2 = 5$，秒選 C！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "解析幾何 · 拋物線定義與頂點位置",
        "score": "4分",
        "q": "一拋物線的焦點為 $(0, 1)$，準線為 $y = -1$。它與 $x$ 軸有多少個公共點？",
        "options": [
          "A. $0$",
          "B. $2$",
          "C. $3$",
          "D. 無限多個",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{焦點 }(0, p)\\text{，準線 }y = -p \\implies x^2 = 4py"
          ],
          "points": [
            "<b>頂點位於焦點與準線正中點</b>：焦點 $(0, 1)$ 與準線 $y = -1$ 的中點恰為原點 $(0, 0)$，即拋物線頂點在 $x$ 軸上。",
            "<b>開口方向</b>：拋物線 $x^2 = 4y$ 開口向上，與 $x$ 軸相切於原點，故僅有 $1$ 個公共點。"
          ],
          "pitfall": "切勿誤以為所有拋物線與 $x$ 軸都有兩個交點，當頂點恰好落在 $x$ 軸上時，只有唯一一個切點！"
        },
        "solution": {
          "thinking": "由焦點與準線寫出拋物線標準方程，令 $y = 0$ 求與 $x$ 軸的交點個數。",
          "steps": [
            "焦點為 $(0, 1)$，準線為 $y = -1$，故 $p = 1$，頂點在原點 $(0, 0)$，拋物線方程為 $x^2 = 4y$。",
            "令 $y = 0$，得 $x^2 = 0 \\implies x = 0$，僅有唯一公共點 $(0, 0)$。",
            "故拋物線與 $x$ 軸有 $1$ 個公共點。"
          ],
          "ans": "E",
          "quickTip": "原點到焦點 $(0,1)$ 與準線 $y=-1$ 距離皆為 $1$，頂點就是 $(0,0)$ 且開口向上，與 $x$ 軸相切，秒選 E！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "古典概型 · 獨立重複試驗與對稱性",
        "score": "4分",
        "q": "擲三枚公平硬幣，至少有兩枚正面的機率為 $(\\quad)$。",
        "options": [
          "A. $\\frac{3}{8}$",
          "B. $\\frac{1}{2}$",
          "C. $\\frac{1}{4}$",
          "D. $\\frac{5}{8}$",
          "E. $\\frac{3}{4}$"
        ],
        "knowledge": {
          "formulas": [
            "P(X \\ge 2) = \\frac{C_3^2 + C_3^3}{2^3}"
          ],
          "points": [
            "<b>樣本空間大小</b>：擲三枚公平硬幣共有 $2^3 = 8$ 種等可能結果。",
            "<b>奇數枚硬幣對稱性</b>：擲 $3$ 枚硬幣「至少兩枚正面」與「至少兩枚反面」互補且機率相等，故各佔 $\\frac{1}{2}$！"
          ],
          "pitfall": "「至少兩枚正面」包含「恰兩枚正面」與「三枚皆正面」兩種情況，切勿漏掉全正面而錯選 $\\frac{3}{8}$！"
        },
        "solution": {
          "thinking": "分別計算恰有 $2$ 枚正面與 $3$ 枚正面的情況數，再除以總結果數 $8$。",
          "steps": [
            "總等可能結果數為 $2^3 = 8$。",
            "至少有兩枚正面包含「恰 $2$ 枚正面」（$C_3^2 = 3$ 種）與「恰 $3$ 枚正面」（$C_3^3 = 1$ 種），共 $3 + 1 = 4$ 種。",
            "故所求機率為 $\\frac{4}{8} = \\frac{1}{2}$。"
          ],
          "ans": "B",
          "quickTip": "三枚硬幣不是正面多就是反面多，對稱性直接給出 $\\frac{1}{2}$，秒選 B！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "等差數列 · 下標和性質",
        "score": "4分",
        "q": "等差數列滿足 $a_5 = 0$，則 $a_2 + a_8 = (\\quad)$。",
        "options": [
          "A. $2$",
          "B. $5$",
          "C. $8$",
          "D. $0$",
          "E. $10$"
        ],
        "knowledge": {
          "formulas": [
            "m + n = p + q \\implies a_m + a_n = a_p + a_q",
            "a_{k - r} + a_{k + r} = 2a_k"
          ],
          "points": [
            "<b>等差中項性質</b>：因 $2 + 8 = 10 = 5 + 5$，故 $a_2 + a_8 = 2a_5$，與公差 $d$ 無關！"
          ],
          "pitfall": "無需設法求出 $a_1$ 與 $d$，它們各自都不唯一，但 $a_2 + a_8$ 的值完全由 $a_5$ 唯一確定！"
        },
        "solution": {
          "thinking": "利用等差數列下標和性質（或以 $a_5$ 和公差 $d$ 表示兩項）。",
          "steps": [
            "設等差數列公差為 $d$，則 $a_2 = a_5 - 3d$，$a_8 = a_5 + 3d$。",
            "兩式相加得 $a_2 + a_8 = 2a_5$。",
            "代入 $a_5 = 0$，得 $a_2 + a_8 = 0$。"
          ],
          "ans": "D",
          "quickTip": "特例法：令常數列 $a_n \\equiv 0$，立刻得 $a_2 + a_8 = 0$，秒選 D！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 可行域與不等式相加速算",
        "score": "4分",
        "q": "在 $x, y \\ge 0$，$3x + y \\le 9$，$x + 3y \\le 9$ 下，$2x + 2y$ 的最大值為 $(\\quad)$。",
        "options": [
          "A. $9$",
          "B. $6$",
          "C. $12$",
          "D. $18$",
          "E. $\\frac{9}{2}$"
        ],
        "knowledge": {
          "formulas": [
            "(3x + y) + (x + 3y) \\le 18 \\implies 4(x + y) \\le 18 \\implies 2x + 2y \\le 9"
          ],
          "points": [
            "<b>不等式線性組合秒殺</b>：把兩條約束直接相加得 $4x + 4y \\le 18$，同除以 $2$ 立即得到 $2x + 2y \\le 9$！",
            "<b>頂點檢驗確認可達性</b>：必須驗證取等號點 $x = y = \\frac{9}{4}$ 滿足 $x, y \\ge 0$，確保上界確實可達到。"
          ],
          "pitfall": "若只檢查坐標軸截距頂點 $(3, 0)$ 與 $(0, 3)$，會得到 $6$ 而漏掉兩直線交點 $\\left(\\frac{9}{4}, \\frac{9}{4}\\right)$ 處的更大值 $9$！"
        },
        "solution": {
          "thinking": "將兩約束不等式相加求出目標函數上界，並驗證取等條件在可行域內。",
          "steps": [
            "將 $3x + y \\le 9$ 與 $x + 3y \\le 9$ 兩式相加，得 $4x + 4y \\le 18$。",
            "兩邊同除以 $2$，得 $2x + 2y \\le 9$。",
            "聯立 $3x + y = 9$ 與 $x + 3y = 9$，解得交點 $x = y = \\frac{9}{4} \\ge 0$，落在可行域內。",
            "因此 $2x + 2y$ 的最大值為 $9$。"
          ],
          "ans": "A",
          "quickTip": "對稱約束配對稱目標：令 $x = y$，得 $4x \\le 9 \\implies 4x = 2x + 2y \\le 9$，一秒鎖定 A！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動目標值 $z = 2x + 2y$，觀察直線平移至頂點 $\\left(\\frac{9}{4}, \\frac{9}{4}\\right)$
            </div>
            <div id="vis-my-q14" style="width:100%; max-width:350px;"></div>
            <div class="ictrl">
              <label>目標值 $z$：</label>
              <input type="range" id="myQ14Slider" min="20" max="110" value="90" step="5">
              <span class="ival" id="myQ14Val">z = 9.0</span>
            </div>
            <div class="step-txt" id="myQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-my-q14');
          const slider = host.querySelector('#myQ14Slider');
          const valLbl = host.querySelector('#myQ14Val');
          const info = host.querySelector('#myQ14Info');

          function update(v) {
            const z = v / 10;
            const W = 330, H = 205, ox = 42, oy = 175, sc = 42;
            const sx = x => ox + x * sc;
            const sy = y => oy - y * sc;
            const lx1 = 0, ly1 = z / 2, lx2 = z / 2, ly2 = 0;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="20" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="12" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(3)},${sy(0)} ${sx(2.25)},${sy(2.25)} ${sx(0)},${sy(3)}" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
                <line x1="${sx(lx1).toFixed(1)}" y1="${sy(ly1).toFixed(1)}" x2="${sx(lx2).toFixed(1)}" y2="${sy(ly2).toFixed(1)}" stroke="${z > 9 ? '#dc2626' : '#d97706'}" stroke-width="2.2" stroke-dasharray="6,3"/>
                <circle cx="${sx(2.25)}" cy="${sy(2.25)}" r="4.5" fill="#e11d48"/>
                <text x="${sx(2.25)+6}" y="${sy(2.25)-4}" font-size="10.5" font-weight="800" fill="#e11d48">(9/4, 9/4)</text>
                <text x="${sx(3)-4}" y="${oy+14}" font-size="10" font-weight="700" fill="#475569">3</text>
                <text x="${ox-14}" y="${sy(3)+4}" font-size="10" font-weight="700" fill="#475569">3</text>
              </svg>
            `;
            const isMax = Math.abs(z - 9) < 0.01;
            valLbl.textContent = `z = ${z.toFixed(1)}` + (isMax ? ' ★' : '');
            info.innerHTML = z > 9
              ? '<span style="color:#dc2626; font-weight:700;">直線已離開可行域（無可行點）！</span>'
              : isMax
                ? '<span style="color:#059669; font-weight:800;">★ 恰好通過最遠頂點 $\\left(\\frac{9}{4}, \\frac{9}{4}\\right)$，取得最大值 $z = 9$！</span>'
                : `直線 $2x + 2y = ${z.toFixed(1)}$ 與可行域相交（可繼續向右上方平移）`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(90);
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "函數性質 · 奇偶性與單調性解不等式",
        "score": "4分",
        "q": "奇函數 $f$ 在整個實數域嚴格遞增。若 $f(2x - 1) + f(x + 4) > 0$，則 $(\\quad)$。",
        "options": [
          "A. $x < -1$",
          "B. $x > 1$",
          "C. $x > -1$",
          "D. $x > -3$",
          "E. $x \\ge -1$"
        ],
        "knowledge": {
          "formulas": [
            "f(-u) = -f(u)",
            "f \\text{ 嚴格遞增} \\implies \\big(f(a) > f(b) \\iff a > b\\big)"
          ],
          "points": [
            "<b>移項化為同號比較</b>：先移項成 $f(2x - 1) > -f(x + 4)$，再用奇函數性質把負號「送進括號內」得 $f(2x - 1) > f(-x - 4)$。",
            "<b>脫去函數符號 $f$</b>：因 $f$ 在 $\\mathbb{R}$ 上嚴格遞增，直接去掉 $f$ 且不等號方向不變！"
          ],
          "pitfall": "把負號送進括號時要對整個 $(x + 4)$ 變號成 $-x - 4$，切勿只變第一項寫成 $-x + 4$！"
        },
        "solution": {
          "thinking": "依序運用奇函數性質與嚴格遞增性，將抽象函數不等式轉化為一元一次不等式。",
          "steps": [
            "將原不等式移項得 $f(2x - 1) > -f(x + 4)$。",
            "因 $f$ 為奇函數，有 $-f(x + 4) = f(-(x + 4)) = f(-x - 4)$。",
            "故 $f(2x - 1) > f(-x - 4)$。又因 $f$ 在 $\\mathbb{R}$ 上嚴格遞增，等價於 $2x - 1 > -x - 4$。",
            "解得 $3x > -3 \\implies x > -1$。"
          ],
          "ans": "C",
          "quickTip": "特例法：取最簡單的嚴格遞增奇函數 $f(t) = t$，原式變成 $(2x - 1) + (x + 4) > 0 \\implies 3x + 3 > 0 \\implies x > -1$，秒選 C！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "等比數列 · 通項公式與數列求和",
        "score": "8分",
        "q": "正項等比數列滿足 $a_2 = 6$，$a_4 = 54$。<br>(a) 求首項、公比與通項。(4分)<br>(b) 求 $T_n = \\sum_{k=1}^n \\frac{a_k}{3^k}$。(4分)",
        "knowledge": {
          "formulas": [
            "a_n = a_1 q^{n-1}, \\quad \\frac{a_4}{a_2} = q^2",
            "\\sum_{k=1}^n c = nc"
          ],
          "points": [
            "<b>正項條件定公比正負</b>：由 $q^2 = 9$ 得 $q = \\pm 3$，必須引用「正項等比數列」捨去負根 $q = -3$。",
            "<b>通項化簡見驚喜</b>：把 $a_k = 2 \\cdot 3^{k-1}$ 代入 $\\frac{a_k}{3^k}$，指數 $3^k$ 完全約掉，變成常數列求和！"
          ],
          "pitfall": "在 (a) 中切勿漏寫「因數列各項為正，故 $q > 0$，取 $q = 3$」；在 (b) 中注意 $\\frac{3^{k-1}}{3^k} = \\frac{1}{3}$ 而非 $3$！"
        },
        "solution": {
          "thinking": "(a) 兩項相除求 $q^2$ 並由正項取正公比，反推首項與通項；(b) 將通項代入求和式化簡為常數列求和。",
          "steps": [
            "(a) 設首項為 $a_1$、公比為 $q$。由 $\\frac{a_4}{a_2} = q^2 = \\frac{54}{6} = 9$。",
            "因數列為正項等比數列，故 $q > 0$，得公比 $q = 3$。",
            "由 $a_2 = a_1 q = 6$ 得首項 $a_1 = \\frac{6}{3} = 2$。",
            "因此通項公式為 $a_n = 2 \\cdot 3^{n-1}$。",
            "(b) 計算通項第 $k$ 項：$$\\frac{a_k}{3^k} = \\frac{2 \\cdot 3^{k-1}}{3^k} = \\frac{2}{3}$$",
            "每一項均為常數 $\\frac{2}{3}$，共 $n$ 項相加，故：$$T_n = \\sum_{k=1}^n \\frac{2}{3} = \\frac{2n}{3}$$"
          ],
          "ans": "(a) $a_1 = 2$，$q = 3$，$a_n = 2 \\cdot 3^{n-1}$；(b) $T_n = \\frac{2n}{3}$",
          "quickTip": "代入 $n = 1, 2$ 驗算：$T_1 = \\frac{a_1}{3} = \\frac{2}{3}$，$T_2 = \\frac{2}{3} + \\frac{6}{9} = \\frac{4}{3}$，與 $\\frac{2n}{3}$ 完美吻合！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "二次函數 · 待定係數法與方程求解",
        "score": "8分",
        "q": "二次函數 $f(x) = ax^2 + bx + c$ 滿足 $f(0) = 1$，$f(1) = 0$，$f(2) = 3$。<br>(a) 求 $a, b, c$。(4分)<br>(b) 求方程 $f(x) = 1$ 的所有實根。(4分)",
        "knowledge": {
          "formulas": [
            "f(0) = c",
            "ax^2 + bx = x(ax + b) = 0"
          ],
          "points": [
            "<b>先代 $x = 0$ 秒定常數項</b>：$f(0) = 1$ 立刻給出 $c = 1$，剩餘兩條件只需解二元一次方程組。",
            "<b>提公因式法解無常數項二次方程</b>：$2x^2 - 3x = 0$ 提出 $x$ 即可直接讀出兩根，切勿兩邊同除以 $x$！"
          ],
          "pitfall": "在 (b) 中解 $2x^2 - 3x = 0$ 時，切勿兩邊同除以 $x$ 而漏掉根 $x = 0$！"
        },
        "solution": {
          "thinking": "(a) 將三個函數值代入列出線性方程組求解 $a, b, c$；(b) 代入解析式化簡並因式分解求根。",
          "steps": [
            "(a) 代入 $f(0) = 1$ 得 $c = 1$。",
            "代入 $f(1) = 0$ 得 $a + b + 1 = 0 \\implies a + b = -1$。",
            "代入 $f(2) = 3$ 得 $4a + 2b + 1 = 3 \\implies 4a + 2b = 2 \\implies 2a + b = 1$。",
            "兩式相減得 $a = 2$，代回得 $b = -3$。故 $a = 2, b = -3, c = 1$，即 $f(x) = 2x^2 - 3x + 1$。",
            "(b) 令 $f(x) = 1$，即 $2x^2 - 3x + 1 = 1$。",
            "移項化簡得 $2x^2 - 3x = 0 \\implies x(2x - 3) = 0$。",
            "解得所有實根為 $x = 0$ 或 $x = \\frac{3}{2}$。"
          ],
          "ans": "(a) $a = 2, b = -3, c = 1$；(b) $x = 0$ 或 $x = \\frac{3}{2}$",
          "quickTip": "二次函數對稱性秒驗 (b)：已知 $f(0) = 1$，對稱軸為 $x = -\\frac{b}{2a} = \\frac{3}{4}$，故另一根必與 $0$ 關於 $\\frac{3}{4}$ 對稱，即 $x = \\frac{3}{2}$！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 誘導公式、直角判定與面積計算",
        "score": "8分",
        "q": "在 $\\triangle ABC$ 中，角 $A, B$ 均為銳角，$\\cos A = \\frac{3}{5}$，$\\sin B = \\frac{3}{5}$，$c = 10$。<br>(a) 證明 $C$ 為直角。(4分)<br>(b) 求 $a, b$ 及 $\\triangle ABC$ 的面積。(4分)",
        "knowledge": {
          "formulas": [
            "\\cos A = \\sin(90^\\circ - A)",
            "a = c\\sin A, \\quad b = c\\sin B, \\quad S_{\\triangle ABC} = \\frac{1}{2}ab"
          ],
          "points": [
            "<b>銳角正弦單調性（一一對應）</b>：在 $(0^\\circ, 90^\\circ)$ 上 $\\sin\\theta$ 嚴格遞增，因此由 $\\sin B = \\sin(90^\\circ - A)$ 且兩角均為銳角，必有 $B = 90^\\circ - A$！",
            "<b>直角三角形邊角關係</b>：證得 $C = 90^\\circ$ 後，$c = 10$ 為斜邊，直接用 $a = c\\sin A, b = c\\sin B$ 求出兩股。"
          ],
          "pitfall": "在 (a) 的證明中必須明確寫出「$B$ 與 $90^\\circ - A$ 均為銳角，且正弦函數在 $(0^\\circ, 90^\\circ)$ 上嚴格遞增（一一對應）」，不能跳步直接寫 $B = 90^\\circ - A$！"
        },
        "solution": {
          "thinking": "(a) 用餘角公式把 $\\cos A$ 化為 $\\sin(90^\\circ - A)$，再結合銳角範圍單調性證 $A + B = 90^\\circ$；(b) 由勾股關係求 $\\sin A$，再算兩直角邊與面積。",
          "steps": [
            "(a) 由題意 $\\sin B = \\frac{3}{5} = \\cos A = \\sin(90^\\circ - A)$。",
            "因為 $A, B$ 均為銳角，所以 $B \\in (0^\\circ, 90^\\circ)$ 且 $90^\\circ - A \\in (0^\\circ, 90^\\circ)$。",
            "由於正弦函數在 $(0^\\circ, 90^\\circ)$ 上嚴格遞增（一一對應），故 $B = 90^\\circ - A$，即 $A + B = 90^\\circ$。",
            "因此 $C = 180^\\circ - (A + B) = 90^\\circ$，即 $C$ 為直角。",
            "(b) 因 $A$ 為銳角且 $\\cos A = \\frac{3}{5}$，故 $\\sin A = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$。",
            "在直角 $\\triangle ABC$ 中，斜邊 $c = 10$，故 $a = c\\sin A = 10 \\times \\frac{4}{5} = 8$，$b = c\\sin B = 10 \\times \\frac{3}{5} = 6$。",
            "三角形面積為 $S = \\frac{1}{2}ab = \\frac{1}{2} \\times 8 \\times 6 = 24$。"
          ],
          "ans": "(a) 證畢；(b) $a = 8$，$b = 6$，面積為 $24$",
          "quickTip": "經典 $6-8-10$ 直角三角形！也可用和角公式另證 (a)：$\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B = \\frac{3}{5}\\cdot\\frac{4}{5} - \\frac{4}{5}\\cdot\\frac{3}{5} = 0$！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 交錯平方和恆等式證明",
        "score": "8分",
        "q": "用數學歸納法證明：對所有正整數 $n$，$$\\sum_{k=1}^n (-1)^{k-1} k^2 = (-1)^{n-1} \\frac{n(n + 1)}{2}$$<br>(a) 寫出起始驗證、假設、歸納步驟與結論。(8分)",
        "knowledge": {
          "formulas": [
            "(-1)^{m-1} = -(-1)^m",
            "-\\frac{m(m + 1)}{2} + (m + 1)^2 = (m + 1)\\left(m + 1 - \\frac{m}{2}\\right) = \\frac{(m + 1)(m + 2)}{2}"
          ],
          "points": [
            "<b>交錯符號整理技巧</b>：將歸納假設中的 $(-1)^{m-1}$ 改寫為 $-(-1)^m$，即可與新增項 $(-1)^m (m + 1)^2$ 提出公因式 $(-1)^m$！",
            "<b>提公因式 $(m + 1)$ 再通分</b>：提取 $(m + 1)$ 後一眼就化出 $\\frac{(m + 1)(m + 2)}{2}$，完全不必展開成二次式再重新因式分解！"
          ],
          "pitfall": "數學歸納法四大得分點缺一不可：① 起始驗證 $n = 1$；② 明確寫出歸納假設 $n = m$；③ 歸納步驟中必須明確使用歸納假設；④ 結尾寫出「由數學歸納法原理，命題對所有正整數 $n$ 成立」。"
        },
        "solution": {
          "thinking": "按照數學歸納法四步驟嚴謹書寫，歸納遞推時提取公因式 $(-1)^m(m + 1)$ 快速化簡。",
          "steps": [
            "① <b>起始驗證</b>：當 $n = 1$ 時，左式 $= (-1)^0 \\cdot 1^2 = 1$，右式 $= (-1)^0 \\cdot \\frac{1 \\times 2}{2} = 1$，左式 $=$ 右式，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m$ 為正整數）時命題成立，即：$$\\sum_{k=1}^m (-1)^{k-1} k^2 = (-1)^{m-1} \\frac{m(m + 1)}{2}$$",
            "③ <b>歸納步驟</b>：當 $n = m + 1$ 時，利用歸納假設得：",
            "$$\\sum_{k=1}^{m+1} (-1)^{k-1} k^2 = (-1)^{m-1} \\frac{m(m + 1)}{2} + (-1)^m (m + 1)^2$$",
            "因 $(-1)^{m-1} = -(-1)^m$，提取公因式 $(-1)^m$ 得：",
            "$$= (-1)^m \\left[-\\frac{m(m + 1)}{2} + (m + 1)^2\\right] = (-1)^m (m + 1) \\left(-\\frac{m}{2} + m + 1\\right) = (-1)^m \\frac{(m + 1)(m + 2)}{2}$$",
            "此即 $n = m + 1$ 時的右式，故命題對 $n = m + 1$ 亦成立。",
            "④ <b>結論</b>：由數學歸納法原理，原等式對所有正整數 $n$ 均成立。"
          ],
          "ans": "證畢",
          "quickTip": "考前檢查 $n = 2$ 與 $n = 3$：$1 - 4 = -3 = -\\frac{2 \\times 3}{2}$，$1 - 4 + 9 = 6 = \\frac{3 \\times 4}{2}$，確保符號次方完全沒抄錯！"
        }
      },
      {
        "year": "Mock Y",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓過外點切線、切點弦與三角形面積",
        "score": "8分",
        "q": "過點 $P(0, 3)$ 的直線與橢圓 $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ 相切。<br>(a) 求兩條切線的斜率。(4分)<br>(b) 求兩切點 $A, B$ 及 $\\triangle PAB$ 的面積。(4分)",
        "knowledge": {
          "formulas": [
            "\\Delta = 0 \\iff \\text{直線與橢圓相切}",
            "\\text{切點弦方程：}\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1"
          ],
          "points": [
            "<b>判別式定切線斜率</b>：過 $P(0, 3)$ 的切線必不豎直（因 $x = 0$ 與橢圓交於兩點），設 $y = kx + 3$ 代入橢圓令 $\\Delta = 0$ 即可。",
            "<b>重根公式速求切點</b>：相切時二次方程有重根 $x = -\\frac{B}{2A}$，代入即得兩切點坐標；因對稱性，兩切點縱坐標相同（$AB$ 水平）！"
          ],
          "pitfall": "在 (a) 中解 $9k^2 = 5$ 時切勿漏掉負斜率；在 (b) 中計算高時是 $P$ 的縱坐標 $3$ 減去 $AB$ 的縱坐標 $\\frac{4}{3}$，得 $\\frac{5}{3}$！"
        },
        "solution": {
          "thinking": "(a) 設切線 $y = kx + 3$ 與橢圓聯立，令 $\\Delta = 0$ 求 $k$；(b) 用重根公式求出兩切點 $A, B$，利用 $AB$ 平行 $x$ 軸速算 $\\triangle PAB$ 面積。",
          "steps": [
            "(a) 豎直線 $x = 0$ 與橢圓交於 $(0, \\pm 2)$ 非切線，故可設切線為 $y = kx + 3$。",
            "代入橢圓方程 $4x^2 + 9y^2 = 36$，展開整理得：",
            "$$(4 + 9k^2)x^2 + 54kx + 45 = 0$$",
            "直線與橢圓相切 $\\iff \\Delta = 0$：",
            "$$\\Delta = (54k)^2 - 4(4 + 9k^2)(45) = 2916k^2 - 720 - 1620k^2 = 1296k^2 - 720 = 144(9k^2 - 5) = 0$$",
            "解得 $k^2 = \\frac{5}{9}$，故兩條切線的斜率為 $k = \\pm\\frac{\\sqrt{5}}{3}$。",
            "(b) 相切時方程的重根為 $x = -\\frac{54k}{2(4 + 9k^2)} = -\\frac{27k}{4 + 5} = -3k$。",
            "當 $k = \\frac{\\sqrt{5}}{3}$ 時，$x = -\\sqrt{5}$，$y = \\frac{\\sqrt{5}}{3}(-\\sqrt{5}) + 3 = \\frac{4}{3}$；同理 $k = -\\frac{\\sqrt{5}}{3}$ 時，$x = \\sqrt{5}$，$y = \\frac{4}{3}$。",
            "故兩切點為 $A\\left(-\\sqrt{5}, \\frac{4}{3}\\right)$ 與 $B\\left(\\sqrt{5}, \\frac{4}{3}\\right)$。",
            "線段 $AB$ 水平，底長 $|AB| = 2\\sqrt{5}$，點 $P(0, 3)$ 到直線 $AB$（$y = \\frac{4}{3}$）的高為 $h = 3 - \\frac{4}{3} = \\frac{5}{3}$。",
            "故 $S_{\\triangle PAB} = \\frac{1}{2} \\times 2\\sqrt{5} \\times \\frac{5}{3} = \\frac{5\\sqrt{5}}{3}$。"
          ],
          "ans": "(a) $k = \\pm\\frac{\\sqrt{5}}{3}$；(b) $A\\left(-\\sqrt{5}, \\frac{4}{3}\\right)$、$B\\left(\\sqrt{5}, \\frac{4}{3}\\right)$，$S_{\\triangle PAB} = \\frac{5\\sqrt{5}}{3}$",
          "quickTip": "切點弦秒驗 (b)：過 $P(0, 3)$ 的切點弦方程為 $\\frac{0 \\cdot x}{9} + \\frac{3y}{4} = 1 \\implies y = \\frac{4}{3}$，代入橢圓立刻秒出 $x = \\pm\\sqrt{5}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動斜率 $k$，觀察過 $P(0,3)$ 的直線與橢圓 $\\frac{x^2}{9}+\\frac{y^2}{4}=1$ 相切
            </div>
            <div id="vis-my-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $k$：</label>
              <input type="range" id="myQ20Slider" min="-150" max="150" value="75" step="1">
              <span class="ival" id="myQ20Val">k = 0.75</span>
            </div>
            <div class="step-txt" id="myQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-my-q20');
          const slider = host.querySelector('#myQ20Slider');
          const valLbl = host.querySelector('#myQ20Val');
          const info = host.querySelector('#myQ20Info');

          function update(v) {
            const k = v / 100;
            const kTan = Math.sqrt(5) / 3;
            const W = 340, H = 210, cx = 170, cy = 128, sc = 36;
            const sx = x => cx + x * sc;
            const sy = y => cy - y * sc;

            const xA = -Math.sqrt(5), yA = 4 / 3;
            const xB = Math.sqrt(5), yB = 4 / 3;
            const lx1 = -4.2, ly1 = k * lx1 + 3;
            const lx2 = 4.2, ly2 = k * lx2 + 3;
            const isTan = Math.abs(Math.abs(k) - kTan) < 0.025;
            const disc = 144 * (9 * k * k - 5);

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${3*sc}" ry="${2*sc}" fill="rgba(5,150,105,0.08)" stroke="#059669" stroke-width="2"/>
                <polygon points="${sx(0)},${sy(3)} ${sx(xA).toFixed(1)},${sy(yA).toFixed(1)} ${sx(xB).toFixed(1)},${sy(yB).toFixed(1)}" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/>
                <line x1="${sx(lx1).toFixed(1)}" y1="${sy(ly1).toFixed(1)}" x2="${sx(lx2).toFixed(1)}" y2="${sy(ly2).toFixed(1)}" stroke="${isTan ? '#059669' : '#e11d48'}" stroke-width="2.2"/>
                <circle cx="${sx(0)}" cy="${sy(3)}" r="4" fill="#1e293b"/>
                <text x="${sx(0)+6}" y="${sy(3)+3}" font-size="10.5" font-weight="800" fill="#1e293b">P(0,3)</text>
                <circle cx="${sx(xA).toFixed(1)}" cy="${sy(yA).toFixed(1)}" r="4" fill="#d97706"/>
                <text x="${(sx(xA)-18).toFixed(1)}" y="${(sy(yA)-6).toFixed(1)}" font-size="10" font-weight="800" fill="#d97706">A</text>
                <circle cx="${sx(xB).toFixed(1)}" cy="${sy(yB).toFixed(1)}" r="4" fill="#d97706"/>
                <text x="${(sx(xB)+6).toFixed(1)}" y="${(sy(yB)-6).toFixed(1)}" font-size="10" font-weight="800" fill="#d97706">B</text>
              </svg>
            `;
            valLbl.textContent = `k = ${k.toFixed(2)}` + (isTan ? ' ★' : '');
            const status = isTan
              ? '<span style="color:#059669; font-weight:800;">★ 恰好相切（$\\Delta = 0$，$k = \\pm\\frac{\\sqrt{5}}{3} \\approx \\pm 0.75$）！</span>'
              : disc > 0
                ? '直線與橢圓<b>相交於兩點</b>（$\\Delta > 0$）'
                : '直線與橢圓<b>相離</b>（$\\Delta < 0$）';
            info.innerHTML = `${status}<br>橘色陰影為 $\\triangle PAB$，面積 $= \\frac{5\\sqrt{5}}{3} \\approx 3.73$`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(75);
        }
      }
    ]
  });
})();
