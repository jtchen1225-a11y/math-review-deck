/* 澳門四校聯考數學模擬卷 Mock X · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock X 正卷",
    year: "Mock X",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock X 正卷",
    color: "#2563eb",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 交集與元素個數",
        "score": "4分",
        "q": "設 $A = \\{x : x^2 = 4\\}$，$B = \\{x : x < 0\\}$，則 $|A \\cap B| = (\\quad)$。",
        "options": [
          "A. $0$",
          "B. $2$",
          "C. $3$",
          "D. $1$",
          "E. $4$"
        ],
        "knowledge": {
          "formulas": [
            "x^2 = 4 \\iff x = \\pm 2",
            "A \\cap B = \\{x : x \\in A \\text{ 且 } x \\in B\\}"
          ],
          "points": [
            "<b>先列舉再取交集</b>：將描述法集合 $A$ 化為列舉法 $\\{-2, 2\\}$，再逐一檢驗是否滿足 $B$ 的條件 $x < 0$。",
            "<b>基數符號</b>：$|S|$ 表示有限集合 $S$ 的元素個數，而非某個元素的數值。"
          ],
          "pitfall": "切勿忘記 $x^2 = 4$ 有正負兩個根 $\\pm 2$，也切勿把交集元素 $-2$ 的數值或絕對值 $2$ 誤當作元素個數！"
        },
        "solution": {
          "thinking": "先解方程求出集合 $A$ 的全部元素，再篩選滿足 $x < 0$ 的元素並數出個數。",
          "steps": [
            "解 $x^2 = 4$ 得 $x = 2$ 或 $x = -2$，故 $A = \\{-2, 2\\}$。",
            "集合 $B = \\{x : x < 0\\}$ 表示所有負實數，因此 $A \\cap B = \\{-2\\}$。",
            "交集僅含 $1$ 個元素，故 $|A \\cap B| = 1$。"
          ],
          "ans": "D",
          "quickTip": "$A = \\{-2, 2\\}$ 中只有 $-2 < 0$，交集只有 $1$ 個元素，秒選 D！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 完全平方式與重根",
        "score": "4分",
        "q": "方程 $x^2 - 4x + 4 = 0$ 的重根為 $(\\quad)$。",
        "options": [
          "A. $2$",
          "B. $-2$",
          "C. $4$",
          "D. $0$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "(x - a)^2 = x^2 - 2ax + a^2",
            "\\Delta = b^2 - 4ac = 0 \\implies x = -\\frac{b}{2a}"
          ],
          "points": [
            "<b>完全平方公式</b>：識別 $x^2 - 4x + 4 = (x - 2)^2$，直接讀出重根 $x = 2$。",
            "<b>對稱軸求重根</b>：當判別式 $\\Delta = 0$ 時，唯一重根必為 $x = -\\frac{b}{2a}$。"
          ],
          "pitfall": "展開 $(x - 2)^2 = 0$ 時，重根是 $x = 2$，切勿受中間項 $-4x$ 影響誤選 $-2$！"
        },
        "solution": {
          "thinking": "將方程左邊配成完全平方式，直接求出重根。",
          "steps": [
            "左式可因式分解為完全平方式：$x^2 - 4x + 4 = (x - 2)^2 = 0$。",
            "解得二重實根 $x_1 = x_2 = 2$。"
          ],
          "ans": "A",
          "quickTip": "一眼看出 $(x - 2)^2 = 0$，重根為 $2$，秒選 A！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 正方體表面積",
        "score": "4分",
        "q": "棱長為 $2$ 的正方體，其表面積為 $(\\quad)$。",
        "options": [
          "A. $8$",
          "B. $12$",
          "C. $24$",
          "D. $16$",
          "E. $48$"
        ],
        "knowledge": {
          "formulas": [
            "S_{\\text{正方體}} = 6a^2, \\quad V_{\\text{正方體}} = a^3"
          ],
          "points": [
            "<b>六面全等</b>：正方體共有 $6$ 個全等的正方形面，每個面的面積為 $a^2$，故總表面積為 $6a^2$。"
          ],
          "pitfall": "切勿把表面積 $6a^2 = 24$ 與體積 $a^3 = 8$ 或側面積 $4a^2 = 16$ 混淆！"
        },
        "solution": {
          "thinking": "代入正方體表面積公式 $S = 6a^2$ 計算。",
          "steps": [
            "正方體棱長 $a = 2$，每個正方形面的面積為 $2^2 = 4$。",
            "正方體共有 $6$ 個面，故表面積為 $6 \\times 4 = 24$。"
          ],
          "ans": "C",
          "quickTip": "$6 \\times 2^2 = 24$，注意不要錯算成體積 $2^3 = 8$，秒選 C！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "指數運算 · 分數與負指數化簡",
        "score": "4分",
        "q": "若 $a > 0$，則 $\\frac{a^{3/2} + a^{-1/2}}{a^{1/2} + a^{-3/2}} = (\\quad)$。",
        "options": [
          "A. $\\frac{1}{a}$",
          "B. $a^2$",
          "C. $\\sqrt{a}$",
          "D. $1$",
          "E. $a$"
        ],
        "knowledge": {
          "formulas": [
            "a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}"
          ],
          "points": [
            "<b>消負指數法</b>：分子分母同乘 $a^{3/2}$，將所有分數負指數轉成正整數次冪再約分。",
            "<b>提公因式法</b>：觀察分子兩項指數恰好比分母對應兩項都大 $1$，直接提出公因式 $a$ 即可一秒約分！"
          ],
          "pitfall": "切勿將分子分母逐項相除誤算為 $\\frac{a^{3/2}}{a^{1/2}} + \\frac{a^{-1/2}}{a^{-3/2}} = a + a = 2a$！"
        },
        "solution": {
          "thinking": "分子分母同乘 $a^{3/2}$ 消去負分數指數，再提出公因式約分。",
          "steps": [
            "因 $a > 0$，分子分母同乘 $a^{3/2}$：",
            "$$\\frac{a^{3/2} + a^{-1/2}}{a^{1/2} + a^{-3/2}} = \\frac{a^{3/2} \\cdot a^{3/2} + a^{-1/2} \\cdot a^{3/2}}{a^{1/2} \\cdot a^{3/2} + a^{-3/2} \\cdot a^{3/2}} = \\frac{a^3 + a}{a^2 + 1}$$",
            "分子提出公因式 $a$，得 $\\frac{a(a^2 + 1)}{a^2 + 1} = a$。"
          ],
          "ans": "E",
          "quickTip": "分子每一項指數都比分母高 $1$：$a^{3/2} + a^{-1/2} = a(a^{1/2} + a^{-3/2})$，直接約分得 $a$（或代入 $a = 4$ 驗算），秒選 E！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "對數運算 · 換底公式與倒數性質",
        "score": "4分",
        "q": "若 $a = \\log_2 5$，則 $\\log_{10} 2 = (\\quad)$。",
        "options": [
          "A. $\\frac{1}{a}$",
          "B. $\\frac{1}{1 + a}$",
          "C. $1 + a$",
          "D. $\\frac{a}{1 + a}$",
          "E. $1 - a$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_b c = \\frac{1}{\\log_c b}",
            "\\log_2 10 = \\log_2 (2 \\times 5) = \\log_2 2 + \\log_2 5 = 1 + \\log_2 5"
          ],
          "points": [
            "<b>統一底數</b>：已知條件以 $2$ 為底，利用換底倒數公式將 $\\log_{10} 2$ 轉化為 $\\frac{1}{\\log_2 10}$。",
            "<b>拆解真數</b>：把 $10$ 寫成 $2 \\times 5$，立即與 $\\log_2 5 = a$ 接軌。"
          ],
          "pitfall": "切勿忘記取倒數而誤選 $1 + a$，或把 $\\log_2(2 \\times 5)$ 錯拆為 $\\log_2 2 \\times \\log_2 5$！"
        },
        "solution": {
          "thinking": "利用換底公式將底數化為 $2$，再把 $\\log_2 10$ 拆成 $\\log_2 2 + \\log_2 5$。",
          "steps": [
            "由對數倒數公式得：$\\log_{10} 2 = \\frac{1}{\\log_2 10}$。",
            "拆解真數：$\\log_2 10 = \\log_2 (2 \\times 5) = \\log_2 2 + \\log_2 5 = 1 + a$。",
            "代入得 $\\log_{10} 2 = \\frac{1}{1 + a}$。"
          ],
          "ans": "B",
          "quickTip": "$\\log_2 10 = 1 + \\log_2 5 = 1 + a$，取倒數就是 $\\log_{10} 2 = \\frac{1}{1 + a}$，秒選 B！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "不等式 · 絕對值不等式組與區間交集",
        "score": "4分",
        "q": "同時滿足 $|x| \\ge 1$ 及 $|x - 1| < 2$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $(-1, 3)$",
          "B. $[-1, 3)$",
          "C. $(-1, 1]$",
          "D. $[1, 3)$",
          "E. $[1, 3]$"
        ],
        "knowledge": {
          "formulas": [
            "|x| \\ge a \\iff x \\le -a \\text{ 或 } x \\ge a \\quad (a > 0)",
            "|x - c| < r \\iff c - r < x < c + r"
          ],
          "points": [
            "<b>大於取兩邊，小於夾中間</b>：$|x| \\ge 1$ 對應 $(-\\infty, -1] \\cup [1, +\\infty)$；$|x - 1| < 2$ 對應 $(-1, 3)$。",
            "<b>端點開閉檢查</b>：$-1$ 不屬於 $(-1, 3)$，故左分支 $(-\\infty, -1]$ 與 $(-1, 3)$ 的交集為空集！"
          ],
          "pitfall": "最易錯點是端點 $-1$ 與 $3$：$-1$ 是嚴格小於（開端點），故 $x = -1$ 不滿足 $|x - 1| < 2$；$3$ 亦為開端點，故不可選 $[1, 3]$！"
        },
        "solution": {
          "thinking": "分別解出兩個絕對值不等式，再於數軸上求其交集。",
          "steps": [
            "由 $|x| \\ge 1$ 得 $x \\le -1$ 或 $x \\ge 1$。",
            "由 $|x - 1| < 2$ 得 $-2 < x - 1 < 2$，即 $-1 < x < 3$。",
            "求兩解集的交集：$((-\\infty, -1] \\cup [1, +\\infty)) \\cap (-1, 3) = [1, 3)$。"
          ],
          "ans": "D",
          "quickTip": "代入特值 $x = 1$（滿足）、$x = 3$（不滿足）、$x = -1$（不滿足），立刻鎖定 $[1, 3)$，秒選 D！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 圓桌排列與捆綁法",
        "score": "4分",
        "q": "六人圍圓桌坐下，旋轉視為相同、鏡像視為不同。指定甲乙必須相鄰，共有多少種坐法？",
        "options": [
          "A. $48$",
          "B. $24$",
          "C. $120$",
          "D. $96$",
          "E. $72$"
        ],
        "knowledge": {
          "formulas": [
            "n \\text{ 人圓桌排列數} = (n - 1)!",
            "\\text{相鄰問題} \\implies \\text{捆綁法：整體圓排} \\times \\text{內部全排}"
          ],
          "points": [
            "<b>捆綁法</b>：將必須相鄰的甲乙綁成 $1$ 個大單位，連同其餘 $4$ 人共 $5$ 個單位進行圓桌排列。",
            "<b>旋轉同、鏡像異</b>：標準圓桌排列公式為 $(5 - 1)! = 4!$，不需再除以 $2$；最後別忘記甲乙內部互換有 $2!$ 種。"
          ],
          "pitfall": "常見兩大失誤：① 忘記甲乙可以左右互換漏乘 $2!$（誤選 $24$）；② 忘記圓桌旋轉去重而用了直線排列 $5! \\times 2!$！"
        },
        "solution": {
          "thinking": "用捆綁法把甲乙視為一個整體，先求 $5$ 個單位的圓桌排列數，再乘以甲乙內部排列數。",
          "steps": [
            "將甲、乙綁為一個整體，與其餘 $4$ 人共形成 $5$ 個排隊單位。",
            "$5$ 個單位圍圓桌排列（旋轉視為相同），共有 $(5 - 1)! = 4! = 24$ 種排法。",
            "甲、乙兩人在整體內部的相對次序有 $2! = 2$ 種（甲左乙右或乙左甲右）。",
            "由乘法原理，共有 $24 \\times 2 = 48$ 種坐法。"
          ],
          "ans": "A",
          "quickTip": "固定甲的位置（消除旋轉重複），乙可坐甲左或甲右（$2$ 種），剩下 $4$ 個位置由其餘 $4$ 人全排（$4! = 24$），共 $2 \\times 24 = 48$，秒選 A！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計基礎 · 平均數與總和差",
        "score": "4分",
        "q": "六個數的平均數為 $4$。刪去其中一個數後，餘下五個數的平均數為 $3$。刪去的數為 $(\\quad)$。",
        "options": [
          "A. $7$",
          "B. $8$",
          "C. $9$",
          "D. $6$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{總和} = \\text{平均數} \\times \\text{個數}",
            "x_{\\text{刪去}} = S_6 - S_5"
          ],
          "points": [
            "<b>總和還原法</b>：遇到「增減數據後平均數變化」的題目，第一步永遠是把平均數乘以個數還原成總和，再作差。"
          ],
          "pitfall": "切勿把兩次平均數之差 $4 - 3 = 1$ 直接當答案，也切勿算錯 $6 \\times 4 = 24$ 與 $5 \\times 3 = 15$！"
        },
        "solution": {
          "thinking": "先計算原本六個數的總和與刪去後五個數的總和，兩者相減即為刪去的數。",
          "steps": [
            "原本六個數的總和為 $6 \\times 4 = 24$。",
            "刪去一個數後，餘下五個數的總和為 $5 \\times 3 = 15$。",
            "故刪去的數為 $24 - 15 = 9$。"
          ],
          "ans": "C",
          "quickTip": "移多補少法：餘下 $5$ 個數平均各掉了 $1$（共少了 $5$），故刪去的數比原平均數 $4$ 多出 $5$，即 $4 + 5 = 9$，秒選 C！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 指定項係數",
        "score": "4分",
        "q": "$(x^2 + 1)^6$ 中 $x^6$ 的係數為 $(\\quad)$。",
        "options": [
          "A. $6$",
          "B. $15$",
          "C. $12$",
          "D. $1$",
          "E. $20$"
        ],
        "knowledge": {
          "formulas": [
            "T_{r+1} = \\binom{n}{r} a^r b^{n-r}",
            "\\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20"
          ],
          "points": [
            "<b>次方對應</b>：由於括號內是 $x^2$ 而非 $x$，要湊出 $x^6 = (x^2)^3$，只需從 $6$ 個因式中選出 $3$ 個取 $x^2$，其餘 $3$ 個取 $1$。"
          ],
          "pitfall": "切勿沒看清底數是 $x^2$ 而誤取 $r = 6$ 算出 $\\binom{6}{6} = 1$！"
        },
        "solution": {
          "thinking": "寫出二項展開式通項，令 $x$ 的指數等於 $6$ 求出 $r$ 並計算組合數。",
          "steps": [
            "$(x^2 + 1)^6$ 展開式的通項為 $T_{r+1} = \\binom{6}{r} (x^2)^r \\cdot 1^{6-r} = \\binom{6}{r} x^{2r}$。",
            "令 $2r = 6$，解得 $r = 3$。",
            "故 $x^6$ 的係數為 $\\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$。"
          ],
          "ans": "E",
          "quickTip": "要湊 $x^6 = (x^2)^3$ 就是從 $6$ 個括號選 $3$ 個 $x^2$，係數為 $C_6^3 = 20$，秒選 E！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "解析幾何 · 圓的垂徑定理與弦所在直線",
        "score": "4分",
        "q": "圓 $x^2 + y^2 = 25$ 的一條弦中點為 $(0, 3)$，則弦所在直線為 $(\\quad)$。",
        "options": [
          "A. $x = 3$",
          "B. $y = 3$",
          "C. $y = 0$",
          "D. $x + y = 3$",
          "E. $x = 0$"
        ],
        "knowledge": {
          "formulas": [
            "OM \\perp AB \\quad (O\\text{ 為圓心，}M\\text{ 為弦 }AB\\text{ 中點})"
          ],
          "points": [
            "<b>垂徑定理</b>：圓心 $O$ 與弦中點 $M$ 的連線必垂直於該弦。",
            "<b>特殊位置直覺</b>：圓心 $O(0,0)$ 與 $M(0,3)$ 同在 $y$ 軸上，$OM$ 為豎直線，故弦必為過 $(0,3)$ 的水平線 $y = 3$！"
          ],
          "pitfall": "切勿把水平線寫成 $x = 3$（$x = 3$ 是豎直線且不經過 $(0, 3)$）！"
        },
        "solution": {
          "thinking": "先確認圓心與弦中點的位置關係，利用垂徑定理決定弦的方向與方程。",
          "steps": [
            "圓 $x^2 + y^2 = 25$ 的圓心為 $O(0, 0)$，半徑 $r = 5$。",
            "弦中點 $M(0, 3)$ 在圓內，且連線 $OM$ 位於 $y$ 軸上（豎直方向）。",
            "由垂徑定理，弦必垂直於 $OM$，即為水平直線；又因弦經過 $(0, 3)$，故直線方程為 $y = 3$。"
          ],
          "ans": "B",
          "quickTip": "點 $(0, 3)$ 在圓心 $(0, 0)$ 正上方，垂徑定理告訴我們弦一定是水平線 $y = 3$，秒選 B！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "解析幾何 · 拋物線焦半徑公式",
        "score": "4分",
        "q": "拋物線 $y^2 = 16x$ 上一點的橫坐標為 $5$。該點到焦點的距離為 $(\\quad)$。",
        "options": [
          "A. $5$",
          "B. $4$",
          "C. $\\sqrt{41}$",
          "D. $9$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "y^2 = 4px \\implies \\text{焦點 } F(p, 0),\\ \\text{準線 } x = -p",
            "|PF| = x_0 + p \\quad (\\text{焦半徑公式})"
          ],
          "points": [
            "<b>拋物線定義轉化距離</b>：拋物線上任意點到焦點的距離，恆等於該點到準線的距離。",
            "<b>免求縱坐標</b>：由 $y^2 = 16x$ 得 $4p = 16 \\implies p = 4$，直接用 $x_0 + p = 5 + 4 = 9$，不必先算 $y = \\pm\\sqrt{80}$ 再套兩點距離公式！"
          ],
          "pitfall": "注意課本若記標準式為 $y^2 = 2px$，則 $2p = 16 \\implies p = 8$，焦半徑是 $x_0 + \\frac{p}{2} = 5 + 4 = 9$；切勿搞混 $p$ 與 $\\frac{p}{2}$！"
        },
        "solution": {
          "thinking": "將拋物線與標準式對照求出焦點與準線，直接套用焦半徑公式。",
          "steps": [
            "對照標準式 $y^2 = 4px$（開口向右），由 $4p = 16$ 得 $p = 4$。",
            "故焦點為 $F(4, 0)$，準線為 $x = -4$。",
            "由拋物線定義，橫坐標 $x_0 = 5$ 的點到焦點的距離等於它到準線 $x = -4$ 的距離：",
            "$$|PF| = x_0 - (-4) = 5 + 4 = 9$$"
          ],
          "ans": "D",
          "quickTip": "記口訣「係數除以 $4$ 得焦距參數」：$16 \\div 4 = 4$，焦半徑 $= 5 + 4 = 9$，秒選 D！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "機率論 · 獨立事件與條件機率",
        "score": "4分",
        "q": "事件 $A, B$ 獨立且 $P(A) = \\frac{1}{2}$，$P(B) = \\frac{1}{4}$。已知 $A$ 已發生，$B$ 不發生的機率為 $(\\quad)$。",
        "options": [
          "A. $\\frac{3}{4}$",
          "B. $\\frac{3}{8}$",
          "C. $\\frac{1}{4}$",
          "D. $\\frac{1}{2}$",
          "E. $\\frac{1}{8}$"
        ],
        "knowledge": {
          "formulas": [
            "A, B \\text{ 獨立} \\implies A, \\overline{B} \\text{ 亦獨立}",
            "P(\\overline{B} \\mid A) = P(\\overline{B}) = 1 - P(B)"
          ],
          "points": [
            "<b>獨立性的本質</b>：$A$ 是否發生完全不影響 $B$（或 $\\overline{B}$）發生的機率，因此 $P(A) = \\frac{1}{2}$ 在條件機率中是「干擾數據」。",
            "<b>條件機率公式驗證</b>：$P(\\overline{B} \\mid A) = \\frac{P(A \\cap \\overline{B})}{P(A)} = \\frac{P(A)P(\\overline{B})}{P(A)} = P(\\overline{B})$。"
          ],
          "pitfall": "切勿把條件機率 $P(\\overline{B} \\mid A)$ 與聯合機率 $P(A \\cap \\overline{B}) = \\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}$ 混淆！"
        },
        "solution": {
          "thinking": "利用獨立事件的性質，直接將條件機率化為補事件機率。",
          "steps": [
            "因為事件 $A$ 與 $B$ 相互獨立，所以 $A$ 與 $\\overline{B}$ 也相互獨立。",
            "已知 $A$ 已發生下，$B$ 不發生的條件機率為：",
            "$$P(\\overline{B} \\mid A) = P(\\overline{B}) = 1 - P(B) = 1 - \\frac{1}{4} = \\frac{3}{4}$$"
          ],
          "ans": "A",
          "quickTip": "獨立事件「互不干擾」，已知 $A$ 發生對 $B$ 毫無影響，直接算 $1 - \\frac{1}{4} = \\frac{3}{4}$，秒選 A！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "等比數列 · 負公比與奇偶項正負交替",
        "score": "4分",
        "q": "等比數列滿足 $a_2 = -4$，$a_4 = -16$，且公比 $q < 0$。則 $a_1 + a_3 = (\\quad)$。",
        "options": [
          "A. $-10$",
          "B. $12$",
          "C. $10$",
          "D. $-12$",
          "E. $20$"
        ],
        "knowledge": {
          "formulas": [
            "a_n = a_1 q^{n-1}, \\quad \\frac{a_4}{a_2} = q^2",
            "a_1 = \\frac{a_2}{q}, \\quad a_3 = a_2 q"
          ],
          "points": [
            "<b>隔項相除求 $q^2$</b>：$\\frac{a_4}{a_2} = q^2 = 4$，配合題設 $q < 0$ 唯一確定 $q = -2$。",
            "<b>正負交替規律</b>：公比為負時，偶數項 $a_2, a_4$ 全為負，故奇數項 $a_1, a_3$ 全為正，其和必為正數！"
          ],
          "pitfall": "切勿看到 $a_2, a_4$ 都是負數就誤以為公比取 $q = 2$，漏看了條件「$q < 0$」而錯選 $-10$！"
        },
        "solution": {
          "thinking": "先由 $a_4 / a_2 = q^2$ 結合 $q < 0$ 求出公比，再反推 $a_1$ 與 $a_3$ 相加。",
          "steps": [
            "由等比數列性質：$q^2 = \\frac{a_4}{a_2} = \\frac{-16}{-4} = 4$。",
            "因題設 $q < 0$，故取 $q = -2$。",
            "計算得 $a_1 = \\frac{a_2}{q} = \\frac{-4}{-2} = 2$，$a_3 = a_2 \\cdot q = (-4)(-2) = 8$。",
            "因此 $a_1 + a_3 = 2 + 8 = 10$。"
          ],
          "ans": "C",
          "quickTip": "直接提取公因式：$a_1 + a_3 = \\frac{a_2 + a_4}{q} = \\frac{-4 + (-16)}{-2} = \\frac{-20}{-2} = 10$，一步秒殺 C！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 目標函數在整條邊上取最值",
        "score": "4分",
        "q": "已知 $x, y \\ge 0$，$x + 2y \\le 6$。若 $ax + y$ 在整條連接 $(6, 0)$ 與 $(0, 3)$ 的邊上都取最大值，則 $a = (\\quad)$。",
        "options": [
          "A. $2$",
          "B. $1$",
          "C. $3$",
          "D. $0$",
          "E. $\\frac{1}{2}$"
        ],
        "knowledge": {
          "formulas": [
            "z = ax + y \\iff y = -ax + z",
            "\\text{整條邊取最值} \\iff \\text{目標直線與該邊平行（斜率相等）}"
          ],
          "points": [
            "<b>斜率匹配法</b>：邊界直線 $x + 2y = 6$ 的斜率為 $-\\frac{1}{2}$；目標直線 $ax + y = z$ 的斜率為 $-a$，兩者平行必有 $-a = -\\frac{1}{2}$。",
            "<b>端點等值法</b>：若整條線段皆取最大值，兩端點 $(6, 0)$ 與 $(0, 3)$ 的目標函數值必相等：$6a + 0 = 0 + 3 \\implies a = \\frac{1}{2}$。"
          ],
          "pitfall": "切勿把 $x + 2y = 6$ 與 $ax + y = z$ 的係數比寫反（誤以為 $a = 2$）！把兩式同時對齊 $y$ 的係數為 $1$：$\\frac{1}{2}x + y = 3$ 即可一目了然。"
        },
        "solution": {
          "thinking": "利用目標函數在線段兩端點取值相等（或目標直線與邊界平行）直接求出 $a$，並驗證確為最大值。",
          "steps": [
            "可行域是由 $(0,0)$、$(6,0)$、$(0,3)$ 圍成的三角形，斜邊所在直線為 $x + 2y = 6$。",
            "若 $z = ax + y$ 在整條斜邊上都取最大值，則兩端點 $(6,0)$ 與 $(0,3)$ 的目標值必相等：",
            "$$a(6) + 0 = a(0) + 3 \\implies 6a = 3 \\implies a = \\frac{1}{2}$$",
            "驗證：當 $a = \\frac{1}{2}$ 時，$z = \\frac{1}{2}x + y = \\frac{1}{2}(x + 2y) \\le \\frac{1}{2}(6) = 3$，確實在整條邊 $x + 2y = 6$ 上取得最大值 $3$。"
          ],
          "ans": "E",
          "quickTip": "把約束條件兩邊除以 $2$ 得 $\\frac{1}{2}x + y \\le 3$，對照 $ax + y$ 一眼看出 $a = \\frac{1}{2}$，秒選 E！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動斜率參數 $a$，觀察目標直線 $ax + y = z_{\\max}$ 與可行域斜邊重合
            </div>
            <div id="vis-mx-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>參數 $a$：</label>
              <input type="range" id="mxQ14Slider" min="0" max="150" value="50" step="5">
              <span class="ival" id="mxQ14Val">a = 0.50</span>
            </div>
            <div class="step-txt" id="mxQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mx-q14');
          const slider = host.querySelector('#mxQ14Slider');
          const valLbl = host.querySelector('#mxQ14Val');
          const info = host.querySelector('#mxQ14Info');

          function update(v) {
            const a = v / 100;
            const zA = 6 * a;
            const zB = 3;
            const zMax = Math.max(zA, zB);
            const W = 340, H = 195, ox = 42, oy = 165, scx = 40, scy = 36;
            const sx = x => ox + x * scx;
            const sy = y => oy - y * scy;

            let lx1 = 0, ly1 = zMax, lx2 = 7, ly2 = zMax - 7 * a;
            if (a > 0.001) {
              lx2 = Math.min(7, zMax / a);
              ly2 = zMax - a * lx2;
            }
            const isMatch = Math.abs(a - 0.5) < 0.01;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="185" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="18" y1="${oy}" x2="${W-14}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="12" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(6)},${sy(0)} ${sx(0)},${sy(3)}" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2"/>
                <line x1="${sx(lx1).toFixed(1)}" y1="${sy(ly1).toFixed(1)}" x2="${sx(lx2).toFixed(1)}" y2="${sy(ly2).toFixed(1)}" stroke="${isMatch ? '#059669' : '#e11d48'}" stroke-width="${isMatch ? 3.2 : 2.2}" stroke-dasharray="${isMatch ? '' : '6,3'}"/>
                <circle cx="${sx(6)}" cy="${sy(0)}" r="4" fill="${zA >= zB ? '#e11d48' : '#2563eb'}"/>
                <text x="${sx(6)-14}" y="${sy(0)+15}" font-size="10.5" font-weight="700" fill="#334155">(6, 0)</text>
                <circle cx="${sx(0)}" cy="${sy(3)}" r="4" fill="${zB >= zA ? '#e11d48' : '#2563eb'}"/>
                <text x="${sx(0)+6}" y="${sy(3)-4}" font-size="10.5" font-weight="700" fill="#334155">(0, 3)</text>
                <text x="${sx(0)-14}" y="${sy(0)+15}" font-size="10.5" font-weight="700" fill="#64748b">O</text>
              </svg>
            `;
            valLbl.textContent = `a = ${a.toFixed(2)}` + (isMatch ? ' ★' : '');
            info.innerHTML = `在 $(6,0)$ 取值 $${zA.toFixed(2)}$，在 $(0,3)$ 取值 $3.00$，` +
              (isMatch
                ? '<span style="color:#059669; font-weight:800;">★ 兩端點同為 $3$，整條斜邊皆取最大值！</span>'
                : (zA > zB ? '僅在頂點 $(6,0)$ 取最大值。' : '僅在頂點 $(0,3)$ 取最大值。'));
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(50);
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "函數性質 · 反週期函數與週期推導",
        "score": "4分",
        "q": "已知 $f(x + 2) = -f(x)$，且 $0 \\le x < 2$ 時 $f(x) = x$。則 $f(5) - f(-1) = (\\quad)$。",
        "options": [
          "A. $0$",
          "B. $2$",
          "C. $-2$",
          "D. $4$",
          "E. $6$"
        ],
        "knowledge": {
          "formulas": [
            "f(x + T) = -f(x) \\implies f(x + 2T) = -f(x + T) = f(x)"
          ],
          "points": [
            "<b>半週期反號 $\\implies$ 週期加倍</b>：由 $f(x + 2) = -f(x)$ 遞推一次即得 $f(x + 4) = f(x)$，函數最小正週期為 $4$。",
            "<b>平移至已知區間 $[0, 2)$</b>：將自變量加減 $2$（變號）或加減 $4$（不變號），全部轉化回 $[0, 2)$ 內再代入 $f(x) = x$！"
          ],
          "pitfall": "計算 $f(5) - f(-1)$ 時，求得 $f(5) = 1$、$f(-1) = -1$，相減是 $1 - (-1) = 2$，切勿粗心算成 $1 - 1 = 0$！"
        },
        "solution": {
          "thinking": "由 $f(x + 2) = -f(x)$ 推出週期 $T = 4$，將 $f(5)$ 與 $f(-1)$ 均轉化至區間 $[0, 2)$ 求值。",
          "steps": [
            "由題意 $f(x + 4) = f((x + 2) + 2) = -f(x + 2) = f(x)$，故 $f(x)$ 是以 $4$ 為週期的函數。",
            "計算 $f(5) = f(5 - 4) = f(1) = 1$（因 $1 \\in [0, 2)$）。",
            "由 $f(x + 2) = -f(x)$ 令 $x = -1$，得 $f(1) = -f(-1) \\implies f(-1) = -f(1) = -1$。",
            "因此 $f(5) - f(-1) = 1 - (-1) = 2$。"
          ],
          "ans": "B",
          "quickTip": "每次加 $2$ 變號一次：$f(5) = -f(3) = f(1) = 1$，$f(-1) = -f(1) = -1$，差值 $1 - (-1) = 2$，秒選 B！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "數列綜合 · 由 $S_n$ 求通項與偶數項求和",
        "score": "8分",
        "q": "數列的前 $n$ 項和為 $S_n = 3n^2 - n$。<br>(a) 求通項 $a_n$。(4分)<br>(b) 求 $a_2 + a_4 + \\cdots + a_{2n}$。(4分)",
        "knowledge": {
          "formulas": [
            "a_1 = S_1, \\quad a_n = S_n - S_{n-1} \\ (n \\ge 2)",
            "\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}"
          ],
          "points": [
            "<b>$S_n$ 轉 $a_n$ 必檢驗 $n=1$</b>：必須先單獨算 $a_1 = S_1$，再算 $n \\ge 2$ 時的 $S_n - S_{n-1}$，最後驗證 $n=1$ 是否滿足同一公式！",
            "<b>無常數項二次和 $\\iff$ 等差數列</b>：$S_n = An^2 + Bn$ 無常數項，必為等差數列，其偶數項子數列 $\\{a_{2k}\\}$ 仍是等差數列（公差變為 $2d$）！"
          ],
          "pitfall": "在 (b) 中求和項數是 $n$ 項（從 $a_2$ 到 $a_{2n}$），不是 $2n$ 項！套用等差求和公式時切勿把項數寫成 $2n$。"
        },
        "solution": {
          "thinking": "(a) 用 $a_1 = S_1$ 與 $a_n = S_n - S_{n-1}$ 求出通項並驗算首項；(b) 寫出偶數項通項 $a_{2k}$ 再用等差數列求和公式計算。",
          "steps": [
            "(a) 當 $n = 1$ 時，$a_1 = S_1 = 3(1)^2 - 1 = 2$。",
            "當 $n \\ge 2$ 時，",
            "$$a_n = S_n - S_{n-1} = (3n^2 - n) - \\big[3(n-1)^2 - (n-1)\\big]$$",
            "$$= (3n^2 - n) - (3n^2 - 7n + 4) = 6n - 4$$",
            "檢驗 $n = 1$ 時，$6(1) - 4 = 2 = a_1$，符合通項。故對所有正整數 $n$，通項為 $a_n = 6n - 4$。",
            "(b) 令 $n = 2k$，得偶數項通項 $a_{2k} = 6(2k) - 4 = 12k - 4$（$k = 1, 2, \\dots, n$）。",
            "求和得：$$a_2 + a_4 + \\cdots + a_{2n} = \\sum_{k=1}^{n} (12k - 4) = 12 \\cdot \\frac{n(n+1)}{2} - 4n$$",
            "化簡得 $6n(n+1) - 4n = 6n^2 + 2n = 2n(3n + 1)$。"
          ],
          "ans": "(a) $a_n = 6n - 4$；(b) $2n(3n + 1)$（或 $6n^2 + 2n$）",
          "quickTip": "代入 $n = 1, 2$ 秒驗 (b)：$a_2 = 8$，$2(1)(4) = 8$；$a_2 + a_4 = 8 + 20 = 28$，$2(2)(7) = 28$，百分之百正確！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "多項式函數 · 待定係數法與因式分解求根",
        "score": "8分",
        "q": "已知 $f(x) = 2x^3 + ax^2 + bx + c$ 滿足 $f(0) = 0$，$f(1) = 0$，$f(-1) = 4$。<br>(a) 求 $a, b, c$。(4分)<br>(b) 求 $f$ 的所有非負實根。(4分)",
        "knowledge": {
          "formulas": [
            "f(0) = c = 0",
            "2x^3 + 2x^2 - 4x = 2x(x + 2)(x - 1)"
          ],
          "points": [
            "<b>消元順序</b>：先用 $f(0) = 0$ 瞬間求出常數項 $c = 0$，再將 $f(1)$ 與 $f(-1)$ 兩式相加減，輕鬆解出 $a, b$。",
            "<b>「非負」包含零</b>：非負實數是指 $x \\ge 0$，務必包含 $x = 0$，切勿誤當成「正實根」而丟掉 $0$！"
          ],
          "pitfall": "最大陷阱就在 (b) 的審題：「非負實根」是 $x \\ge 0$，答案必須包含 $0$ 與 $1$；漏寫 $0$ 會被扣分！"
        },
        "solution": {
          "thinking": "(a) 代入三個函數值建立聯立方程求解 $a, b, c$；(b) 提出公因式 $2x$ 後用十字相乘法分解，篩選所有滿足 $x \\ge 0$ 的實根。",
          "steps": [
            "(a) 由 $f(0) = 0$，直接得 $c = 0$。",
            "由 $f(1) = 0$ 得 $2(1)^3 + a(1)^2 + b(1) = 0 \\implies a + b = -2$ ①。",
            "由 $f(-1) = 4$ 得 $2(-1)^3 + a(-1)^2 + b(-1) = 4 \\implies a - b = 6$ ②。",
            "① $+$ ② 得 $2a = 4 \\implies a = 2$；代入 ① 得 $b = -4$。",
            "(b) 故 $f(x) = 2x^3 + 2x^2 - 4x$，因式分解得：",
            "$$f(x) = 2x(x^2 + x - 2) = 2x(x + 2)(x - 1)$$",
            "令 $f(x) = 0$，解得全部實根為 $x = 0$、$x = -2$、$x = 1$。",
            "其中滿足 $x \\ge 0$ 的非負實根為 $x = 0$ 與 $x = 1$。"
          ],
          "ans": "(a) $a = 2,\\ b = -4,\\ c = 0$；(b) $x = 0$ 與 $x = 1$",
          "quickTip": "解完 (a) 後把 $x = 1$、$x = -1$ 代回 $2x(x+2)(x-1)$ 驗算：$f(1)=0$、$f(-1)=2(-1)(1)(-2)=4$，萬無一失！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 正弦定理多解討論與面積計算",
        "score": "8分",
        "q": "三角形滿足 $A = 60^\\circ$，$a = \\sqrt{3}$，$b = 1$。<br>(a) 求 $B$ 及 $C$，須處理正弦定理的角度可能性。(4分)<br>(b) 求 $c$ 及三角形面積。(4分)",
        "knowledge": {
          "formulas": [
            "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}",
            "S_{\\triangle ABC} = \\frac{1}{2}ab\\sin C"
          ],
          "points": [
            "<b>正弦定理必討論兩角</b>：已知 $\\sin B = \\frac{1}{2}$ 時，在 $(0^\\circ, 180^\\circ)$ 內有 $30^\\circ$ 與 $150^\\circ$ 兩個候選值，必須寫出「因 $A + 150^\\circ = 210^\\circ > 180^\\circ$（或因 $b < a \\implies B < A$）故捨去 $150^\\circ$」才能拿滿步驟分！",
            "<b>發現直角三角形</b>：算出 $C = 90^\\circ$ 後，斜邊 $c$ 與面積直接用勾股定理及 $\\frac{1}{2}ab$ 秒殺！"
          ],
          "pitfall": "題目明文規定「須處理正弦定理的角度可能性」，若直接從 $\\sin B = \\frac{1}{2}$ 跳到 $B = 30^\\circ$ 而不說明為何排除 $150^\\circ$，會被扣步驟分！"
        },
        "solution": {
          "thinking": "(a) 用正弦定理求 $\\sin B$，列出兩個候選角並以內角和排除鈍角，進而求 $C$；(b) 利用直角三角形性質求 $c$ 與面積。",
          "steps": [
            "(a) 由正弦定理 $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$，得：",
            "$$\\sin B = \\frac{b\\sin A}{a} = \\frac{1 \\cdot \\sin 60^\\circ}{\\sqrt{3}} = \\frac{\\frac{\\sqrt{3}}{2}}{\\sqrt{3}} = \\frac{1}{2}$$",
            "因為 $0^\\circ < B < 180^\\circ$，故候選角為 $B = 30^\\circ$ 或 $B = 150^\\circ$。",
            "若 $B = 150^\\circ$，則 $A + B = 60^\\circ + 150^\\circ = 210^\\circ > 180^\\circ$，不可能構成三角形，故排除 $150^\\circ$。",
            "因此 $B = 30^\\circ$，進而 $C = 180^\\circ - A - B = 180^\\circ - 60^\\circ - 30^\\circ = 90^\\circ$。",
            "(b) 因 $C = 90^\\circ$，為直角三角形，由勾股定理得 $c = \\sqrt{a^2 + b^2} = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$。",
            "三角形面積為 $S = \\frac{1}{2}ab\\sin C = \\frac{1}{2} \\times \\sqrt{3} \\times 1 \\times 1 = \\frac{\\sqrt{3}}{2}$。"
          ],
          "ans": "(a) $B = 30^\\circ,\\ C = 90^\\circ$；(b) $c = 2$，面積 $\\frac{\\sqrt{3}}{2}$",
          "quickTip": "經典 $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 特殊直角三角形（邊長比 $1 : \\sqrt{3} : 2$），心算即知結果，寫卷時務必補全排除 $150^\\circ$ 的理由！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 分式求和恆等式與上界證明",
        "score": "8分",
        "q": "設 $n$ 為正整數。<br>(a) 用數學歸納法證明 $\\sum_{k=1}^{n} \\frac{1}{k(k+2)} = \\frac{3}{4} - \\frac{2n+3}{2(n+1)(n+2)}$。(6分)<br>(b) 證明該和對任意正整數 $n$ 均小於 $\\frac{3}{4}$。(2分)",
        "knowledge": {
          "formulas": [
            "\\frac{1}{k(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)",
            "(2m+3)(m+3) - 2(m+2) = 2m^2 + 7m + 5 = (m+1)(2m+5)"
          ],
          "points": [
            "<b>歸納遞推的通分與約分</b>：將 $-\\frac{2m+3}{2(m+1)(m+2)} + \\frac{1}{(m+1)(m+3)}$ 通分為公分母 $2(m+1)(m+2)(m+3)$，分子展開後必可提出公因式 $(m+1)$ 約掉！",
            "<b>嚴格不等式一步到位</b>：由 (a) 的閉合公式，減去的分式分子與分母對所有正整數 $n$ 均嚴格為正，立刻得出和嚴格小於 $\\frac{3}{4}$！"
          ],
          "pitfall": "題目明確要求「用數學歸納法證明」，切勿改用裂項相消直接證完而不寫歸納三步驟（奠基、假設、遞推與總結句）！"
        },
        "solution": {
          "thinking": "(a) 按數學歸納法標準三步驟，在 $n = m + 1$ 處通分化簡並約去 $(m + 1)$；(b) 直接利用 (a) 的結果判斷剩餘項恆正。",
          "steps": [
            "(a) ① <b>奠基</b>：當 $n = 1$ 時，左式 $= \\frac{1}{1 \\times 3} = \\frac{1}{3}$；右式 $= \\frac{3}{4} - \\frac{2(1)+3}{2(2)(3)} = \\frac{3}{4} - \\frac{5}{12} = \\frac{4}{12} = \\frac{1}{3}$。左式 $=$ 右式，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m$ 為正整數）時命題成立，即",
            "$$\\sum_{k=1}^{m} \\frac{1}{k(k+2)} = \\frac{3}{4} - \\frac{2m+3}{2(m+1)(m+2)}$$",
            "③ <b>歸納遞推</b>：當 $n = m + 1$ 時，",
            "$$\\sum_{k=1}^{m+1} \\frac{1}{k(k+2)} = \\frac{3}{4} - \\frac{2m+3}{2(m+1)(m+2)} + \\frac{1}{(m+1)(m+3)}$$",
            "$$= \\frac{3}{4} - \\frac{(2m+3)(m+3) - 2(m+2)}{2(m+1)(m+2)(m+3)} = \\frac{3}{4} - \\frac{2m^2 + 7m + 5}{2(m+1)(m+2)(m+3)}$$",
            "$$= \\frac{3}{4} - \\frac{(m+1)(2m+5)}{2(m+1)(m+2)(m+3)} = \\frac{3}{4} - \\frac{2(m+1)+3}{2(m+2)(m+3)}$$",
            "故 $n = m + 1$ 時命題亦成立。由數學歸納法原理，等式對所有正整數 $n$ 均成立。",
            "(b) 對任意正整數 $n$，分子 $2n + 3 > 0$ 且分母 $2(n+1)(n+2) > 0$，故 $\\frac{2n+3}{2(n+1)(n+2)} > 0$。",
            "由 (a) 立得 $\\sum_{k=1}^{n} \\frac{1}{k(k+2)} = \\frac{3}{4} - \\frac{2n+3}{2(n+1)(n+2)} < \\frac{3}{4}$。"
          ],
          "ans": "(a)(b) 證畢",
          "quickTip": "通分化簡時，目標明確就是要在分子分母約掉 $(m+1)$！心算檢查 $m = -1$ 代入 $2m^2 + 7m + 5$ 得 $2 - 7 + 5 = 0$，確認分解 $(m+1)(2m+5)$ 無誤！"
        }
      },
      {
        "year": "Mock X",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓過定點弦的中點軌跡與完備性",
        "score": "8分",
        "q": "直線 $\\ell_k: y = kx + 1$ 與橢圓 $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ 交於 $A, B$，$M$ 為 $AB$ 中點，$k$ 遍歷所有實數。<br>(a) 證明每個實數 $k$ 均給出兩個不同交點。(4分)<br>(b) 求 $M$ 的軌跡方程及必須排除的點，並說明所得軌跡沒有其他遺漏。(4分)",
        "knowledge": {
          "formulas": [
            "x_M = \\frac{x_1 + x_2}{2} = \\frac{-16k}{9 + 16k^2}, \\quad y_M = kx_M + 1 = \\frac{9}{9 + 16k^2}",
            "9x_M^2 + 16\\left(y_M - \\frac{1}{2}\\right)^2 = 4 \\quad (y_M > 0)"
          ],
          "points": [
            "<b>代數判別式法</b>：聯立得 $(9 + 16k^2)x^2 + 32kx - 128 = 0$，二次項係數恆正且 $\\Delta = 4608 + 9216k^2 > 0$（幾何直覺：定點 $(0, 1)$ 嚴格在橢圓內部！）。",
            "<b>軌跡雙向完備性</b>：① 由有限實數 $k$ 得 $y_M = \\frac{9}{9+16k^2} > 0$，故必須排除原點 $(0, 0)$；② 反過來，對軌跡上任意 $y > 0$ 的點，取 $k = -\\frac{9x}{16y}$ 可精確還原 $(x_M, y_M) = (x, y)$，證明無其他遺漏！"
          ],
          "pitfall": "本題壓軸考點在「排除原點 $(0, 0)$」與「證明沒有其他遺漏（滿射性）」！僅用點差法消出方程而不反證 $y > 0$ 皆可達，會失去完備性分數。"
        },
        "solution": {
          "thinking": "(a) 聯立直線與橢圓方程，驗證二次項係數與判別式恆正；(b) 用韋達定理寫出中點參數式，消參得軌跡方程，再檢查範圍與反解 $k$ 說明完備性。",
          "steps": [
            "(a) 將 $y = kx + 1$ 代入 $9x^2 + 16y^2 = 144$，整理得：",
            "$$(9 + 16k^2)x^2 + 32kx - 128 = 0$$",
            "對任意實數 $k$，二次項係數 $9 + 16k^2 \\ge 9 > 0$，且判別式",
            "$$\\Delta = (32k)^2 - 4(9 + 16k^2)(-128) = 4608 + 9216k^2 > 0$$",
            "故方程恆有兩個相異實根，直線 $\\ell_k$ 與橢圓必有兩個不同交點。",
            "(b) 設 $A(x_1, y_1), B(x_2, y_2)$，由韋達定理得中點 $M(x_M, y_M)$ 坐標：",
            "$$x_M = \\frac{x_1 + x_2}{2} = \\frac{-16k}{9 + 16k^2}, \\quad y_M = kx_M + 1 = \\frac{9}{9 + 16k^2}$$",
            "消去參數 $k$：由 $9x_M^2 + 16y_M^2 = \\frac{9(256k^2) + 16(81)}{(9 + 16k^2)^2} = \\frac{144(9 + 16k^2)}{(9 + 16k^2)^2} = 16y_M$，配方得：",
            "$$9x_M^2 + 16\\left(y_M - \\frac{1}{2}\\right)^2 = 4$$",
            "排除點：對一切實數 $k$ 均有 $y_M = \\frac{9}{9 + 16k^2} > 0$，故軌跡上唯一 $y = 0$ 的點即原點 $(0, 0)$ 必須排除。",
            "無其他遺漏：對橢圓 $9x^2 + 16\\left(y - \\frac{1}{2}\\right)^2 = 4$ 上任意滿足 $y > 0$ 的點 $(x, y)$，令 $k = -\\frac{9x}{16y} \\in \\mathbb{R}$，代入得 $9 + 16k^2 = \\frac{9(16y^2 + 9x^2)}{16y^2} = \\frac{9(16y)}{16y^2} = \\frac{9}{y}$，從而 $y_M = y$ 且 $x_M = x$，故除 $(0, 0)$ 外無其他遺漏。"
          ],
          "ans": "(a) 證畢；(b) $9x^2 + 16\\left(y - \\frac{1}{2}\\right)^2 = 4$，須排除原點 $(0, 0)$（其餘點皆可達）",
          "quickTip": "點差法速記：過定點 $(x_0, y_0)$ 的橢圓弦中點滿足 $b^2 x(x - x_0) + a^2 y(y - y_0) = 0$，代入 $(0, 1)$ 瞬間寫出 $9x^2 + 16y(y - 1) = 0$，再用參數式驗完備性！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動斜率 $k$，觀察弦 $AB$ 中點 $M$ 掃出小橢圓（不含原點）
            </div>
            <div id="vis-mx-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $k$：</label>
              <input type="range" id="mxQ20Slider" min="-35" max="35" value="8" step="1">
              <span class="ival" id="mxQ20Val">k = 0.80</span>
            </div>
            <div class="step-txt" id="mxQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mx-q20');
          const slider = host.querySelector('#mxQ20Slider');
          const valLbl = host.querySelector('#mxQ20Val');
          const info = host.querySelector('#mxQ20Info');

          function update(v) {
            const k = v / 10;
            const A = 9 + 16 * k * k;
            const B = 32 * k;
            const disc = Math.sqrt(4608 + 9216 * k * k);
            const x1 = (-B - disc) / (2 * A);
            const x2 = (-B + disc) / (2 * A);
            const y1 = k * x1 + 1;
            const y2 = k * x2 + 1;
            const xm = -16 * k / A;
            const ym = 9 / A;

            const W = 340, H = 205, cx = 170, cy = 105, sc = 28;
            const sx = x => cx + x * sc;
            const sy = y => cy - y * sc;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="16" y1="${cy}" x2="${W-16}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${4*sc}" ry="${3*sc}" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="2"/>
                <ellipse cx="${sx(0)}" cy="${sy(0.5)}" rx="${(2/3*sc).toFixed(1)}" ry="${(0.5*sc).toFixed(1)}" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
                <line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="#e11d48" stroke-width="2"/>
                <circle cx="${sx(0)}" cy="${sy(1)}" r="3.8" fill="#1e293b"/>
                <text x="${sx(0)+6}" y="${sy(1)-5}" font-size="10" font-weight="700" fill="#1e293b">(0,1)</text>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="4" fill="#ffffff" stroke="#e11d48" stroke-width="2"/>
                <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="3.5" fill="#e11d48"/>
                <circle cx="${sx(x2).toFixed(1)}" cy="${sy(y2).toFixed(1)}" r="3.5" fill="#e11d48"/>
                <circle cx="${sx(xm).toFixed(1)}" cy="${sy(ym).toFixed(1)}" r="4.8" fill="#059669"/>
                <text x="${(sx(xm)+7).toFixed(1)}" y="${(sy(ym)-4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#059669">M</text>
              </svg>
            `;
            valLbl.textContent = `k = ${k.toFixed(1)}`;
            info.innerHTML = `中點 $M = (<b>${xm.toFixed(2)}</b>,\\ <b>${ym.toFixed(2)}</b>)$，恆有 $y_M > 0$（紅空心點 $(0,0)$ 不可達）`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(8);
        }
      }
    ]
  });
})();
