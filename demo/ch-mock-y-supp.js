/* 澳門四校聯考數學模擬卷 Mock Y · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock Y 附加卷",
    year: "Mock Y",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock Y 附加卷",
    color: "#d97706",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock Y",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間向量與立體幾何 · 垂足判定、四面體體積、二面角與點面距離",
        "score": "20分",
        "q": "四面體 $PABC$ 的底面為 $A(0,0,0)$、$B(6,0,0)$、$C(0,6,0)$，頂點 $P(2,2,3)$，$H$ 為 $P$ 在底面的垂足。<br>(a) 求 $H$，並證明 $H$ 在 $\\triangle ABC$ 內部。(6分)<br>(b) 求四面體體積。(6分)<br>(c) 求平面 $PBC$ 與底面的銳二面角之餘弦，以及 $H$ 到平面 $PBC$ 的距離。(8分)",
        "knowledge": {
          "formulas": [
            "V = \\frac{1}{3} S_{\\triangle ABC} \\cdot |PH|",
            "\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}, \\quad d(H, \\Pi) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}"
          ],
          "points": [
            "<b>底面三角形內部判定</b>：底面在 $xy$ 平面（$z = 0$）上，直角 $\\triangle ABC$ 的內部由三條嚴格不等式 $x > 0$、$y > 0$、$x + y < 6$ 刻畫。",
            "<b>平面方程一舉兩得</b>：先由 $B, C, P$ 求得平面 $PBC$ 方程 $3x + 3y + 2z - 18 = 0$，法向量 $(3, 3, 2)$ 立刻同時解決銳二面角與點面距離！"
          ],
          "pitfall": "計算點到平面距離時，務必把常數項移到同側寫成 $3x + 3y + 2z - 18 = 0$ 再代入 $H(2, 2, 0)$，切勿忘記減去 $18$！"
        },
        "solution": {
          "thinking": "(a) 底面為 $z=0$ 平面，直接將 $P$ 的 $z$ 坐標歸零得 $H$，再檢驗三條邊界不等式；(b) 底面積乘高除以 $3$；(c) 用外積求平面 $PBC$ 法向量與方程，代入公式。",
          "steps": [
            "(a) 因底面 $ABC$ 位於 $xy$ 平面（$z = 0$）內，故 $P(2, 2, 3)$ 在底面的正射影（垂足）為 $H(2, 2, 0)$。",
            "在 $xy$ 平面內，$\\triangle ABC$ 由 $x = 0$、$y = 0$ 與直線 $BC$（$x + y = 6$）圍成，其內部區域為 $x > 0$、$y > 0$ 且 $x + y < 6$。",
            "代入 $H(2, 2, 0)$：$2 > 0$、$2 > 0$ 且 $2 + 2 = 4 < 6$，三個嚴格不等式全數成立，故 $H$ 在 $\\triangle ABC$ 內部。",
            "(b) 底面直角 $\\triangle ABC$ 的面積為 $S_{\\triangle ABC} = \\frac{1}{2} \\times 6 \\times 6 = 18$，四面體的高為 $|PH| = 3$。",
            "故四面體體積為 $V_{PABC} = \\frac{1}{3} \\times 18 \\times 3 = 18$。",
            "(c) 向量 $\\overrightarrow{BC} = (-6, 6, 0)$，$\\overrightarrow{BP} = (-4, 2, 3)$，計算外積：$$\\overrightarrow{BC} \\times \\overrightarrow{BP} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ -6 & 6 & 0 \\\\ -4 & 2 & 3 \\end{vmatrix} = (18, 18, 12) = 6(3, 3, 2)$$",
            "取平面 $PBC$ 法向量 $\\vec{n}_1 = (3, 3, 2)$，過點 $B(6, 0, 0)$ 得平面方程 $3(x - 6) + 3y + 2z = 0$，即 $3x + 3y + 2z - 18 = 0$。",
            "底面法向量為 $\\vec{n}_2 = (0, 0, 1)$，銳二面角 $\\theta$ 之餘弦為：$$\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{2}{\\sqrt{3^2 + 3^2 + 2^2}} = \\frac{2}{\\sqrt{22}} = \\frac{\\sqrt{22}}{11}$$",
            "點 $H(2, 2, 0)$ 到平面 $PBC$ 的距離為：$$d = \\frac{|3(2) + 3(2) + 2(0) - 18|}{\\sqrt{22}} = \\frac{6}{\\sqrt{22}} = \\frac{3\\sqrt{22}}{11}$$"
          ],
          "ans": "(a) $H(2, 2, 0)$，證畢；(b) $18$；(c) $\\cos\\theta = \\frac{2}{\\sqrt{22}}$（即 $\\frac{\\sqrt{22}}{11}$），距離 $\\frac{6}{\\sqrt{22}}$（即 $\\frac{3\\sqrt{22}}{11}$）",
          "quickTip": "幾何法秒驗 (c)：$H(2,2,0)$ 到直線 $BC$（$x+y=6$）的距離為 $r = \\frac{|2+2-6|}{\\sqrt{2}} = \\sqrt{2}$，配合高 $PH = 3$ 構成直角三角形，斜邊 $\\sqrt{3^2 + (\\sqrt{2})^2} = \\sqrt{11}$，故 $\\cos\\theta = \\frac{\\sqrt{2}}{\\sqrt{11}} = \\frac{2}{\\sqrt{22}}$，斜邊高 $d = \\frac{3\\sqrt{2}}{\\sqrt{11}} = \\frac{6}{\\sqrt{22}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：四面體 $PABC$、垂足 $H(2,2,0)$ 與側面 $PBC$
            </div>
            <svg viewBox="0 0 340 215" width="100%" height="200" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <polygon points="150,122 296,178 44,166" fill="rgba(148,163,184,0.14)" stroke="#475569" stroke-width="1.6"/>
              <polygon points="164,28 296,178 44,166" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.8"/>
              <line x1="164" y1="28" x2="150" y2="122" stroke="#334155" stroke-width="1.6"/>
              <line x1="164" y1="28" x2="164" y2="152" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
              <polyline points="164,142 174,143 174,153" fill="none" stroke="#e11d48" stroke-width="1.4"/>
              <circle cx="164" cy="28" r="4" fill="#1e293b"/>
              <text x="172" y="30" font-size="11.5" font-weight="800" fill="#1e293b">P(2,2,3)</text>
              <circle cx="150" cy="122" r="3.8" fill="#475569"/>
              <text x="106" y="126" font-size="11" font-weight="800" fill="#475569">A(0,0,0)</text>
              <circle cx="296" cy="178" r="3.8" fill="#1e293b"/>
              <text x="258" y="196" font-size="11" font-weight="800" fill="#1e293b">B(6,0,0)</text>
              <circle cx="44" cy="166" r="3.8" fill="#1e293b"/>
              <text x="16" y="185" font-size="11" font-weight="800" fill="#1e293b">C(0,6,0)</text>
              <circle cx="164" cy="152" r="4.5" fill="#e11d48"/>
              <text x="174" y="158" font-size="11.5" font-weight="800" fill="#e11d48">H(2,2,0)</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              $PH = 3 \\perp$ 底面 $ABC$，橘色平面 $PBC: 3x + 3y + 2z = 18$
            </div>
          `;
        }
      },
      {
        "year": "Mock Y",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分綜合 · 三次函數極值、實根個數與定積分面積",
        "score": "20分",
        "q": "設 $f(x) = \\frac{x^3}{3} - x^2$。<br>(a) 求局部極值。(6分)<br>(b) 求實數 $t$ 使方程 $f(x) = t$ 恰有三個不同實根。(6分)<br>(c) 求曲線與 $x$ 軸所圍有限區域面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = x^2 - 2x = x(x - 2)",
            "S = \\int_0^3 |f(x)|\\,dx = \\int_0^3 \\left(x^2 - \\frac{x^3}{3}\\right)dx"
          ],
          "points": [
            "<b>三次函數三實根條件</b>：若局部極大值為 $M$、局部極小值為 $m$，則水平線 $y = t$ 與曲線恰有三交點 $\\iff m < t < M$（嚴格不等式，端點僅有二不同實根）。",
            "<b>面積必非負</b>：在區間 $(0, 3)$ 上 $f(x) < 0$（曲線在 $x$ 軸下方），求面積時必須取 $-f(x)$ 積分或對積分結果取絕對值！"
          ],
          "pitfall": "在 (b) 中若寫成 $-\\frac{4}{3} \\le t \\le 0$ 會扣分，因端點處出現重根，只有 $2$ 個不同實根；在 (c) 中直接算 $\\int_0^3 f(x)\\,dx = -\\frac{9}{4}$ 記得取正值 $\\frac{9}{4}$！"
        },
        "solution": {
          "thinking": "(a) 求導定駐點與單調區間；(b) 由單調區間與極值定出 $t$ 的嚴格範圍；(c) 求零點並在曲線下方取負號積分。",
          "steps": [
            "(a) 求導得 $f'(x) = x^2 - 2x = x(x - 2)$，令 $f'(x) = 0$ 得駐點 $x = 0$ 與 $x = 2$。",
            "當 $x < 0$ 時 $f'(x) > 0$（遞增）；當 $0 < x < 2$ 時 $f'(x) < 0$（遞減）；當 $x > 2$ 時 $f'(x) > 0$（遞增）。",
            "故 $x = 0$ 為局部極大值點，局部極大值 $f(0) = 0$；$x = 2$ 為局部極小值點，局部極小值 $f(2) = \\frac{8}{3} - 4 = -\\frac{4}{3}$。",
            "(b) 函數在 $(-\\infty, 0]$、$[0, 2]$、$[2, +\\infty)$ 上分別嚴格單調，且 $\\lim_{x \\to -\\infty} f(x) = -\\infty$，$\\lim_{x \\to +\\infty} f(x) = +\\infty$。",
            "水平線 $y = t$ 與曲線 $y = f(x)$ 恰有三個不同交點，當且僅當 $t$ 嚴格介於兩局部極值之間，即 $-\\frac{4}{3} < t < 0$（端點 $t = 0$ 或 $t = -\\frac{4}{3}$ 恰有 $2$ 個不同實根，須排除）。",
            "(c) 令 $f(x) = x^2\\left(\\frac{x}{3} - 1\\right) = 0$，得曲線與 $x$ 軸交點為 $x = 0$ 及 $x = 3$。",
            "在 $(0, 3)$ 上 $f(x) < 0$，故所圍有限區域面積為：",
            "$$S = \\int_0^3 \\left(x^2 - \\frac{x^3}{3}\\right)dx = \\left[\\frac{x^3}{3} - \\frac{x^4}{12}\\right]_0^3 = 9 - \\frac{81}{12} = 9 - \\frac{27}{4} = \\frac{9}{4}$$"
          ],
          "ans": "(a) 局部極大值 $f(0) = 0$，局部極小值 $f(2) = -\\frac{4}{3}$；(b) $-\\frac{4}{3} < t < 0$；(c) $\\frac{9}{4}$",
          "quickTip": "三次函數相切面積秒算公式：$S = \\frac{|a|}{12}(\\beta - \\alpha)^4 = \\frac{1/3}{12}(3 - 0)^4 = \\frac{81}{36} = \\frac{9}{4}$，一秒驗證積分無誤！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：拖動水平線 $y = t$，觀察 $f(x) = \\frac{x^3}{3} - x^2$ 的實根個數與封閉面積
            </div>
            <div id="vis-my-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>參數 $t$：</label>
              <input type="range" id="mySup2Slider" min="-200" max="100" value="-65" step="5">
              <span class="ival" id="mySup2Val">t = -0.65</span>
            </div>
            <div class="step-txt" id="mySup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-my-sup2');
          const slider = host.querySelector('#mySup2Slider');
          const valLbl = host.querySelector('#mySup2Val');
          const info = host.querySelector('#mySup2Info');

          function update(v) {
            const t = v / 100;
            const W = 340, H = 205, ox = 95, oy = 82, scx = 58, scy = 52;
            const sx = x => ox + x * scx;
            const sy = y => oy - y * scy;
            const f = x => (x * x * x) / 3 - x * x;

            let curve = '';
            for (let x = -1.25; x <= 3.45; x += 0.05) {
              curve += (curve === '' ? 'M' : 'L') + `${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`;
            }
            let area = `M${sx(0).toFixed(1)},${sy(0).toFixed(1)}`;
            for (let x = 0; x <= 3.001; x += 0.05) {
              area += ` L${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`;
            }
            area += ` L${sx(3).toFixed(1)},${sy(0).toFixed(1)} Z`;

            const roots = (t > -4 / 3 + 0.02 && t < -0.02) ? 3 : (Math.abs(t) <= 0.02 || Math.abs(t + 4 / 3) <= 0.02) ? 2 : 1;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <path d="${area}" fill="rgba(217,119,6,0.18)" stroke="none"/>
                <line x1="15" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <line x1="15" y1="${sy(t).toFixed(1)}" x2="${W-15}" y2="${sy(t).toFixed(1)}" stroke="${roots === 3 ? '#059669' : '#e11d48'}" stroke-width="2" stroke-dasharray="6,3"/>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="4" fill="#d97706"/>
                <circle cx="${sx(2)}" cy="${sy(-4/3).toFixed(1)}" r="4" fill="#d97706"/>
                <text x="${sx(2)+6}" y="${(sy(-4/3)+14).toFixed(1)}" font-size="10" font-weight="800" fill="#d97706">(2, -4/3)</text>
                <text x="${sx(3)+4}" y="${oy+14}" font-size="10" font-weight="700" fill="#475569">3</text>
              </svg>
            `;
            valLbl.textContent = `t = ${t.toFixed(2)}`;
            info.innerHTML = roots === 3
              ? '<span style="color:#059669; font-weight:800;">★ 嚴格介於 $(-\\frac{4}{3}, 0)$ 之間：恰有 3 個不同實根！</span>'
              : roots === 2
                ? '<span style="color:#d97706; font-weight:800;">位於極值端點：恰有 2 個不同實根（含重根）</span>'
                : '超出極值區間：僅有 <b>1</b> 個實根';
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(-65);
        }
      },
      {
        "year": "Mock Y",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 拋物線焦點弦、阿基米德三角形與準線垂直性質",
        "score": "20分",
        "q": "直線 $y = m(x - 1)$（$m \\ne 0$）與拋物線 $y^2 = 4x$ 交於 $A, B$。<br>(a) 求兩交點縱坐標之和與積，並證明兩交點不同。(6分)<br>(b) 求 $A, B$ 處切線交點 $T$，並證明兩切線互相垂直。(6分)<br>(c) 若 $|AB| = 8$，求全部 $m$ 及對應 $T$。(8分)",
        "knowledge": {
          "formulas": [
            "y^2 = 2px \\text{ 過焦點弦：} y_A y_B = -p^2 = -4",
            "\\text{拋物線切線：} y_0 y = 2(x + x_0)",
            "|AB| = \\sqrt{1 + \\frac{1}{m^2}}\\,|y_A - y_B| = 4\\left(1 + \\frac{1}{m^2}\\right)"
          ],
          "points": [
            "<b>消 $x$ 留 $y$ 最簡潔</b>：過焦點 $(1, 0)$ 的直線寫成 $x = 1 + \\frac{y}{m}$ 代入 $y^2 = 4x$，一步得二次方程 $y^2 - \\frac{4}{m}y - 4 = 0$！",
            "<b>拋物線光學/準線經典定理</b>：過焦點弦兩端點作切線，交點 $T$ 必落在準線 $x = -1$ 上，且兩切線恆互相垂直！"
          ],
          "pitfall": "在 (c) 中題目要求「求全部 $m$ 及對應 $T$」，$m = 1$ 對應 $T(-1, 2)$、$m = -1$ 對應 $T(-1, -2)$，務必一一正確配對！"
        },
        "solution": {
          "thinking": "(a) 消去 $x$ 用韋達定理與判別式；(b) 寫出兩切線方程聯立求 $T$，再算兩切線斜率之積為 $-1$；(c) 用弦長公式解出 $m$ 並代入 $T$。",
          "steps": [
            "(a) 由 $y = m(x - 1)$（$m \\ne 0$）得 $x = 1 + \\frac{y}{m}$，代入 $y^2 = 4x$ 整理得：$$y^2 - \\frac{4}{m}y - 4 = 0$$",
            "由韋達定理，$y_A + y_B = \\frac{4}{m}$，$y_A y_B = -4$。",
            "判別式 $\\Delta = \\left(-\\frac{4}{m}\\right)^2 - 4(1)(-4) = \\frac{16}{m^2} + 16 > 0$，故方程有兩相異實根，兩交點 $A, B$ 不同。",
            "(b) 對 $y^2 = 4x$ 兩邊求導得 $2yy' = 4 \\implies y' = \\frac{2}{y}$，故過點 $A(x_A, y_A)$ 的切線為 $y_A y = 2(x + x_A)$，過點 $B(x_B, y_B)$ 的切線為 $y_B y = 2(x + x_B)$。",
            "兩切線相減得 $(y_A - y_B)y = 2(x_A - x_B)$。因 $x_A - x_B = \\frac{y_A - y_B}{m}$ 且 $y_A \\ne y_B$，約去得 $y_T = \\frac{2}{m}$。",
            "將 $y_T = \\frac{2}{m} = \\frac{y_A + y_B}{2}$ 代入 $y_A y_T = 2(x_T + x_A)$，結合 $x_A = \\frac{y_A^2}{4}$ 得：$$2x_T = \\frac{y_A^2 + y_A y_B}{2} - \\frac{y_A^2}{2} = \\frac{y_A y_B}{2} = -2 \\implies x_T = -1$$",
            "故切線交點為 $T\\left(-1, \\frac{2}{m}\\right)$。兩切線斜率之積為 $k_A k_B = \\frac{2}{y_A} \\cdot \\frac{2}{y_B} = \\frac{4}{y_A y_B} = \\frac{4}{-4} = -1$，故兩切線互相垂直。",
            "(c) 計算 $(y_A - y_B)^2 = (y_A + y_B)^2 - 4y_A y_B = \\frac{16}{m^2} + 16 = 16\\left(1 + \\frac{1}{m^2}\\right)$。",
            "由弦長公式：$$|AB| = \\sqrt{1 + \\frac{1}{m^2}}\\,|y_A - y_B| = 4\\left(1 + \\frac{1}{m^2}\\right)$$",
            "令 $4\\left(1 + \\frac{1}{m^2}\\right) = 8 \\implies 1 + \\frac{1}{m^2} = 2 \\implies m^2 = 1$，解得 $m = 1$ 或 $m = -1$。",
            "對應交點為：當 $m = 1$ 時 $T(-1, 2)$；當 $m = -1$ 時 $T(-1, -2)$。"
          ],
          "ans": "(a) $y_A + y_B = \\frac{4}{m}$，$y_A y_B = -4$，證畢；(b) $T\\left(-1, \\frac{2}{m}\\right)$，證畢；(c) $m = 1$ 對應 $T(-1, 2)$，$m = -1$ 對應 $T(-1, -2)$",
          "quickTip": "焦點弦長秒驗：$|AB| = x_A + x_B + 2 = \\left(1 + \\frac{y_A}{m}\\right) + \\left(1 + \\frac{y_B}{m}\\right) + 2 = 4 + \\frac{y_A + y_B}{m} = 4 + \\frac{4}{m^2}$，超簡潔！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🔄 動態探究：改變斜率 $m$，觀察切線交點 $T$ 恆在準線 $x=-1$ 上且 $TA \\perp TB$
            </div>
            <div id="vis-my-sup3" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $m$：</label>
              <input type="range" id="mySup3Slider" min="-25" max="25" value="10" step="1">
              <span class="ival" id="mySup3Val">m = 1.0</span>
            </div>
            <div class="step-txt" id="mySup3Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-my-sup3');
          const slider = host.querySelector('#mySup3Slider');
          const valLbl = host.querySelector('#mySup3Val');
          const info = host.querySelector('#mySup3Info');

          function update(v) {
            let m = v / 10;
            if (Math.abs(m) < 0.4) m = m < 0 ? -0.4 : 0.4;
            const disc = Math.sqrt(16 / (m * m) + 16);
            const yA = (4 / m + disc) / 2;
            const yB = (4 / m - disc) / 2;
            const xA = (yA * yA) / 4;
            const xB = (yB * yB) / 4;
            const xT = -1, yT = 2 / m;
            const chord = 4 * (1 + 1 / (m * m));

            const W = 340, H = 205, ox = 85, oy = 102, sc = 24;
            const sx = x => ox + x * sc;
            const sy = y => oy - y * sc;

            let para = '';
            for (let y = -4.2; y <= 4.21; y += 0.15) {
              para += (para === '' ? 'M' : 'L') + `${sx(y * y / 4).toFixed(1)},${sy(y).toFixed(1)}`;
            }

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${ox}" y1="8" x2="${ox}" y2="${H-8}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${sx(-1)}" y1="8" x2="${sx(-1)}" y2="${H-8}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
                <path d="${para}" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="${sx(xA).toFixed(1)}" y1="${sy(yA).toFixed(1)}" x2="${sx(xB).toFixed(1)}" y2="${sy(yB).toFixed(1)}" stroke="#e11d48" stroke-width="2.2"/>
                <line x1="${sx(xT).toFixed(1)}" y1="${sy(yT).toFixed(1)}" x2="${sx(xA).toFixed(1)}" y2="${sy(yA).toFixed(1)}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5,3"/>
                <line x1="${sx(xT).toFixed(1)}" y1="${sy(yT).toFixed(1)}" x2="${sx(xB).toFixed(1)}" y2="${sy(yB).toFixed(1)}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5,3"/>
                <circle cx="${sx(1)}" cy="${sy(0)}" r="3.5" fill="#059669"/>
                <text x="${sx(1)+4}" y="${sy(0)+13}" font-size="9.5" font-weight="700" fill="#059669">F(1,0)</text>
                <circle cx="${sx(xT).toFixed(1)}" cy="${sy(yT).toFixed(1)}" r="4.5" fill="#d97706"/>
                <text x="${(sx(xT)-44).toFixed(1)}" y="${(sy(yT)+4).toFixed(1)}" font-size="9.5" font-weight="800" fill="#d97706">T(-1,${yT.toFixed(1)})</text>
                <circle cx="${sx(xA).toFixed(1)}" cy="${sy(yA).toFixed(1)}" r="3.8" fill="#e11d48"/>
                <circle cx="${sx(xB).toFixed(1)}" cy="${sy(yB).toFixed(1)}" r="3.8" fill="#e11d48"/>
              </svg>
            `;
            const isTarget = Math.abs(Math.abs(m) - 1) < 0.05;
            valLbl.textContent = `m = ${m.toFixed(1)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `弦長 $|AB| = <b>${chord.toFixed(2)}</b>$，$T = (-1, ${yT.toFixed(2)})$` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 命中 $|AB| = 8$（$m = \\pm 1$，$T = (-1, \\pm 2)$）！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(10);
        }
      },
      {
        "year": "Mock Y",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數與三角 · 共軛複數方程、棣莫弗公式與倍角方程",
        "score": "20分",
        "q": "複數 $z$ 滿足 $z + 2\\overline{z} = 3 - 2i$。<br>(a) 求 $z$ 及 $|z|$。(6分)<br>(b) 求 $z^2$ 及 $z$ 的倒數。(6分)<br>(c) 用棣莫弗公式導出 $\\cos 4\\theta = 8\\cos^4\\theta - 8\\cos^2\\theta + 1$，再解 $\\cos 4\\theta = -1$（$0 \\le \\theta < 2\\pi$）。(8分)",
        "knowledge": {
          "formulas": [
            "z = u + vi \\implies z + 2\\overline{z} = 3u - vi",
            "\\frac{1}{z} = \\frac{\\overline{z}}{|z|^2}",
            "(\\cos\\theta + i\\sin\\theta)^4 = \\cos 4\\theta + i\\sin 4\\theta"
          ],
          "points": [
            "<b>設代數形式比較實虛部</b>：遇到含 $z$ 與 $\\overline{z}$ 的線性方程，設 $z = u + vi$ 比較實部與虛部即可瞬間解出。",
            "<b>倒數分母實數化</b>：利用 $\\frac{1}{z} = \\frac{\\overline{z}}{|z|^2}$ 直接套用 (a) 的 $|z|^2 = 5$，最省時！",
            "<b>棣莫弗取實部</b>：展開 $(\\cos\\theta + i\\sin\\theta)^4$ 只取偶次 $i$ 項，再用 $\\sin^2\\theta = 1 - \\cos^2\\theta$ 全部化為 $\\cos\\theta$。"
          ],
          "pitfall": "在 (a) 中 $z + 2\\overline{z} = 3u - vi$ 的虛部是 $-v$ 而非 $+v$，對應 $-v = -2 \\implies v = 2$；在 (c) 中解方程切勿遺漏第二、三、四象限的解！"
        },
        "solution": {
          "thinking": "(a) 設 $z = u + vi$ 比較實虛部求 $z$ 與 $|z|$；(b) 展開 $z^2$ 並用 $\\frac{\\overline{z}}{|z|^2}$ 求倒數；(c) 二項式展開四次冪取實部，化為完全平方方程求解。",
          "steps": [
            "(a) 設 $z = u + vi$（$u, v \\in \\mathbb{R}$），則 $\\overline{z} = u - vi$。",
            "代入方程得 $(u + vi) + 2(u - vi) = 3u - vi = 3 - 2i$。",
            "比較實部與虛部得 $3u = 3 \\implies u = 1$，$-v = -2 \\implies v = 2$，故 $z = 1 + 2i$。",
            "模長為 $|z| = \\sqrt{1^2 + 2^2} = \\sqrt{5}$。",
            "(b) 平方得 $z^2 = (1 + 2i)^2 = 1 + 4i + 4i^2 = -3 + 4i$。",
            "倒數為 $\\frac{1}{z} = \\frac{\\overline{z}}{|z|^2} = \\frac{1 - 2i}{5} = \\frac{1}{5} - \\frac{2}{5}i$。",
            "(c) 由棣莫弗公式，$\\cos 4\\theta + i\\sin 4\\theta = (\\cos\\theta + i\\sin\\theta)^4$，取實部得：",
            "$$\\cos 4\\theta = \\cos^4\\theta - 6\\cos^2\\theta\\sin^2\\theta + \\sin^4\\theta$$",
            "代入 $\\sin^2\\theta = 1 - \\cos^2\\theta$ 化簡：",
            "$$\\cos 4\\theta = \\cos^4\\theta - 6\\cos^2\\theta(1 - \\cos^2\\theta) + (1 - \\cos^2\\theta)^2 = 8\\cos^4\\theta - 8\\cos^2\\theta + 1$$",
            "解 $\\cos 4\\theta = -1$：代入得 $8\\cos^4\\theta - 8\\cos^2\\theta + 2 = 0 \\implies 2(2\\cos^2\\theta - 1)^2 = 0 \\implies \\cos^2\\theta = \\frac{1}{2}$。",
            "即 $\\cos\\theta = \\pm\\frac{\\sqrt{2}}{2}$，在 $0 \\le \\theta < 2\\pi$ 內的全部四解為 $\\theta = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$。"
          ],
          "ans": "(a) $z = 1 + 2i$，$|z| = \\sqrt{5}$；(b) $z^2 = -3 + 4i$，$\\frac{1}{z} = \\frac{1 - 2i}{5}$；(c) 證畢，四解為 $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$",
          "quickTip": "快速驗算 (c)：$\\cos 4\\theta = -1 \\iff 4\\theta = \\pi + 2k\\pi \\iff \\theta = \\frac{\\pi}{4} + \\frac{k\\pi}{2}$，取 $k = 0, 1, 2, 3$ 立刻核對四解完全正確！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 複平面幾何：$z = 1+2i$、$z^2 = -3+4i$ 與單位圓上 $\\cos 4\\theta = -1$ 的四解
            </div>
            <svg viewBox="0 0 340 205" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="15" y1="125" x2="180" y2="125" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="115" y1="15" x2="115" y2="190" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="115" y1="125" x2="139" y2="77" stroke="#059669" stroke-width="2"/>
              <circle cx="139" cy="77" r="4.5" fill="#059669"/>
              <text x="145" y="77" font-size="10.5" font-weight="800" fill="#059669">z = 1+2i</text>
              <line x1="115" y1="125" x2="43" y2="29" stroke="#d97706" stroke-width="2"/>
              <circle cx="43" cy="29" r="4.5" fill="#d97706"/>
              <text x="49" y="29" font-size="10.5" font-weight="800" fill="#d97706">z² = -3+4i</text>
              <line x1="195" y1="105" x2="328" y2="105" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="262" y1="35" x2="262" y2="175" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="262" cy="105" r="52" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="298.8" cy="68.2" r="4.5" fill="#e11d48"/>
              <text x="304" y="65" font-size="10" font-weight="800" fill="#e11d48">π/4</text>
              <circle cx="225.2" cy="68.2" r="4.5" fill="#e11d48"/>
              <text x="200" y="65" font-size="10" font-weight="800" fill="#e11d48">3π/4</text>
              <circle cx="225.2" cy="141.8" r="4.5" fill="#e11d48"/>
              <text x="200" y="152" font-size="10" font-weight="800" fill="#e11d48">5π/4</text>
              <circle cx="298.8" cy="141.8" r="4.5" fill="#e11d48"/>
              <text x="304" y="152" font-size="10" font-weight="800" fill="#e11d48">7π/4</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              左圖：$|z| = \\sqrt{5}$、$|z^2| = 5$；右圖：$\\cos 4\\theta = -1$ 的 $4$ 個解均勻分布於單位圓
            </div>
          `;
        }
      },
      {
        "year": "Mock Y",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 三階行列式、含參方程組奇異討論與正分量條件",
        "score": "20分",
        "q": "考慮線性方程組：$$\\begin{cases} kx + y = 1 \\\\ x + ky = p \\\\ x + y + (k + 1)z = q \\end{cases}$$<br>(a) 求係數行列式。(6分)<br>(b) 對兩個奇異參數，求有解充要條件及全部解。(8分)<br>(c) 當 $p = q = 1$ 時，求使唯一解三個分量皆為正的全部 $k$。(6分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} k & 1 & 0 \\\\ 1 & k & 0 \\\\ 1 & 1 & k + 1 \\end{vmatrix} = (k + 1)(k^2 - 1) = (k - 1)(k + 1)^2"
          ],
          "points": [
            "<b>沿零元最多的列展開</b>：第三列只有 $(3, 3)$ 位置非零（為 $k + 1$），沿第三列展開直接化成二階行列式！",
            "<b>奇異參數分開討論</b>：$k = 1$ 時 $z$ 由第三式唯一決定，自由變數在 $(x, y)$；而 $k = -1$ 時 $z$ 的係數為 $0$，$(x, y)$ 反而唯一決定，$z$ 成為自由變數！"
          ],
          "pitfall": "在 (b) 中 $k = -1$ 時，切勿忘記 $z$ 雖然在方程組中消失，它仍是未知數且可取任意實數 $t$！在 (c) 中別忘了還要確認 $D \\ne 0$（即 $k \\ne \\pm 1$）以保證解的唯一性。"
        },
        "solution": {
          "thinking": "(a) 沿第三列展開係數行列式並因式分解；(b) 分別代入 $k = 1$ 與 $k = -1$ 檢驗相容性並寫出通解；(c) 在 $k \\ne \\pm 1$ 下解出唯一解再列正數不等式。",
          "steps": [
            "(a) 沿係數行列式第三列展開：$$D = \\begin{vmatrix} k & 1 & 0 \\\\ 1 & k & 0 \\\\ 1 & 1 & k + 1 \\end{vmatrix} = (k + 1)\\begin{vmatrix} k & 1 \\\\ 1 & k \\end{vmatrix} = (k + 1)(k^2 - 1) = (k - 1)(k + 1)^2$$",
            "令 $D = 0$，得全部奇異參數為 $k = 1$ 與 $k = -1$。",
            "(b) ① 當 $k = 1$ 時，方程組化為 $x + y = 1$，$x + y = p$，$x + y + 2z = q$。",
            "前兩式相容的充要條件為 $p = 1$（若 $p \\ne 1$ 則無解）；此時由第三式得 $1 + 2z = q \\implies z = \\frac{q - 1}{2}$，全部解為 $(x, y, z) = \\left(t,\\ 1 - t,\\ \\frac{q - 1}{2}\\right)$（$t \\in \\mathbb{R}$）。",
            "② 當 $k = -1$ 時，方程組化為 $-x + y = 1$，$x - y = p$，$x + y = q$（$z$ 係數為 $0$）。",
            "前兩式相加得 $0 = 1 + p$，故有解充要條件為 $p = -1$（若 $p \\ne -1$ 則無解）；此時聯立 $-x + y = 1$ 與 $x + y = q$ 得 $x = \\frac{q - 1}{2},\\ y = \\frac{q + 1}{2}$，$z$ 為任意實數，全部解為 $(x, y, z) = \\left(\\frac{q - 1}{2},\\ \\frac{q + 1}{2},\\ t\\right)$（$t \\in \\mathbb{R}$）。",
            "(c) 當 $p = q = 1$ 且 $k \\ne \\pm 1$（保證唯一解）時，前兩式為 $kx + y = 1$ 與 $x + ky = 1$。",
            "兩式相減得 $(k - 1)(x - y) = 0$，因 $k \\ne 1$ 得 $x = y$；代回得 $(k + 1)x = 1 \\implies x = y = \\frac{1}{k + 1}$。",
            "代入第三式得 $\\frac{2}{k + 1} + (k + 1)z = 1 \\implies (k + 1)z = \\frac{k - 1}{k + 1} \\implies z = \\frac{k - 1}{(k + 1)^2}$。",
            "要求三個分量皆為正：$x = y = \\frac{1}{k + 1} > 0 \\iff k > -1$，且 $z = \\frac{k - 1}{(k + 1)^2} > 0 \\iff k > 1$。",
            "綜合得 $k > 1$（此時 $D \\ne 0$ 滿足唯一解條件），故全部 $k$ 的範圍為 $(1, +\\infty)$。"
          ],
          "ans": "(a) $D = (k - 1)(k + 1)^2$；(b) $k=1$ 須 $p=1$，解 $\\left(t, 1-t, \\frac{q-1}{2}\\right)$；$k=-1$ 須 $p=-1$，解 $\\left(\\frac{q-1}{2}, \\frac{q+1}{2}, t\\right)$；(c) $k \\in (1, +\\infty)$",
          "quickTip": "分塊結構秒懂：前兩式完全不含 $z$，先把 $(x, y)$ 當成獨立二元方程組解完，再代入第三式求 $z$，清爽又不容易算錯！"
        }
      }
    ]
  });
})();
