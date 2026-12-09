/* 澳門四校聯考數學模擬卷 Mock X · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock X 附加卷",
    year: "Mock X",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock X 附加卷",
    color: "#e11d48",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock X",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間向量與立體幾何 · 正方體截面矩形與切塊體積",
        "score": "20分",
        "q": "正方體棱長為 $2$，底面頂點 $A(0,0,0)$、$B(2,0,0)$、$C(2,2,0)$、$D(0,2,0)$，上底對應點 $A_1, B_1, C_1, D_1$ 的 $z$ 坐標均為 $2$。$E, F$ 分別為 $BB_1, CC_1$ 中點。<br>(a) 求平面 $A_1EF$ 的方程，並寫出它與正方體的截面頂點。(6分)<br>(b) 證明截面為矩形，並求面積。(6分)<br>(c) 求平面以上部分（即 $x + 2z \\ge 4$）的體積。(8分)",
        "knowledge": {
          "formulas": [
            "\\vec{n} = \\overrightarrow{A_1E} \\times \\overrightarrow{EF}, \\quad \\vec{n} \\cdot (\\vec{r} - \\vec{r}_0) = 0",
            "\\overrightarrow{A_1D_1} \\cdot \\overrightarrow{A_1E} = 0 \\implies A_1D_1 \\perp A_1E",
            "V_{\\text{直三棱柱}} = S_{\\text{底面直角三角形}} \\times h"
          ],
          "points": [
            "<b>平行於 $y$ 軸的平面</b>：因 $EF$ 沿 $y$ 方向，平面方程必不含 $y$ 項（$x + 2z = 4$），故 $A_1(0,0,2)$ 與 $D_1(0,2,2)$ 自動同在平面上！",
            "<b>降維看體積</b>：截面方程與 $y$ 無關，平面以上部分是一個沿 $y$ 軸延伸長度為 $2$ 的直三棱柱，只需算 $xz$ 平面上的直角三角形剖面面積再乘 $2$！"
          ],
          "pitfall": "在 (a) 中寫截面頂點須按「順時針或逆時針依序」寫出 $A_1, D_1, F, E$（不可亂跳寫成 $A_1, F, D_1, E$）；在 (b) 中證矩形須同時證「平行四邊形」與「一鄰角為直角」！"
        },
        "solution": {
          "thinking": "(a) 先寫出 $A_1, E, F$ 坐標，用向量外積求法向量定平面方程，再找出所有落在平面上的正方體邊交點；(b) 用向量相等與點積為零證矩形並算面積；(c) 識別出該切塊為直三棱柱速算體積。",
          "steps": [
            "(a) 由題設，$A_1(0,0,2)$，$B_1(2,0,2)$，$C_1(2,2,2)$，$D_1(0,2,2)$；中點 $E(2,0,1)$，$F(2,2,1)$。",
            "取平面內兩向量 $\\overrightarrow{A_1E} = (2, 0, -1)$，$\\overrightarrow{EF} = (0, 2, 0)$。",
            "法向量為 $\\overrightarrow{A_1E} \\times \\overrightarrow{EF} = (2, 0, 4) = 2(1, 0, 2)$，取簡化法向量 $\\vec{n} = (1, 0, 2)$。",
            "平面 $A_1EF$ 方程為 $1(x - 0) + 0(y - 0) + 2(z - 2) = 0$，即 $x + 2z = 4$。",
            "檢驗 $D_1(0,2,2)$ 滿足 $0 + 2(2) = 4$，故平面與正方體的截面頂點依序為 $A_1(0,0,2)$、$D_1(0,2,2)$、$F(2,2,1)$、$E(2,0,1)$。",
            "(b) 計算邊向量：$\\overrightarrow{A_1D_1} = (0, 2, 0)$，$\\overrightarrow{EF} = (0, 2, 0)$，兩向量相等，故 $A_1D_1 \\parallel EF$ 且 $|A_1D_1| = |EF| = 2$，截面 $A_1D_1FE$ 為平行四邊形。",
            "又 $\\overrightarrow{A_1D_1} \\cdot \\overrightarrow{A_1E} = (0,2,0) \\cdot (2,0,-1) = 0$，故 $A_1D_1 \\perp A_1E$，因此截面為矩形。",
            "鄰邊長 $|A_1E| = \\sqrt{2^2 + 0^2 + (-1)^2} = \\sqrt{5}$，故矩形面積為 $S = 2 \\times \\sqrt{5} = 2\\sqrt{5}$。",
            "(c) 在 $xz$ 平面上，正方體投影為 $[0,2] \\times [0,2]$，區域 $x + 2z \\ge 4$ 為頂點 $(0,2)$、$(2,1)$、$(2,2)$ 的直角三角形，兩直角邊長分別為 $2$ 與 $1$，面積為 $\\frac{1}{2} \\times 2 \\times 1 = 1$。",
            "因方程與 $y$ 無關，沿 $y \\in [0, 2]$ 延伸長度 $2$ 構成直三棱柱 $A_1B_1E\\text{-}D_1C_1F$，故體積為 $V = 1 \\times 2 = 2$。"
          ],
          "ans": "(a) $x + 2z = 4$，截面頂點依序為 $A_1, D_1, F, E$；(b) 證畢，面積 $2\\sqrt{5}$；(c) 體積 $2$",
          "quickTip": "體積速驗：正方體總體積為 $2^3 = 8$，上半層（$1 \\le z \\le 2$）體積為 $4$，平面 $A_1EF$ 恰好把這半層長方體沿對角面平分為兩半，故體積精確等於 $4 \\div 2 = 2$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：正方體截面矩形 $A_1D_1FE$ 與上方三棱柱
            </div>
            <svg viewBox="0 0 340 225" width="100%" height="212" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <!-- Cube back/hidden edges -->
              <line x1="126" y1="142" x2="234" y2="174" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="126" y1="142" x2="54" y2="166" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <line x1="126" y1="142" x2="126" y2="34" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <!-- Shaded cross-section A1(126,34) D1(54,58) F(162,144) E(234,120) -->
              <polygon points="126,34 54,58 162,144 234,120" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2.2"/>
              <!-- Shaded upper prism top/side hint -->
              <polygon points="126,34 234,66 234,120" fill="rgba(37,99,235,0.08)" stroke="none"/>
              <!-- Visible cube edges -->
              <polygon points="126,34 234,66 162,90 54,58" fill="none" stroke="#334155" stroke-width="1.7"/>
              <line x1="54" y1="58" x2="54" y2="166" stroke="#334155" stroke-width="1.7"/>
              <line x1="162" y1="90" x2="162" y2="198" stroke="#334155" stroke-width="1.7"/>
              <line x1="234" y1="66" x2="234" y2="174" stroke="#334155" stroke-width="1.7"/>
              <line x1="54" y1="166" x2="162" y2="198" stroke="#334155" stroke-width="1.7"/>
              <line x1="162" y1="198" x2="234" y2="174" stroke="#334155" stroke-width="1.7"/>
              <!-- Vertices -->
              <circle cx="126" cy="34" r="4.2" fill="#e11d48"/>
              <text x="122" y="24" font-size="11.5" font-weight="800" fill="#e11d48">A1(0,0,2)</text>
              <circle cx="54" cy="58" r="4.2" fill="#e11d48"/>
              <text x="10" y="54" font-size="11.5" font-weight="800" fill="#e11d48">D1(0,2,2)</text>
              <circle cx="234" cy="66" r="3.5" fill="#1e293b"/>
              <text x="242" y="68" font-size="11" font-weight="700" fill="#1e293b">B1</text>
              <circle cx="162" cy="90" r="3.5" fill="#1e293b"/>
              <text x="168" y="88" font-size="11" font-weight="700" fill="#1e293b">C1</text>
              <circle cx="234" cy="120" r="4.5" fill="#e11d48"/>
              <text x="242" y="124" font-size="11.5" font-weight="800" fill="#e11d48">E(2,0,1)</text>
              <circle cx="162" cy="144" r="4.5" fill="#e11d48"/>
              <text x="169" y="152" font-size="11.5" font-weight="800" fill="#e11d48">F(2,2,1)</text>
              <circle cx="126" cy="142" r="3.2" fill="#64748b"/>
              <text x="111" y="153" font-size="10.5" font-weight="700" fill="#64748b">A</text>
              <circle cx="54" cy="166" r="3.2" fill="#334155"/>
              <text x="38" y="172" font-size="10.5" font-weight="700" fill="#334155">D</text>
              <circle cx="162" cy="198" r="3.2" fill="#334155"/>
              <text x="168" y="206" font-size="10.5" font-weight="700" fill="#334155">C</text>
              <circle cx="234" cy="174" r="3.2" fill="#334155"/>
              <text x="242" y="178" font-size="10.5" font-weight="700" fill="#334155">B</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              截面 $A_1D_1FE$ 為 $2 \\times \\sqrt{5}$ 矩形；上方直三棱柱 $A_1B_1E\\text{-}D_1C_1F$ 體積 $V = 2$
            </div>
          `;
        }
      },
      {
        "year": "Mock X",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分綜合 · 三次函數極值、拐點切線與定積分面積",
        "score": "20分",
        "q": "設 $f(x) = x^3 - 6x^2 + 9x$。<br>(a) 求駐點並分類。(6分)<br>(b) 求拐點及拐點處切線。(6分)<br>(c) 求曲線、$x$ 軸及直線 $x = 0$、$x = 3$ 所圍面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)",
            "f''(x) = 6x - 12, \\quad y - f(x_0) = f'(x_0)(x - x_0)",
            "S = \\int_0^3 f(x)\\,dx = \\left[\\frac{x^4}{4} - 2x^3 + \\frac{9x^2}{2}\\right]_0^3"
          ],
          "points": [
            "<b>拐點必須驗證二階導數變號</b>：求出 $f''(x) = 0 \\implies x = 2$ 後，必須寫明「$x < 2$ 時 $f''(x) < 0$，$x > 2$ 時 $f''(x) > 0$」，方能斷定 $(2, 2)$ 為拐點！",
            "<b>定積分求面積先判正負</b>：寫出 $f(x) = x(x - 3)^2$，確認在 $[0, 3]$ 上恆非負，故面積直接等於定積分 $\\int_0^3 f(x)\\,dx$（無需分段加絕對值）。"
          ],
          "pitfall": "在 (a) 中除了求出駐點橫坐標 $x = 1, 3$，務必寫出完整坐標 $(1, 4)$、$(3, 0)$ 並利用導數變號（或二階導數符號）明確分類極大/極小！"
        },
        "solution": {
          "thinking": "(a) 求一階導數零點並以導數符號表分類極值；(b) 求二階導數變號點得拐點，再以點斜式寫切線；(c) 確認區間非負後用牛頓-萊布尼茨公式求定積分。",
          "steps": [
            "(a) 求導得 $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$，令 $f'(x) = 0$ 得駐點 $x = 1$ 與 $x = 3$。",
            "判斷導數符號：當 $x < 1$ 時 $f'(x) > 0$；當 $1 < x < 3$ 時 $f'(x) < 0$；當 $x > 3$ 時 $f'(x) > 0$。",
            "計算函數值：$f(1) = 1 - 6 + 9 = 4$，$f(3) = 27 - 54 + 27 = 0$。",
            "故 $(1, 4)$ 為局部極大點，$(3, 0)$ 為局部極小點。",
            "(b) 求二階導數：$f''(x) = 6x - 12 = 6(x - 2)$，令 $f''(x) = 0$ 得 $x = 2$。",
            "當 $x < 2$ 時 $f''(x) < 0$，當 $x > 2$ 時 $f''(x) > 0$，二階導數變號，故拐點為 $(2, f(2)) = (2, 2)$。",
            "拐點處切線斜率為 $f'(2) = 3(2 - 1)(2 - 3) = -3$，切線方程為 $y - 2 = -3(x - 2)$，即 $y = -3x + 8$。",
            "(c) 因 $f(x) = x(x^2 - 6x + 9) = x(x - 3)^2$，故對所有 $x \\in [0, 3]$ 均有 $f(x) \\ge 0$。",
            "所圍面積為：$$S = \\int_0^3 (x^3 - 6x^2 + 9x)\\,dx = \\left[\\frac{x^4}{4} - 2x^3 + \\frac{9x^2}{2}\\right]_0^3$$",
            "$$= \\frac{81}{4} - 54 + \\frac{81}{2} = \\frac{81 - 216 + 162}{4} = \\frac{27}{4}$$"
          ],
          "ans": "(a) 局部極大點 $(1, 4)$、局部極小點 $(3, 0)$；(b) 拐點 $(2, 2)$，切線 $y = -3x + 8$；(c) 面積 $\\frac{27}{4}$",
          "quickTip": "三次函數必以拐點為中心對稱：兩極值點 $(1,4)$ 與 $(3,0)$ 的中點正是 $\\left(\\frac{1+3}{2}, \\frac{4+0}{2}\\right) = (2, 2)$，一秒驗算拐點無誤！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：拖動切點 $x_0$，觀察切線斜率極值（拐點）與曲邊面積 $\\frac{27}{4}$
            </div>
            <div id="vis-mx-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>切點 $x_0$：</label>
              <input type="range" id="mxSup2Slider" min="0" max="340" value="200" step="5">
              <span class="ival" id="mxSup2Val">x = 2.00</span>
            </div>
            <div class="step-txt" id="mxSup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mx-sup2');
          const slider = host.querySelector('#mxSup2Slider');
          const valLbl = host.querySelector('#mxSup2Val');
          const info = host.querySelector('#mxSup2Info');

          function f(x) { return x * x * x - 6 * x * x + 9 * x; }
          function fp(x) { return 3 * x * x - 12 * x + 9; }

          function update(v) {
            const x0 = v / 100;
            const y0 = f(x0);
            const slope = fp(x0);

            const W = 340, H = 205, ox = 38, oy = 175, scx = 76, scy = 33;
            const sx = u => ox + u * scx;
            const sy = u => oy - u * scy;

            let curve = '', areaCurve = '';
            for (let t = 0; t <= 3.55; t += 0.05) {
              const pt = `${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`;
              curve += (curve === '' ? 'M' : 'L') + pt;
              if (t <= 3.01) areaCurve += (areaCurve === '' ? 'M' : 'L') + pt;
            }
            const areaPath = areaCurve + ` L${sx(3).toFixed(1)},${sy(0).toFixed(1)} L${sx(0).toFixed(1)},${sy(0).toFixed(1)} Z`;

            const tx1 = Math.max(-0.2, x0 - 0.85), tx2 = Math.min(3.7, x0 + 0.85);
            const ty1 = y0 + slope * (tx1 - x0), ty2 = y0 + slope * (tx2 - x0);

            const isInflect = Math.abs(x0 - 2) < 0.04;
            const isMax = Math.abs(x0 - 1) < 0.04;
            const isMin = Math.abs(x0 - 3) < 0.04;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <path d="${areaPath}" fill="rgba(37,99,235,0.14)" stroke="none"/>
                <line x1="16" y1="${oy}" x2="${W-12}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-8}" stroke="#94a3b8" stroke-width="1.3"/>
                <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <line x1="${sx(tx1).toFixed(1)}" y1="${sy(ty1).toFixed(1)}" x2="${sx(tx2).toFixed(1)}" y2="${sy(ty2).toFixed(1)}" stroke="${isInflect ? '#059669' : '#e11d48'}" stroke-width="2.2" stroke-dasharray="5,3"/>
                <circle cx="${sx(1)}" cy="${sy(4)}" r="3.5" fill="#475569"/>
                <text x="${sx(1)-14}" y="${sy(4)-8}" font-size="10" font-weight="700" fill="#475569">(1,4)</text>
                <circle cx="${sx(2)}" cy="${sy(2)}" r="3.5" fill="#059669"/>
                <text x="${sx(2)+7}" y="${sy(2)-4}" font-size="10" font-weight="700" fill="#059669">(2,2)</text>
                <circle cx="${sx(3)}" cy="${sy(0)}" r="3.5" fill="#475569"/>
                <text x="${sx(3)-10}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#475569">(3,0)</text>
                <circle cx="${sx(x0).toFixed(1)}" cy="${sy(y0).toFixed(1)}" r="4.8" fill="#e11d48"/>
              </svg>
            `;
            valLbl.textContent = `x = ${x0.toFixed(2)}` + (isInflect ? ' (拐點)' : isMax ? ' (極大)' : isMin ? ' (極小)' : '');
            info.innerHTML = `切點 $(${x0.toFixed(2)},\\ ${y0.toFixed(2)})$，切線斜率 $f'(x_0) = <b>${slope.toFixed(2)}</b>$` +
              (isInflect ? '<br><span style="color:#059669; font-weight:800;">★ 拐點 $(2,2)$ 處切線 $y = -3x + 8$ 穿過曲線！</span>' :
               isMax ? '<br><span style="color:#e11d48; font-weight:800;">★ 局部極大點 $(1,4)$，水平切線 $f\'(1) = 0$！</span>' :
               isMin ? '<br><span style="color:#e11d48; font-weight:800;">★ 局部極小點 $(3,0)$，水平切線 $f\'(3) = 0$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(200);
        }
      },
      {
        "year": "Mock X",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 橢圓切線、切點弦與蒙日圓直角性質",
        "score": "20分",
        "q": "從 $P(5, 0)$ 向橢圓 $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ 引兩條切線，切點為 $A, B$。<br>(a) 求切線及切點。(6分)<br>(b) 求 $AB$ 所在直線及弦長。(6分)<br>(c) 求以 $AB$ 為直徑的圓，並證明 $P$ 在此圓上。(8分)",
        "knowledge": {
          "formulas": [
            "y = k(x - 5) \\text{ 與 } \\frac{x^2}{16} + \\frac{y^2}{9} = 1 \\text{ 相切} \\iff \\Delta = 0 \\iff 25k^2 = 16k^2 + 9",
            "\\text{切點弦公式：}\\frac{x_0 x}{a^2} + \\frac{y_0 y}{b^2} = 1",
            "\\text{蒙日圓（準圓）：}x^2 + y^2 = a^2 + b^2 = 25"
          ],
          "points": [
            "<b>判別式法求切線</b>：設 $y = k(x - 5)$ 聯立橢圓，令 $\\Delta = 0$ 直接解出 $k = \\pm 1$，同時由重根公式 $x = -\\frac{B}{2A}$ 立刻得切點橫坐標 $\\frac{16}{5}$！",
            "<b>切點弦公式秒驗 (b)</b>：過外點 $(x_0, y_0) = (5, 0)$ 的切點弦方程為 $\\frac{5x}{16} + \\frac{0 \\cdot y}{9} = 1 \\implies x = \\frac{16}{5}$！",
            "<b>直徑所對圓周角為直角</b>：$P(5, 0)$ 恰落在蒙日圓 $x^2 + y^2 = 16 + 9 = 25$ 上，故兩切線互相垂直（$k_1 k_2 = -1$），$P$ 必然落在以 $AB$ 為直徑的圓上！"
          ],
          "pitfall": "在 (a) 中切點有對稱的兩個：$A\\left(\\frac{16}{5}, \\frac{9}{5}\\right)$ 與 $B\\left(\\frac{16}{5}, -\\frac{9}{5}\\right)$，注意 $k = 1$ 對應切線 $y = x - 5$，代入 $x = \\frac{16}{5}$ 得 $y = -\\frac{9}{5}$，切勿搞反正負號！"
        },
        "solution": {
          "thinking": "(a) 設過 $P(5,0)$ 的切線方程，聯立橢圓並令判別式為零求斜率與重根；(b) 由兩切點對稱性直接寫出直線 $AB$ 與弦長；(c) 寫出圓方程並代入 $P(5,0)$ 驗證。",
          "steps": [
            "(a) 顯然過 $P(5, 0)$ 的切線不豎直，設切線方程為 $y = k(x - 5)$。",
            "代入橢圓方程 $9x^2 + 16y^2 = 144$，整理得：",
            "$$(9 + 16k^2)x^2 - 160k^2 x + (400k^2 - 144) = 0$$",
            "相切條件為判別式 $\\Delta = 0$，即 $(160k^2)^2 - 4(9 + 16k^2)(400k^2 - 144) = 0$，化簡得 $25k^2 = 16k^2 + 9 \\implies 9k^2 = 9 \\implies k = \\pm 1$。",
            "故兩條切線為 $y = x - 5$ 與 $y = -(x - 5)$（即 $y = \\pm(x - 5)$）。",
            "此時重根橫坐標為 $x = \\frac{160k^2}{2(9 + 16k^2)} = \\frac{160}{50} = \\frac{16}{5}$，代回切線得 $y = \\mp\\frac{9}{5}$，故切點為 $A\\left(\\frac{16}{5}, \\frac{9}{5}\\right)$ 與 $B\\left(\\frac{16}{5}, -\\frac{9}{5}\\right)$。",
            "(b) 兩切點橫坐標相同，故 $AB$ 所在直線方程為 $x = \\frac{16}{5}$。",
            "弦長 $|AB| = \\frac{9}{5} - \\left(-\\frac{9}{5}\\right) = \\frac{18}{5}$。",
            "(c) $AB$ 中點即圓心為 $C\\left(\\frac{16}{5}, 0\\right)$，半徑 $r = \\frac{|AB|}{2} = \\frac{9}{5}$。",
            "所求圓方程為：$$\\left(x - \\frac{16}{5}\\right)^2 + y^2 = \\frac{81}{25}$$",
            "代入 $P(5, 0)$：左式 $= \\left(5 - \\frac{16}{5}\\right)^2 + 0^2 = \\left(\\frac{9}{5}\\right)^2 = \\frac{81}{25} =$ 右式，故 $P$ 在此圓上（亦與兩切線斜率積 $k_1 k_2 = -1$、$\\angle APB = 90^\\circ$ 一致）。"
          ],
          "ans": "(a) 切線 $y = \\pm(x - 5)$，切點 $\\left(\\frac{16}{5}, \\pm\\frac{9}{5}\\right)$；(b) $x = \\frac{16}{5}$，弦長 $\\frac{18}{5}$；(c) $\\left(x - \\frac{16}{5}\\right)^2 + y^2 = \\frac{81}{25}$，$P$ 在圓上證畢",
          "quickTip": "記住橢圓切線秒殺條件：$y = kx + m$ 與 $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ 相切 $\\iff m^2 = a^2 k^2 + b^2$！代入 $m = -5k$ 一步寫出 $25k^2 = 16k^2 + 9 \\implies k = \\pm 1$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              ⭕ 幾何圖解：橢圓互相垂直兩切線與以切點弦 $AB$ 為直徑的圓（過點 $P$）
            </div>
            <svg viewBox="0 0 340 210" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <!-- Axes: origin at (140, 105), scale = 28 -->
              <line x1="15" y1="105" x2="325" y2="105" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="140" y1="10" x2="140" y2="200" stroke="#94a3b8" stroke-width="1.2"/>
              <!-- Ellipse rx=4*28=112, ry=3*28=84 -->
              <ellipse cx="140" cy="105" rx="112" ry="84" fill="rgba(37,99,235,0.06)" stroke="#2563eb" stroke-width="2"/>
              <!-- Circle with diameter AB: center (140 + 3.2*28, 105) = (229.6, 105), r = 1.8*28 = 50.4 -->
              <circle cx="229.6" cy="105" r="50.4" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="2" stroke-dasharray="5,3"/>
              <!-- Chord AB: x = 229.6, y = 105 +- 50.4 -> 54.6 to 155.4 -->
              <line x1="229.6" y1="54.6" x2="229.6" y2="155.4" stroke="#059669" stroke-width="2.4"/>
              <!-- Tangent lines from P(5,0) -> (280, 105) through A(229.6, 54.6) and B(229.6, 155.4) -->
              <line x1="190" y1="15" x2="295" y2="120" stroke="#e11d48" stroke-width="2"/>
              <line x1="190" y1="195" x2="295" y2="90" stroke="#e11d48" stroke-width="2"/>
              <!-- Right angle symbol at P(280, 105) -->
              <path d="M271,96 L262,105 L271,114" fill="none" stroke="#e11d48" stroke-width="1.5"/>
              <!-- Points -->
              <circle cx="280" cy="105" r="4.5" fill="#e11d48"/>
              <text x="286" y="101" font-size="11" font-weight="800" fill="#e11d48">P(5,0)</text>
              <circle cx="229.6" cy="54.6" r="4.2" fill="#059669"/>
              <text x="236" y="50" font-size="10.5" font-weight="800" fill="#059669">A(16/5, 9/5)</text>
              <circle cx="229.6" cy="155.4" r="4.2" fill="#059669"/>
              <text x="236" y="168" font-size="10.5" font-weight="800" fill="#059669">B(16/5, -9/5)</text>
              <circle cx="229.6" cy="105" r="3" fill="#059669"/>
              <text x="145" y="118" font-size="10" font-weight="700" fill="#64748b">O</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              切線 $PA \\perp PB$（$\\angle APB = 90^\\circ$），故 $P(5,0)$ 恰在以直徑 $AB$ 所作之綠色圓上！
            </div>
          `;
        }
      },
      {
        "year": "Mock X",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數與三角 · 凱萊參數化單位圓、三次單位根與棣莫弗公式",
        "score": "20分",
        "q": "實數 $t$ 對應複數 $z = \\frac{t + i}{t - i}$。<br>(a) 求 $z$ 的實部、虛部並證明 $|z| = 1$。(6分)<br>(b) 求使 $z^3 = 1$ 的全部實數 $t$。(6分)<br>(c) 由棣莫弗公式導出 $\\cos 3\\theta$，並解 $\\cos 3\\theta = 0$（$0 \\le \\theta < \\pi$）。(8分)",
        "knowledge": {
          "formulas": [
            "z = \\frac{t + i}{t - i} = \\frac{t^2 - 1}{t^2 + 1} + \\frac{2t}{t^2 + 1}i",
            "z^3 = 1 \\iff z \\in \\left\\{1,\\ -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i\\right\\}",
            "\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta"
          ],
          "points": [
            "<b>單位圓有理參數化</b>：隨著實數 $t$ 遍歷 $(-\\infty, +\\infty)$，$z = \\frac{t+i}{t-i}$ 掃遍單位圓上除 $z = 1$ 以外的所有點！",
            "<b>不要遺漏檢查 $z = 1$</b>：在 (b) 中解 $z^3 = 1$ 時，必須明確說明「$z = 1$ 導致 $i = -i$ 無解」，再解 $\\operatorname{Re}(z) = -\\frac{1}{2}$ 得 $t = \\pm\\frac{\\sqrt{3}}{3}$！"
          ],
          "pitfall": "在 (c) 中範圍為 $0 \\le \\theta < \\pi$（半開區間），解 $c(4c^2 - 3) = 0$ 得 $\\cos\\theta = 0, \\pm\\frac{\\sqrt{3}}{2}$，共有三個解 $\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$，切勿漏掉鈍角 $\\frac{5\\pi}{6}$！"
        },
        "solution": {
          "thinking": "(a) 分子分母同乘共軛複數 $t + i$ 分離實虛部並驗證模平方為 $1$；(b) 排除 $z = 1$ 後由其餘兩三次單位根實部為 $-\\frac{1}{2}$ 求解；(c) 展開 $(\\cos\\theta + i\\sin\\theta)^3$ 取實部並因式分解解三角方程。",
          "steps": [
            "(a) 分子分母同乘分母共軛 $(t + i)$：",
            "$$z = \\frac{(t + i)^2}{(t - i)(t + i)} = \\frac{t^2 - 1 + 2ti}{t^2 + 1} = \\frac{t^2 - 1}{t^2 + 1} + \\frac{2t}{t^2 + 1}i$$",
            "故實部為 $\\frac{t^2 - 1}{t^2 + 1}$，虛部為 $\\frac{2t}{t^2 + 1}$。",
            "計算模長平方：$$|z|^2 = \\left(\\frac{t^2 - 1}{t^2 + 1}\\right)^2 + \\left(\\frac{2t}{t^2 + 1}\\right)^2 = \\frac{t^4 - 2t^2 + 1 + 4t^2}{(t^2 + 1)^2} = \\frac{(t^2 + 1)^2}{(t^2 + 1)^2} = 1$$",
            "因 $|z| \\ge 0$，故 $|z| = 1$。",
            "(b) 方程 $z^3 = 1$ 的三個複根為 $1$ 與 $-\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i$。",
            "若 $z = 1$，則 $\\frac{t+i}{t-i} = 1 \\implies t + i = t - i \\implies i = -i$，無解。",
            "其餘兩根的實部均為 $-\\frac{1}{2}$，令 $\\frac{t^2 - 1}{t^2 + 1} = -\\frac{1}{2}$，整理得 $2t^2 - 2 = -t^2 - 1 \\implies 3t^2 = 1 \\implies t = \\pm\\frac{1}{\\sqrt{3}} = \\pm\\frac{\\sqrt{3}}{3}$。",
            "檢驗虛部：當 $t = \\pm\\frac{\\sqrt{3}}{3}$ 時，虛部 $\\frac{2t}{t^2 + 1} = \\pm\\frac{\\sqrt{3}}{2}$，恰好對應兩個非實三次單位根，故全部解為 $t = \\pm\\frac{\\sqrt{3}}{3}$。",
            "(c) 由棣莫弗公式：$\\cos 3\\theta + i\\sin 3\\theta = (\\cos\\theta + i\\sin\\theta)^3 = (\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta) + i(3\\cos^2\\theta\\sin\\theta - \\sin^3\\theta)$。",
            "取實部並代入 $\\sin^2\\theta = 1 - \\cos^2\\theta$，得 $\\cos 3\\theta = \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = 4\\cos^3\\theta - 3\\cos\\theta$。",
            "令 $c = \\cos\\theta$，則 $\\cos 3\\theta = 0 \\iff c(4c^2 - 3) = 0 \\implies c = 0$ 或 $c = \\pm\\frac{\\sqrt{3}}{2}$。",
            "在 $0 \\le \\theta < \\pi$ 內，$c = 0 \\implies \\theta = \\frac{\\pi}{2}$；$c = \\frac{\\sqrt{3}}{2} \\implies \\theta = \\frac{\\pi}{6}$；$c = -\\frac{\\sqrt{3}}{2} \\implies \\theta = \\frac{5\\pi}{6}$。故全部解為 $\\theta = \\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$。"
          ],
          "ans": "(a) 實部 $\\frac{t^2-1}{t^2+1}$、虛部 $\\frac{2t}{t^2+1}$，$|z|=1$ 證畢；(b) $t = \\pm\\frac{\\sqrt{3}}{3}$；(c) $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$，$\\theta = \\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$",
          "quickTip": "解 $\\cos 3\\theta = 0$ 亦可直接用 $3\\theta = \\frac{\\pi}{2} + k\\pi \\implies \\theta = \\frac{\\pi}{6} + \\frac{k\\pi}{3}$（$k=0,1,2$）秒驗全部三解 $\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 動態探究：拖動實參數 $t$，觀察 $z(t) = \\frac{t+i}{t-i}$ 沿單位圓運動（$t = \\pm\\frac{\\sqrt{3}}{3}$ 命中 $z^3 = 1$）
            </div>
            <div id="vis-mx-sup4" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>實數 $t$：</label>
              <input type="range" id="mxSup4Slider" min="-300" max="300" value="58" step="2">
              <span class="ival" id="mxSup4Val">t = 0.58</span>
            </div>
            <div class="step-txt" id="mxSup4Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mx-sup4');
          const slider = host.querySelector('#mxSup4Slider');
          const valLbl = host.querySelector('#mxSup4Val');
          const info = host.querySelector('#mxSup4Info');

          function update(v) {
            const t = v / 100;
            const denom = t * t + 1;
            const re = (t * t - 1) / denom;
            const im = (2 * t) / denom;

            const W = 340, H = 205, cx = 170, cy = 102, R = 74;
            const px = cx + re * R;
            const py = cy - im * R;
            const r1x = cx - 0.5 * R, r1y = cy - (Math.sqrt(3) / 2) * R;
            const r2x = cx - 0.5 * R, r2y = cy + (Math.sqrt(3) / 2) * R;

            const isRoot = Math.abs(Math.abs(t) - 1 / Math.sqrt(3)) < 0.04;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="48" y1="${cy}" x2="292" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e11d48" stroke-width="2"/>
                <!-- Unreachable z = 1 -->
                <circle cx="${cx+R}" cy="${cy}" r="4.2" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
                <text x="${cx+R+7}" y="${cy-4}" font-size="10" font-weight="700" fill="#64748b">1 (不可達)</text>
                <!-- Cube roots of unity -->
                <circle cx="${r1x.toFixed(1)}" cy="${r1y.toFixed(1)}" r="4.2" fill="#059669"/>
                <text x="${(r1x-62).toFixed(1)}" y="${(r1y-4).toFixed(1)}" font-size="10" font-weight="700" fill="#059669">ω (t=1/√3)</text>
                <circle cx="${r2x.toFixed(1)}" cy="${r2y.toFixed(1)}" r="4.2" fill="#059669"/>
                <text x="${(r2x-68).toFixed(1)}" y="${(r2y+12).toFixed(1)}" font-size="10" font-weight="700" fill="#059669">ω² (t=-1/√3)</text>
                <!-- Current z(t) -->
                <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.2" fill="#e11d48"/>
              </svg>
            `;
            valLbl.textContent = `t = ${t.toFixed(2)}` + (isRoot ? ' ★' : '');
            info.innerHTML = `$z(t) = ${re.toFixed(2)} ${im >= 0 ? '+' : '-'} ${Math.abs(im).toFixed(2)}i$，模長 $|z| = 1$` +
              (isRoot ? '<br><span style="color:#059669; font-weight:800;">★ 命中三次單位根 $z^3 = 1$（$t = \\pm\\frac{\\sqrt{3}}{3} \\approx \\pm 0.58$）！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(58);
        }
      },
      {
        "year": "Mock X",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 含參線性方程組行列式、奇異討論與非負唯一解",
        "score": "20分",
        "q": "考慮線性方程組：$$\\begin{cases} x + y + z = 1 \\\\ x + ky + z = p \\\\ x + y + k^2 z = q \\end{cases}$$<br>(a) 求係數行列式。(4分)<br>(b) 完整討論奇異參數 $k = 1$ 及 $k = -1$ 時的相容條件與通解。(8分)<br>(c) 當 $p = 2$、$q = 3$ 時，求使方程組有唯一且分量皆非負解的全部 $k$。(8分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k^2 \\end{vmatrix} = (k - 1)(k^2 - 1) = (k - 1)^2(k + 1)",
            "y = \\frac{1}{k - 1}, \\quad z = \\frac{2}{k^2 - 1}, \\quad x = \\frac{k^2 - k - 4}{k^2 - 1}"
          ],
          "points": [
            "<b>消元即出上三角</b>：第 2、3 行分別減去第 1 行，係數矩陣直接變成上三角矩陣，對角線乘積即得行列式，且同步給出 $y$ 與 $z$ 的顯式解！",
            "<b>非負解不等式聯立</b>：由 $y = \\frac{1}{k-1} \\ge 0$ 先得 $k > 1$（自動保證 $D \\ne 0$ 與 $z > 0$），再解 $x \\ge 0 \\iff k^2 - k - 4 \\ge 0$ 即可收官！"
          ],
          "pitfall": "在 (b) 中務必寫明「相容條件不成立時無解」與「自由參數為任意實數」；在 (c) 中「分量皆非負」允許 $x = 0$，故邊界取等號：$k \\ge \\frac{1 + \\sqrt{17}}{2}$！"
        },
        "solution": {
          "thinking": "(a) 行變換化為上三角行列式因式分解；(b) 分別代入 $k = 1$ 與 $k = -1$ 化簡方程組求相容條件與參數通解；(c) 在 $k \\ne \\pm 1$ 下顯式解出 $(x, y, z)$，再聯立非負不等式求 $k$ 的範圍。",
          "steps": [
            "(a) 將係數行列式的第 2 行、第 3 行分別減去第 1 行：",
            "$$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k^2 \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & k - 1 & 0 \\\\ 0 & 0 & k^2 - 1 \\end{vmatrix} = (k - 1)(k^2 - 1) = (k - 1)^2(k + 1)$$",
            "(b) ① 當 $k = 1$ 時，方程組化為 $x + y + z = 1$，$x + y + z = p$，$x + y + z = q$。",
            "有解（相容）充要條件為 $p = q = 1$；此時設 $y = s, z = t$，通解為 $(x, y, z) = (1 - s - t,\\ s,\\ t)$（$s, t \\in \\mathbb{R}$）；否則無解。",
            "② 當 $k = -1$ 時，方程組化為 $x + y + z = 1$，$x - y + z = p$，$x + y + z = q$。",
            "由第 1、3 式得有解充要條件為 $q = 1$；前兩式相減得 $y = \\frac{1 - p}{2}$，相加得 $x + z = \\frac{1 + p}{2}$。",
            "設 $z = t$，通解為 $(x, y, z) = \\left(\\frac{1 + p}{2} - t,\\ \\frac{1 - p}{2},\\ t\\right)$（$t \\in \\mathbb{R}$）；若 $q \\ne 1$ 則無解。",
            "(c) 方程組有唯一解當且僅當 $D \\ne 0$，即 $k \\ne \\pm 1$。當 $p = 2, q = 3$ 時，由第 2、3 式分別減第 1 式得：",
            "$$(k - 1)y = 1 \\implies y = \\frac{1}{k - 1}, \\quad (k^2 - 1)z = 2 \\implies z = \\frac{2}{k^2 - 1}$$",
            "代入第 1 式得：$$x = 1 - \\frac{1}{k - 1} - \\frac{2}{k^2 - 1} = \\frac{(k^2 - 1) - (k + 1) - 2}{k^2 - 1} = \\frac{k^2 - k - 4}{k^2 - 1}$$",
            "要求 $x, y, z \\ge 0$：首先 $y = \\frac{1}{k - 1} \\ge 0 \\iff k > 1$；此時 $k^2 - 1 > 0$，自動滿足 $z > 0$ 與 $k \\ne \\pm 1$。",
            "再要求 $x \\ge 0 \\iff k^2 - k - 4 \\ge 0$。因方程 $k^2 - k - 4 = 0$ 的正根為 $k = \\frac{1 + \\sqrt{17}}{2} > 1$，故全部滿足條件的 $k$ 為 $k \\ge \\frac{1 + \\sqrt{17}}{2}$。"
          ],
          "ans": "(a) $D = (k - 1)^2(k + 1)$；(b) 見詳解；(c) $k \\ge \\frac{1 + \\sqrt{17}}{2}$",
          "quickTip": "驗算邊界 $k = \\frac{1 + \\sqrt{17}}{2} \\approx 2.56$：此時 $x = 0$、$y > 0$、$z > 0$ 且 $y + z = 1$；若取 $k = 3$，得 $y = \\frac{1}{2}, z = \\frac{1}{4}, x = \\frac{1}{4}$ 全為正，驗證無誤！"
        }
      }
    ]
  });
})();
