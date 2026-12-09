/* 澳門四校聯考數學模擬卷 Mock V · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock V 附加卷",
    year: "Mock V",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock V 附加卷",
    color: "#ea580c",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock V",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間向量與立體幾何 · 長方體對角線、線面角與點面距",
        "score": "20分",
        "q": "長方體的底面頂點為 $A(0,0,0)$、$B(4,0,0)$、$C(4,3,0)$、$D(0,3,0)$，上底面對應點為 $A_1, B_1, C_1, D_1$，高度為 $2$。<br>(a) 求空間對角線 $AC_1$ 的長。(5分)<br>(b) 求 $AC_1$ 與底面所成銳角的正弦。(7分)<br>(c) 求 $B$ 到平面 $ACD_1$ 的距離。(8分)",
        "knowledge": {
          "formulas": [
            "|AC_1| = \\sqrt{a^2 + b^2 + c^2}",
            "\\sin\\theta = \\frac{h}{|AC_1|}",
            "d(B, \\Pi) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}"
          ],
          "points": [
            "<b>線面角幾何意義</b>：上底面點 $C_1$ 在底面的垂直射影即為 $C$，故 $\\triangle ACC_1$ 為直角三角形，$\\angle C_1AC$ 就是所求線面角！",
            "<b>點到平面距離兩法互驗</b>：向量法求平面 $ACD_1$ 的法向量 $\\vec{n} = \\overrightarrow{AC} \\times \\overrightarrow{AD_1}$；亦可用「等體積法」$V_{B-ACD_1} = V_{D_1-ABC}$ 驗算！"
          ],
          "pitfall": "在 (b) 中題目問的是「正弦 $\\sin\\theta$」（對邊 $2$ 除以斜邊 $\\sqrt{29}$），切勿誤算成餘弦 $\\frac{5}{\\sqrt{29}}$！在 (c) 中外積計算注意 $y$ 分量要變號。"
        },
        "solution": {
          "thinking": "(a) 寫出 $C_1$ 坐標由空間距離公式求 $AC_1$；(b) 找 $AC_1$ 在底面的射影 $AC$，在直角 $\\triangle ACC_1$ 中求正弦；(c) 用向量外積定出平面 $ACD_1$ 方程，再代入點面距離公式。",
          "steps": [
            "(a) 上底面高為 $2$，故 $C_1(4, 3, 2)$、$D_1(0, 3, 2)$。",
            "空間對角線長為：$$|AC_1| = \\sqrt{(4-0)^2 + (3-0)^2 + (2-0)^2} = \\sqrt{16 + 9 + 4} = \\sqrt{29}$$",
            "(b) 因 $CC_1 \\perp$ 底面 $ABCD$，$AC_1$ 在底面的正射影為 $AC$（長 $\\sqrt{4^2+3^2} = 5$），故 $\\theta = \\angle C_1AC$ 即為 $AC_1$ 與底面所成的銳角。",
            "在直角 $\\triangle ACC_1$ 中，垂直分量 $|CC_1| = 2$，故：$$\\sin\\theta = \\frac{|CC_1|}{|AC_1|} = \\frac{2}{\\sqrt{29}} = \\frac{2\\sqrt{29}}{29}$$",
            "(c) 向量 $\\overrightarrow{AC} = (4, 3, 0)$，$\\overrightarrow{AD_1} = (0, 3, 2)$，計算外積求法向量：",
            "$$\\overrightarrow{AC} \\times \\overrightarrow{AD_1} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ 4 & 3 & 0 \\\\ 0 & 3 & 2 \\end{vmatrix} = (6, -8, 12)$$",
            "化簡取法向量 $\\vec{n} = (3, -4, 6)$。因平面 $ACD_1$ 過原點 $A(0,0,0)$，其方程為 $3x - 4y + 6z = 0$。",
            "將 $B(4, 0, 0)$ 代入點到平面距離公式：$$d = \\frac{|3(4) - 4(0) + 6(0)|}{\\sqrt{3^2 + (-4)^2 + 6^2}} = \\frac{12}{\\sqrt{9 + 16 + 36}} = \\frac{12}{\\sqrt{61}} = \\frac{12\\sqrt{61}}{61}$$"
          ],
          "ans": "(a) $\\sqrt{29}$；(b) $\\frac{2}{\\sqrt{29}}$（即 $\\frac{2\\sqrt{29}}{29}$）；(c) $\\frac{12}{\\sqrt{61}}$（即 $\\frac{12\\sqrt{61}}{61}$）",
          "quickTip": "等體積法秒驗 (c)：$V_{D_1-ABC} = \\frac{1}{3}\\left(\\frac{1}{2}\\cdot 4\\cdot 3\\right)\\cdot 2 = 4$，又 $S_{\\triangle ACD_1} = \\frac{1}{2}|(6,-8,12)| = \\sqrt{61}$，故 $d = \\frac{3V}{S} = \\frac{12}{\\sqrt{61}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：長方體對角線 $AC_1$ 與截面 $\\triangle ACD_1$
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <!-- Base ABCD -->
              <polygon points="88,164 232,164 282,124 138,124" fill="rgba(148,163,184,0.12)" stroke="#64748b" stroke-width="1.4"/>
              <!-- Section ACD1 -->
              <polygon points="88,164 282,124 138,54" fill="rgba(234,88,12,0.18)" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,3"/>
              <!-- Top A1B1C1D1 -->
              <polygon points="88,94 232,94 282,54 138,54" fill="none" stroke="#334155" stroke-width="1.6"/>
              <!-- Vertical edges -->
              <line x1="88" y1="164" x2="88" y2="94" stroke="#334155" stroke-width="1.6"/>
              <line x1="232" y1="164" x2="232" y2="94" stroke="#334155" stroke-width="1.6"/>
              <line x1="282" y1="124" x2="282" y2="54" stroke="#334155" stroke-width="1.6"/>
              <line x1="138" y1="124" x2="138" y2="54" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
              <!-- Projection AC and Space Diagonal AC1 -->
              <line x1="88" y1="164" x2="282" y2="124" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,3"/>
              <line x1="88" y1="164" x2="282" y2="54" stroke="#e11d48" stroke-width="2.4"/>
              <!-- Vertices -->
              <circle cx="88" cy="164" r="4" fill="#1e293b"/>
              <text x="50" y="176" font-size="11" font-weight="800" fill="#1e293b">A(0,0,0)</text>
              <circle cx="232" cy="164" r="4.5" fill="#059669"/>
              <text x="236" y="176" font-size="11" font-weight="800" fill="#059669">B(4,0,0)</text>
              <circle cx="282" cy="124" r="4" fill="#1e293b"/>
              <text x="287" y="128" font-size="11" font-weight="800" fill="#1e293b">C(4,3,0)</text>
              <circle cx="138" cy="124" r="3.5" fill="#64748b"/>
              <text x="142" y="121" font-size="10.5" font-weight="700" fill="#64748b">D</text>
              <circle cx="282" cy="54" r="4.5" fill="#e11d48"/>
              <text x="286" y="50" font-size="11" font-weight="800" fill="#e11d48">C1(4,3,2)</text>
              <circle cx="138" cy="54" r="4.5" fill="#ea580c"/>
              <text x="114" y="44" font-size="11" font-weight="800" fill="#ea580c">D1(0,3,2)</text>
              <text x="184" y="96" font-size="10.5" font-weight="800" fill="#e11d48">AC1 = √29</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              紅線為空間對角線 $AC_1$，藍虛線為底面投影 $AC$，橙面為截面 $\\triangle ACD_1$
            </div>
          `;
        }
      },
      {
        "year": "Mock V",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分應用 · 三次函數極值、割線方程與圍成面積",
        "score": "20分",
        "q": "設 $f(x) = 2x^3 - 6x^2 + 1$。<br>(a) 求局部極值。(6分)<br>(b) 設 $A$、$B$ 分別為 $x = 0$、$x = 2$ 處的曲線點，求直線 $AB$。(6分)<br>(c) 求曲線與線段 $AB$ 之間的總面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = 6x^2 - 12x = 6x(x - 2)",
            "S = \\int_0^2 |f(x) - (1 - 4x)|\\,dx"
          ],
          "points": [
            "<b>一階導數符號表判極值</b>：$f'(x) = 6x(x - 2)$ 在 $0$ 左正右負（局部極大），在 $2$ 左負右正（局部極小），務必寫出判別依據！",
            "<b>三次函數中心對稱性</b>：點 $(1, -3)$ 為 $f(x)$ 的反曲點，也是線段 $AB$ 的中點！因此曲線與線段 $AB$ 在 $[0, 1]$ 與 $[1, 2]$ 圍出的兩塊區域完全全等，面積只需算一塊乘以 $2$！"
          ],
          "pitfall": "在 (c) 中千萬不可直接算 $\\int_0^2 (f(x) - y_{AB})\\,dx$！因為兩塊區域一正一負剛好抵消為 $0$，必須拆成 $[0, 1]$ 與 $[1, 2]$ 分段取正面積！"
        },
        "solution": {
          "thinking": "(a) 求導定駐點並檢驗單調性求極值；(b) 代入端點求 $A, B$ 坐標寫直線方程；(c) 找曲線與直線全部交點，利用對稱性分段積分求總面積。",
          "steps": [
            "(a) 求導得 $f'(x) = 6x^2 - 12x = 6x(x - 2)$，令 $f'(x) = 0$ 得駐點 $x = 0$ 與 $x = 2$。",
            "當 $x < 0$ 時 $f'(x) > 0$；當 $0 < x < 2$ 時 $f'(x) < 0$；當 $x > 2$ 時 $f'(x) > 0$。",
            "故 $x = 0$ 處取得局部極大值 $f(0) = 1$；$x = 2$ 處取得局部極小值 $f(2) = 16 - 24 + 1 = -7$。",
            "(b) 曲線上的兩點為 $A(0, 1)$ 與 $B(2, -7)$，斜率為 $k = \\frac{-7 - 1}{2 - 0} = -4$。",
            "由斜截式得直線 $AB$ 的方程為：$y = 1 - 4x$（即 $4x + y - 1 = 0$）。",
            "(c) 設差函數 $g(x) = f(x) - (1 - 4x) = 2x^3 - 6x^2 + 4x = 2x(x - 1)(x - 2)$，可知曲線與線段 $AB$ 在 $(0, 2)$ 內另有交點 $x = 1$。",
            "當 $x \\in (0, 1)$ 時 $g(x) > 0$；當 $x \\in (1, 2)$ 時 $g(x) < 0$。由關於中點 $(1, -3)$ 的對稱性，兩塊面積相等：",
            "$$S = \\int_0^1 g(x)\\,dx + \\int_1^2 (-g(x))\\,dx = 2\\int_0^1 (2x^3 - 6x^2 + 4x)\\,dx$$",
            "$$= 2\\left[\\frac{1}{2}x^4 - 2x^3 + 2x^2\\right]_0^1 = 2\\left(\\frac{1}{2} - 2 + 2\\right) = 1$$"
          ],
          "ans": "(a) 局部極大值 $1$（$x=0$），局部極小值 $-7$（$x=2$）；(b) $y = 1 - 4x$；(c) 總面積 $1$",
          "quickTip": "三次曲線與過反曲點割線的面積公式：若交點為 $x_0 - h, x_0, x_0 + h$，每塊面積為 $\\frac{|a|}{4}h^4$，總面積為 $\\frac{|a|}{2}h^4 = \\frac{2}{2}\\cdot 1^4 = 1$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：拖動 $x \\in [0, 2]$ 觀察三次曲線與割線 $AB$ 的上下位置切換
            </div>
            <div id="vis-mv-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>橫坐標 $x$：</label>
              <input type="range" id="mvSup2Slider" min="0" max="200" value="50" step="2">
              <span class="ival" id="mvSup2Val">x = 0.50</span>
            </div>
            <div class="step-txt" id="mvSup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mv-sup2');
          const slider = host.querySelector('#mvSup2Slider');
          const valLbl = host.querySelector('#mvSup2Val');
          const info = host.querySelector('#mvSup2Info');

          function update(v) {
            const x = v / 100;
            const f = u => 2 * u * u * u - 6 * u * u + 1;
            const g = u => 1 - 4 * u;
            const W = 340, H = 205, ox = 56, oy = 48, scx = 112, scy = 18;
            const sx = u => ox + u * scx;
            const sy = u => oy - u * scy;

            let curve = '', lobe1 = '', lobe2 = '';
            for (let t = -0.25; t <= 2.251; t += 0.05) {
              curve += (curve === '' ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`;
            }
            for (let t = 0; t <= 1.001; t += 0.04) {
              lobe1 += (lobe1 === '' ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`;
            }
            lobe1 += ` L${sx(1).toFixed(1)},${sy(g(1)).toFixed(1)} L${sx(0).toFixed(1)},${sy(g(0)).toFixed(1)} Z`;

            for (let t = 1; t <= 2.001; t += 0.04) {
              lobe2 += (lobe2 === '' ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(f(t)).toFixed(1)}`;
            }
            lobe2 += ` L${sx(2).toFixed(1)},${sy(g(2)).toFixed(1)} L${sx(1).toFixed(1)},${sy(g(1)).toFixed(1)} Z`;

            const fx = f(x), gx = g(x);
            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="18" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <path d="${lobe1}" fill="rgba(5,150,105,0.22)" stroke="none"/>
                <path d="${lobe2}" fill="rgba(234,88,12,0.22)" stroke="none"/>
                <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
                <line x1="${sx(0)}" y1="${sy(1)}" x2="${sx(2)}" y2="${sy(-7)}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,3"/>
                <line x1="${sx(x).toFixed(1)}" y1="${sy(fx).toFixed(1)}" x2="${sx(x).toFixed(1)}" y2="${sy(gx).toFixed(1)}" stroke="#4f46e5" stroke-width="2.2"/>
                <circle cx="${sx(0)}" cy="${sy(1)}" r="3.8" fill="#1e293b"/>
                <text x="${sx(0)+6}" y="${sy(1)-4}" font-size="10" font-weight="700" fill="#1e293b">A(0,1)</text>
                <circle cx="${sx(1)}" cy="${sy(-3)}" r="4" fill="#ea580c"/>
                <text x="${sx(1)+6}" y="${sy(-3)-4}" font-size="10" font-weight="800" fill="#ea580c">(1,-3)</text>
                <circle cx="${sx(2)}" cy="${sy(-7)}" r="3.8" fill="#1e293b"/>
                <text x="${sx(2)+5}" y="${sy(-7)+4}" font-size="10" font-weight="700" fill="#1e293b">B(2,-7)</text>
                <circle cx="${sx(x).toFixed(1)}" cy="${sy(fx).toFixed(1)}" r="4.2" fill="#2563eb"/>
                <circle cx="${sx(x).toFixed(1)}" cy="${sy(gx).toFixed(1)}" r="4.2" fill="#e11d48"/>
              </svg>
            `;
            const diff = fx - gx;
            valLbl.textContent = `x = ${x.toFixed(2)}`;
            info.innerHTML = `$f(x) - y_{AB} = <b>${diff.toFixed(2)}</b>$（${diff > 0.01 ? '曲線在直線上方，面積 $\\frac{1}{2}$' : diff < -0.01 ? '曲線在直線下方，面積 $\\frac{1}{2}$' : '交點處差為 $0$'}；兩塊總面積 $= 1$）`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(50);
        }
      },
      {
        "year": "Mock V",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 橢圓焦半徑、切線方程與三角形面積",
        "score": "20分",
        "q": "橢圓 $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$ 的焦點為 $F_1(-4, 0)$、$F_2(4, 0)$。$P$ 在上半平面的橢圓上，且 $PF_1 : PF_2 = 3 : 2$。<br>(a) 求 $P$。(6分)<br>(b) 求橢圓在 $P$ 處切線及其兩軸截距。(6分)<br>(c) 求切線與兩坐標軸所圍三角形面積，以及 $\\triangle PF_1F_2$ 面積。(8分)",
        "knowledge": {
          "formulas": [
            "PF_1 + PF_2 = 2a = 10, \\quad PF_1^2 - PF_2^2 = 4c x_P = 16x_P",
            "\\text{切線方程：}\\frac{x_P x}{a^2} + \\frac{y_P y}{b^2} = 1",
            "S_{\\text{截距}} = \\frac{1}{2}|x_{\\text{截}} \\cdot y_{\\text{截}}|, \\quad S_{\\triangle PF_1F_2} = c \\cdot y_P"
          ],
          "points": [
            "<b>焦半徑公式秒求 $x_P$</b>：由 $PF_1 + PF_2 = 10$ 與 $3:2$ 得 $PF_1 = 6, PF_2 = 4$；用 $PF_1^2 - PF_2^2 = (x_P + 4)^2 - (x_P - 4)^2 = 16x_P$ 一秒解出 $x_P = \\frac{5}{4}$！",
            "<b>橢圓切線替換法則</b>：把方程中的 $x^2$ 換成 $x_P x$、$y^2$ 換成 $y_P y$，立即得切線方程，並可用隱函數求導 $\\frac{2x}{25} + \\frac{2y}{9}y' = 0$ 輕鬆證明！"
          ],
          "pitfall": "在 (a) 中注意「$P$ 在上半平面」故 $y_P > 0$（捨去負根）；在 (b) 中別忘了同時寫出 $x$ 截距與 $y$ 截距並有理化分母！"
        },
        "solution": {
          "thinking": "(a) 由橢圓定義與比例定出 $PF_1, PF_2$，再用平方差求 $x_P$ 並代入橢圓求 $y_P > 0$；(b) 套用切線公式並分別令 $y=0, x=0$ 求兩截距；(c) 分別計算兩三角形面積。",
          "steps": [
            "(a) 由橢圓方程知 $a = 5, b = 3, c = 4$，故 $PF_1 + PF_2 = 2a = 10$。",
            "結合 $PF_1 : PF_2 = 3 : 2$，解得 $PF_1 = 6$，$PF_2 = 4$。",
            "設 $P(x_P, y_P)$（$y_P > 0$），計算平方差：$$PF_1^2 - PF_2^2 = [(x_P + 4)^2 + y_P^2] - [(x_P - 4)^2 + y_P^2] = 16x_P$$",
            "故 $16x_P = 6^2 - 4^2 = 20 \\implies x_P = \\frac{5}{4}$。",
            "代入橢圓方程：$\\frac{y_P^2}{9} = 1 - \\frac{(5/4)^2}{25} = 1 - \\frac{1}{16} = \\frac{15}{16}$，因 $y_P > 0$，得 $y_P = \\frac{3\\sqrt{15}}{4}$，即 $P\\left(\\frac{5}{4}, \\frac{3\\sqrt{15}}{4}\\right)$。",
            "(b) 橢圓在點 $P$ 處的切線方程為 $\\frac{x_P x}{25} + \\frac{y_P y}{9} = 1$（由隱微分得斜率 $k = -\\frac{9x_P}{25y_P}$ 亦可驗證）：",
            "$$\\frac{\\frac{5}{4}x}{25} + \\frac{\\frac{3\\sqrt{15}}{4}y}{9} = 1 \\implies \\frac{x}{20} + \\frac{\\sqrt{15}y}{12} = 1 \\implies 3x + 5\\sqrt{15}y = 60$$",
            "令 $y = 0$ 得 $x$ 截距為 $20$；令 $x = 0$ 得 $y$ 截距為 $\\frac{12}{\\sqrt{15}} = \\frac{4\\sqrt{15}}{5}$。",
            "(c) 切線與兩坐標軸所圍三角形面積為：$$S_1 = \\frac{1}{2} \\times 20 \\times \\frac{4\\sqrt{15}}{5} = 8\\sqrt{15}$$",
            "$\\triangle PF_1F_2$ 以 $F_1F_2$ 為底（長 $2c = 8$）、以 $y_P$ 為高，面積為：$$S_2 = \\frac{1}{2} \\times 8 \\times \\frac{3\\sqrt{15}}{4} = 3\\sqrt{15}$$"
          ],
          "ans": "(a) $P\\left(\\frac{5}{4}, \\frac{3\\sqrt{15}}{4}\\right)$；(b) 切線 $3x + 5\\sqrt{15}y = 60$，$x$ 截距 $20$，$y$ 截距 $\\frac{4\\sqrt{15}}{5}$；(c) 切線三角形面積 $8\\sqrt{15}$，$S_{\\triangle PF_1F_2} = 3\\sqrt{15}$",
          "quickTip": "焦半徑公式直接驗算 (a)：$PF_1 = a + ex_P = 5 + \\frac{4}{5}\\cdot\\frac{5}{4} = 6$，$PF_2 = 5 - 1 = 4$，比值恰好 $3:2$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動上半橢圓點 $P$，尋找 $PF_1 : PF_2 = 3 : 2$ 的精準位置
            </div>
            <div id="vis-mv-sup3" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>點 $P$ 橫坐標 $x_P$：</label>
              <input type="range" id="mvSup3Slider" min="-450" max="450" value="125" step="5">
              <span class="ival" id="mvSup3Val">x = 1.25</span>
            </div>
            <div class="step-txt" id="mvSup3Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mv-sup3');
          const slider = host.querySelector('#mvSup3Slider');
          const valLbl = host.querySelector('#mvSup3Val');
          const info = host.querySelector('#mvSup3Info');

          function update(v) {
            const xp = v / 100;
            const yp = 3 * Math.sqrt(Math.max(0, 1 - (xp * xp) / 25));
            const pf1 = 5 + 0.8 * xp;
            const pf2 = 5 - 0.8 * xp;
            const ratio = pf1 / pf2;

            const W = 340, H = 200, cx = 170, cy = 115, sc = 26;
            const sx = x => cx + x * sc;
            const sy = y => cy - y * sc;

            // Tangent segment around P
            const dx = 1, dy = yp > 0.05 ? -(9 * xp) / (25 * yp) : 0;
            const norm = Math.hypot(dx, dy);
            const tx1 = xp - 2.6 * dx / norm, ty1 = yp - 2.6 * dy / norm;
            const tx2 = xp + 2.6 * dx / norm, ty2 = yp + 2.6 * dy / norm;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="190" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="12" y1="${cy}" x2="${W-12}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${5*sc}" ry="${3*sc}" fill="rgba(234,88,12,0.06)" stroke="#ea580c" stroke-width="2"/>
                <polygon points="${sx(-4)},${cy} ${sx(4)},${cy} ${sx(xp).toFixed(1)},${sy(yp).toFixed(1)}" fill="rgba(79,70,229,0.14)" stroke="#4f46e5" stroke-width="1.8"/>
                <line x1="${sx(tx1).toFixed(1)}" y1="${sy(ty1).toFixed(1)}" x2="${sx(tx2).toFixed(1)}" y2="${sy(ty2).toFixed(1)}" stroke="#059669" stroke-width="2" stroke-dasharray="5,3"/>
                <circle cx="${sx(-4)}" cy="${cy}" r="3.8" fill="#1e293b"/>
                <text x="${sx(-4)-14}" y="${cy+14}" font-size="9.5" font-weight="700" fill="#1e293b">F1(-4,0)</text>
                <circle cx="${sx(4)}" cy="${cy}" r="3.8" fill="#1e293b"/>
                <text x="${sx(4)-10}" y="${cy+14}" font-size="9.5" font-weight="700" fill="#1e293b">F2(4,0)</text>
                <circle cx="${sx(xp).toFixed(1)}" cy="${sy(yp).toFixed(1)}" r="4.8" fill="#e11d48"/>
                <text x="${(sx(xp)+6).toFixed(1)}" y="${(sy(yp)-6).toFixed(1)}" font-size="10" font-weight="800" fill="#e11d48">P</text>
              </svg>
            `;
            const isTarget = Math.abs(xp - 1.25) < 0.06;
            valLbl.textContent = `x = ${xp.toFixed(2)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `$PF_1 = ${pf1.toFixed(2)},\\ PF_2 = ${pf2.toFixed(2)}$，比值 $PF_1/PF_2 = <b>${ratio.toFixed(2)}</b>$（目標 $3/2 = 1.50$）` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ $x_P = \\frac{5}{4} = 1.25$ 時，$PF_1 = 6, PF_2 = 4$，精準達成 $3:2$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(125);
        }
      },
      {
        "year": "Mock V",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數與三角 · 極式乘冪、共軛方程與三倍角三角方程",
        "score": "20分",
        "q": "設 $z = \\sqrt{3} + i$。<br>(a) 寫出 $z$ 的極式並求 $z^3$。(6分)<br>(b) 求所有滿足 $w + \\overline{w} = 2$、$|w| = 2$ 的複數 $w$。(6分)<br>(c) 由棣莫弗公式導出 $\\sin 3\\theta$ 公式，再解 $\\sin 3\\theta = \\sin\\theta$，$0 \\le \\theta < 2\\pi$。(8分)",
        "knowledge": {
          "formulas": [
            "z = r(\\cos\\theta + i\\sin\\theta) \\implies z^n = r^n(\\cos n\\theta + i\\sin n\\theta)",
            "w + \\overline{w} = 2\\operatorname{Re}(w)",
            "\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta"
          ],
          "points": [
            "<b>極式兩要素</b>：模長 $r = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$，第一象限主輻角 $\\theta = \\frac{\\pi}{6}$；三次冪即「模長立方、輻角乘 $3$」！",
            "<b>棣莫弗公式推三倍角</b>：展開 $(\\cos\\theta + i\\sin\\theta)^3$ 取虛部，再把 $\\cos^2\\theta$ 換成 $1 - \\sin^2\\theta$ 即得全用 $\\sin\\theta$ 表示的 $\\sin 3\\theta$。"
          ],
          "pitfall": "在 (c) 中解 $2\\sin\\theta(1 - 2\\sin^2\\theta) = 0$ 時，$\\sin\\theta = \\pm\\frac{\\sqrt{2}}{2}$ 對應四個象限共 $4$ 個解，加上 $\\sin\\theta = 0$ 的 $0, \\pi$，在 $[0, 2\\pi)$ 內共 $6$ 解，切勿漏掉負號或把 $2\\pi$ 算進去！"
        },
        "solution": {
          "thinking": "(a) 先求模長與輻角寫出極式，再套用棣莫弗公式求 $z^3$；(b) 設 $w = u + vi$ 由實部與模長求解；(c) 展開三次冪取虛部導出 $\\sin 3\\theta$，再因式分解解三角方程。",
          "steps": [
            "(a) 模長 $r = |z| = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$；因 $z$ 在第一象限且 $\\tan\\theta = \\frac{1}{\\sqrt{3}}$，輻角 $\\theta = \\frac{\\pi}{6}$。",
            "故極式為 $z = 2\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right)$。",
            "由棣莫弗公式：$z^3 = 2^3\\left(\\cos\\frac{3\\pi}{6} + i\\sin\\frac{3\\pi}{6}\\right) = 8\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right) = 8i$。",
            "(b) 設 $w = u + vi \\ (u, v \\in \\mathbb{R})$。由 $w + \\overline{w} = 2u = 2$，得 $u = 1$。",
            "由 $|w|^2 = u^2 + v^2 = 4$，得 $1 + v^2 = 4 \\implies v^2 = 3 \\implies v = \\pm\\sqrt{3}$。",
            "故全部滿足條件的複數為 $w = 1 + \\sqrt{3}i$ 與 $w = 1 - \\sqrt{3}i$。",
            "(c) 由棣莫弗公式，$\\cos 3\\theta + i\\sin 3\\theta = (\\cos\\theta + i\\sin\\theta)^3 = (\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta) + i(3\\cos^2\\theta\\sin\\theta - \\sin^3\\theta)$。",
            "比較虛部並代入 $\\cos^2\\theta = 1 - \\sin^2\\theta$：$$\\sin 3\\theta = 3(1 - \\sin^2\\theta)\\sin\\theta - \\sin^3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$$",
            "代入方程 $\\sin 3\\theta = \\sin\\theta$，令 $s = \\sin\\theta$，得 $3s - 4s^3 = s \\implies 2s(1 - 2s^2) = 0$。",
            "① $s = 0 \\implies \\theta = 0, \\pi$；",
            "② $s = \\pm\\frac{1}{\\sqrt{2}} \\implies \\theta = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$。",
            "故在 $[0, 2\\pi)$ 內共有 $6$ 解：$\\theta \\in \\left\\{0, \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\pi, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}\\right\\}$。"
          ],
          "ans": "(a) $z = 2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)$，$z^3 = 8i$；(b) $w = 1 \\pm \\sqrt{3}i$；(c) $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$，6 解為 $0, \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\pi, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$",
          "quickTip": "和差化積秒驗 (c)：$\\sin 3\\theta - \\sin\\theta = 2\\cos 2\\theta\\sin\\theta = 0$，立即看出 $\\sin\\theta = 0$（$2$ 解）與 $\\cos 2\\theta = 0$（$4$ 解），完全吻合！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 複平面幾何：圓 $|w| = 2$ 上的 $z = \\sqrt{3}+i$、$w = 1 \\pm \\sqrt{3}i$ 與 (c) 的 6 個解角
            </div>
            <svg viewBox="0 0 340 210" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="48" y1="105" x2="292" y2="105" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="170" y1="10" x2="170" y2="200" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="170" cy="105" r="76" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              <!-- Re(w) = 1 line (half radius = 38) -->
              <line x1="208" y1="18" x2="208" y2="192" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="4,3"/>
              <text x="212" y="26" font-size="10" font-weight="700" fill="#ea580c">Re(w) = 1</text>
              <!-- z = sqrt(3) + i at 30 deg: r=76 => dx=65.8, dy=38 -->
              <line x1="170" y1="105" x2="235.8" y2="67" stroke="#4f46e5" stroke-width="1.8"/>
              <circle cx="235.8" cy="67" r="4.8" fill="#4f46e5"/>
              <text x="241" y="66" font-size="10.5" font-weight="800" fill="#4f46e5">z (π/6)</text>
              <!-- w = 1 +- sqrt(3)i at +-60 deg: dx=38, dy=+-65.8 -->
              <circle cx="208" cy="39.2" r="5" fill="#e11d48"/>
              <circle cx="208" cy="170.8" r="5" fill="#e11d48"/>
              <text x="214" y="42" font-size="10.5" font-weight="800" fill="#e11d48">1+√3i</text>
              <text x="214" y="176" font-size="10.5" font-weight="800" fill="#e11d48">1-√3i</text>
              <!-- 6 roots of sin3t=sint on circle: 0, pi/4, 3pi/4, pi, 5pi/4, 7pi/4 -->
              <circle cx="246" cy="105" r="3.8" fill="#059669"/>
              <circle cx="223.7" cy="51.3" r="3.8" fill="#059669"/>
              <circle cx="116.3" cy="51.3" r="3.8" fill="#059669"/>
              <circle cx="94" cy="105" r="3.8" fill="#059669"/>
              <circle cx="116.3" cy="158.7" r="3.8" fill="#059669"/>
              <circle cx="223.7" cy="158.7" r="3.8" fill="#059669"/>
              <text x="251" y="102" font-size="9.5" font-weight="700" fill="#059669">0</text>
              <text x="80" y="102" font-size="9.5" font-weight="700" fill="#059669">π</text>
              <text x="96" y="47" font-size="9.5" font-weight="700" fill="#059669">3π/4</text>
              <text x="96" y="171" font-size="9.5" font-weight="700" fill="#059669">5π/4</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              藍點為 $z = \\sqrt{3}+i$，紅點為 (b) 之解 $1 \\pm \\sqrt{3}i$，綠點為 (c) 的 6 個解角
            </div>
          `;
        }
      },
      {
        "year": "Mock V",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 含參線性方程組討論與不等式",
        "score": "20分",
        "q": "方程組為：$$\\begin{cases} x + y + z = 2 \\\\ 2x + (k + 1)y + 2z = 4 \\\\ x + y + (k + 1)z = 3 \\end{cases}$$其中 $k$ 為實數。<br>(a) 求係數行列式。(6分)<br>(b) 依 $k$ 討論無解、唯一解或無限多解，並寫出解。(8分)<br>(c) 在唯一解條件下，求 $x > z$ 的全部 $k$。(6分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & k+1 & 2 \\\\ 1 & 1 & k+1 \\end{vmatrix} = k(k - 1)",
            "\\frac{k - 1}{k} > 0 \\iff k < 0 \\text{ 或 } k > 1"
          ],
          "points": [
            "<b>行消元化上三角（一舉兩得）</b>：對增廣矩陣做 $R_2 - 2R_1$ 與 $R_3 - R_1$，不僅瞬間得到上三角行列式 $1 \\cdot (k-1) \\cdot k$，同時直接把方程組化簡到最簡形式！",
            "<b>分式不等式切勿亂乘 $k$</b>：解 $2 - \\frac{1}{k} > \\frac{1}{k}$ 時，因為 $k$ 正負未知，必須移項通分寫成 $\\frac{k - 1}{k} > 0$，再用穿根法解出 $k < 0$ 或 $k > 1$！"
          ],
          "pitfall": "在 (c) 中若直接對 $2 - \\frac{1}{k} > \\frac{1}{k}$ 兩邊同乘 $k$，會漏掉 $k < 0$ 的全部負數解！務必記住「先移項通分，再判符號」，最後檢驗區間不含奇異值 $0, 1$。"
        },
        "solution": {
          "thinking": "(a) 用初等行變換將係數矩陣化為上三角求出行列式；(b) 分 $k = 0$、$k = 1$ 及 $k \\ne 0, 1$ 三種情況寫出解；(c) 代入唯一解化為分式不等式求解。",
          "steps": [
            "(a) 對係數行列式作行變換 $R_2 \\leftarrow R_2 - 2R_1$ 及 $R_3 \\leftarrow R_3 - R_1$：",
            "$$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & k+1 & 2 \\\\ 1 & 1 & k+1 \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & k-1 & 0 \\\\ 0 & 0 & k \\end{vmatrix} = 1 \\cdot (k - 1) \\cdot k = k(k - 1)$$",
            "(b) 同步對原方程組作相同行變換，化為等價方程組：$$\\begin{cases} x + y + z = 2 \\\\ (k - 1)y = 0 \\\\ kz = 1 \\end{cases}$$",
            "① 當 $k = 0$ 時，第三式變為 $0 \\cdot z = 1$（即原第三式與第一式矛盾），故方程組<b>無解</b>。",
            "② 當 $k = 1$ 時，第二式恆成立（$0 \\cdot y = 0$），第三式得 $z = 1$，代入第一式得 $x + y = 1$；故有<b>無限多解</b>，全體解為 $(x, y, z) = (1 - t,\\ t,\\ 1)$（$t \\in \\mathbb{R}$）。",
            "③ 當 $k \\ne 0$ 且 $k \\ne 1$ 時，$D \\ne 0$，方程組有<b>唯一解</b>：由第二式得 $y = 0$，第三式得 $z = \\frac{1}{k}$，代回第一式得 $x = 2 - \\frac{1}{k}$，故唯一解為 $\\left(2 - \\frac{1}{k},\\ 0,\\ \\frac{1}{k}\\right)$。",
            "(c) 在唯一解條件（$k \\ne 0, 1$）下，要求 $x > z$，即：$$2 - \\frac{1}{k} > \\frac{1}{k} \\implies 2 - \\frac{2}{k} > 0 \\implies \\frac{k - 1}{k} > 0$$",
            "等價於 $k(k - 1) > 0$，解得 $k < 0$ 或 $k > 1$。兩區間均不含奇異值 $0, 1$，故所求全部 $k$ 為 $(-\\infty, 0) \\cup (1, +\\infty)$。"
          ],
          "ans": "(a) $D = k(k - 1)$；(b) $k=0$ 無解；$k=1$ 無限多解 $(1-t, t, 1)\\ (t \\in \\mathbb{R})$；$k \\ne 0, 1$ 唯一解 $\\left(2 - \\frac{1}{k}, 0, \\frac{1}{k}\\right)$；(c) $k \\in (-\\infty, 0) \\cup (1, +\\infty)$",
          "quickTip": "特值檢驗 (c)：取 $k = -1$ 得唯一解 $(3, 0, -1)$，確實 $x = 3 > -1 = z$；取 $k = \\frac{1}{2}$ 得 $(0, 0, 2)$，$x < z$，區間驗證無誤！"
        }
      }
    ]
  });
})();
