// High-Detail Pixel Art Dual-Bear Theater Engine (60 Scenarios: 30 Date + 30 Home)
// Crisp 1px stair-stepped outlines matching the reference pixel-art aesthetic

export const SCENARIOS = [
  // ======================== 🏡 回家同居：一起互動 (15) ========================
  { id: "h01", mode: "home", bg: "living", title: "一起看電視吃爆米花", bubu: "tv", yier: "tv", together: true, prop: "tv", dialogue: "布布：「這部律政劇超好看！」一二：「爆米花分你一口，貼貼看～🍿」" },
  { id: "h02", mode: "home", bg: "bedroom", title: "一起蓋棉被睡覺", bubu: "sleep", yier: "sleep", together: true, prop: "bed", dialogue: "布布：「呼嚕嚕…晚安一二…」一二：「晚安布布，明天一起加油～💤」" },
  { id: "h03", mode: "home", bg: "living", title: "沙發抱抱貼貼", bubu: "hug", yier: "hug", together: true, prop: "sofa", dialogue: "布布：「唸書好累，充個電！」一二：「來抱緊緊，給你滿滿能量！💕」" },
  { id: "h04", mode: "home", bg: "study", title: "一起背六法衝司律", bubu: "study", yier: "study", together: false, prop: "desk", dialogue: "布布：「刑法354條是毀損罪！」一二：「沒錯！你記性越來越好了📖」" },
  { id: "h05", mode: "home", bg: "living", title: "一起打電動對決", bubu: "game", yier: "game", together: true, prop: "tv", dialogue: "布布：「哈哈我要超車了！」一二：「不准偷放香蕉皮啦！🎮」" },
  { id: "h06", mode: "home", bg: "kitchen", title: "一起煮深夜拉麵", bubu: "cook", yier: "eat", together: false, prop: "stove", dialogue: "布布：「加顆溏心蛋完美！」一二：「好香喔，布布大廚最棒了🍜」" },
  { id: "h07", mode: "home", bg: "living", title: "一起喝珍奶追劇", bubu: "drink", yier: "drink", together: true, prop: "sofa", dialogue: "布布：「半糖微冰最對味！」一二：「吸管借我喝一口嘛～🧋」" },
  { id: "h08", mode: "home", bg: "bedroom", title: "一起敷面膜保養", bubu: "mask", yier: "mask", together: true, prop: "bed", dialogue: "布布：「不能笑，面膜會皺掉！」一二：「哈哈你看起來好像白熊喔😆」" },
  { id: "h09", mode: "home", bg: "living", title: "一起聽音樂搖擺", bubu: "dance", yier: "dance", together: true, prop: "music", dialogue: "布布：「這首歌節奏好讚！」一二：「左右搖擺～壓力全飛走！🎵」" },
  { id: "h10", mode: "home", bg: "study", title: "一起整理法典書桌", bubu: "clean", yier: "clean", together: false, prop: "desk", dialogue: "布布：「民法放左邊、刑法放右邊！」一二：「書桌變超整齊的✨」" },
  { id: "h11", mode: "home", bg: "living", title: "一起拼千片拼圖", bubu: "sit", yier: "sit", together: true, prop: "puzzle", dialogue: "布布：「找到最後一塊藍天了！」一二：「耶！我們兩個超有默契🧩」" },
  { id: "h12", mode: "home", bg: "kitchen", title: "一起烤小熊餅乾", bubu: "cook", yier: "cook", together: false, prop: "stove", dialogue: "布布：「這個餅乾長得像你！」一二：「那我要把布布餅乾吃掉🍪」" },
  { id: "h13", mode: "home", bg: "balcony", title: "陽台一起看星星", bubu: "star", yier: "star", together: true, prop: "stars", dialogue: "布布：「今晚的星星好亮喔～」一二：「有你在身邊，每天都很幸福✨」" },
  { id: "h14", mode: "home", bg: "living", title: "一起做早安伸展操", bubu: "dance", yier: "dance", together: false, prop: "sun", dialogue: "布布：「一二三四、伸個大懶腰！」一二：「動一動精神都來了💪」" },
  { id: "h15", mode: "home", bg: "bedroom", title: "一起午睡流口水", bubu: "sleep", yier: "sleep", together: true, prop: "bed", dialogue: "布布：「再睡五分鐘就好…」一二：「嗯…五分鐘後再起來背法條💤」" },

  // ======================== 🏡 回家同居：分工日常 (15) ========================
  { id: "h16", mode: "home", bg: "kitchen", title: "布布看書 × 一二洗碗", bubu: "study", yier: "wash", together: false, prop: "sink", dialogue: "布布：「謝謝一二幫忙洗碗～」一二：「你專心衝司律，家事交給我🫧」" },
  { id: "h17", mode: "home", bg: "kitchen", title: "一二看書 × 布布煮飯", bubu: "cook", yier: "study", together: false, prop: "stove", dialogue: "布布：「晚餐快好囉，先休息一下！」一二：「好香！背完這條就來吃🍳」" },
  { id: "h18", mode: "home", bg: "bedroom", title: "布布滑手機 × 一二吹頭髮", bubu: "phone", yier: "happy", together: false, prop: "bed", dialogue: "布布：「一二我幫你吹頭髮吧！」一二：「暖呼呼的好舒服喔～💨」" },
  { id: "h19", mode: "home", bg: "living", title: "布布拖地 × 一二折衣服", bubu: "clean", yier: "sit", together: false, prop: "sofa", dialogue: "布布：「地板亮晶晶！」一二：「衣服也都折得方方正正囉👕」" },
  { id: "h20", mode: "home", bg: "study", title: "布布泡咖啡 × 一二背法條", bubu: "drink", yier: "study", together: false, prop: "desk", dialogue: "布布：「熱拿鐵來囉，提神一下！」一二：「謝謝布布，這口超續命☕」" },
  { id: "h21", mode: "home", bg: "bedroom", title: "布布賴床 × 一二叫起床", bubu: "sleep", yier: "dance", together: false, prop: "bed", dialogue: "一二：「太陽曬屁股啦快起床！」布布：「唔…再抱一下就起來啦☀️」" },
  { id: "h22", mode: "home", bg: "kitchen", title: "布布寫筆記 × 一二切水果", bubu: "study", yier: "cook", together: false, prop: "stove", dialogue: "一二：「切了甜滋滋草莓給你！」布布：「有草莓陪讀效率翻倍🍓」" },
  { id: "h23", mode: "home", bg: "living", title: "布布彈吉他 × 一二拍手", bubu: "music", yier: "dance", together: false, prop: "music", dialogue: "布布：「這首獻給最可愛的一二～」一二：「安可安可！超好聽🎸」" },
  { id: "h24", mode: "home", bg: "balcony", title: "布布澆花 × 一二賞花", bubu: "wash", yier: "happy", together: false, prop: "plant", dialogue: "布布：「小花喝飽水長高高！」一二：「你看它今天開新花苞了🌱」" },
  { id: "h25", mode: "home", bg: "study", title: "布布刷題 × 一二捶背按摩", bubu: "study", yier: "hug", together: true, prop: "desk", dialogue: "一二：「肩膀硬邦邦，幫你按按～」布布：「哇好舒服，滿血復活了💖」" },
  { id: "h26", mode: "home", bg: "living", title: "布布畫畫 × 一二當模特兒", bubu: "study", yier: "happy", together: false, prop: "sofa", dialogue: "布布：「一二別動，要把腮紅畫圓圓！」一二：「要幫我畫可愛一點喔🎨」" },
  { id: "h27", mode: "home", bg: "living", title: "布布收快遞 × 一二拆包裹", bubu: "walk", yier: "happy", together: false, prop: "box", dialogue: "布布：「你的新法典寄到囉！」一二：「耶！還有附贈可愛貼紙📦」" },
  { id: "h28", mode: "home", bg: "kitchen", title: "布布烤吐司 × 一二泡奶茶", bubu: "cook", yier: "drink", together: false, prop: "stove", dialogue: "布布：「叮！奶油吐司出爐～」一二：「配上熱奶茶就是滿分早餐🍞」" },
  { id: "h29", mode: "home", bg: "living", title: "布布看球賽 × 一二吃零食", bubu: "tv", yier: "eat", together: true, prop: "tv", dialogue: "布布：「哇全壘打！！」一二：「太精彩了，洋芋片停不下來⚾」" },
  { id: "h30", mode: "home", bg: "living", title: "布布打電動 × 一二旁觀加油", bubu: "game", yier: "dance", together: false, prop: "tv", dialogue: "一二：「布布加油！打倒大魔王！」布布：「看我的必殺技！🔥」" },

  // ======================== 💕 外出約會：甜蜜情境 (30) ========================
  { id: "d01", mode: "date", bg: "park", title: "遊樂園並肩盪鞦韆", bubu: "swing", yier: "swing", together: false, prop: "swing", dialogue: "布布：「一二你看我盪好高！」一二：「等等我，一起飛向天空～🎡」" },
  { id: "d02", mode: "date", bg: "park", title: "摩天輪看璀璨夜景", bubu: "hug", yier: "hug", together: true, prop: "stars", dialogue: "布布：「升到最高點了耶！」一二：「夜景好美，跟你一起更美✨」" },
  { id: "d03", mode: "date", bg: "park", title: "碰碰車歡樂大戰", bubu: "game", yier: "game", together: false, prop: "park", dialogue: "布布：「哈哈撞到你囉！」一二：「看我華麗大甩尾反擊！🚗」" },
  { id: "d04", mode: "date", bg: "park", title: "搭旋轉木馬轉圈圈", bubu: "happy", yier: "happy", together: false, prop: "music", dialogue: "布布：「像童話故事一樣！」一二：「快幫我拍一張可愛照片🎠」" },
  { id: "d05", mode: "date", bg: "park", title: "分吃超大棉花糖", bubu: "eat", yier: "eat", together: true, prop: "heart", dialogue: "布布：「黏到鼻頭上了哈哈！」一二：「甜滋滋的像雲朵一樣☁️」" },
  { id: "d06", mode: "date", bg: "nightmarket", title: "夜市大啖豚骨拉麵", bubu: "eat", yier: "eat", together: true, prop: "ramen", dialogue: "布布：「這家湯頭超濃郁！」一二：「叉燒分你一片，乾杯！🍜」" },
  { id: "d07", mode: "date", bg: "nightmarket", title: "夜市夾娃娃大作戰", bubu: "game", yier: "dance", together: false, prop: "box", dialogue: "布布：「差一點就夾到了！」一二：「布布好厲害，再試一次🧸」" },
  { id: "d08", mode: "date", bg: "nightmarket", title: "夜市一起喝木瓜牛奶", bubu: "drink", yier: "drink", together: true, prop: "stars", dialogue: "布布：「冰冰涼涼超順口！」一二：「逛夜市必喝這一杯！🥛」" },
  { id: "d09", mode: "date", bg: "nightmarket", title: "夜市射氣球拿獎品", bubu: "happy", yier: "dance", together: false, prop: "heart", dialogue: "布布：「碰！五發全中！」一二：「哇神射手布布，贏到大玩偶🎯」" },
  { id: "d10", mode: "date", bg: "nightmarket", title: "夜市啃香脆大雞排", bubu: "eat", yier: "eat", together: true, prop: "chicken", dialogue: "布布：「剛炸好燙呼呼超脆！」一二：「罪惡但太幸福啦🍗」" },
  { id: "d11", mode: "date", bg: "beach", title: "海邊牽手散步", bubu: "walk", yier: "walk", together: true, prop: "sun", dialogue: "布布：「踩在沙灘上軟綿綿的～」一二：「牽緊緊走一整天都不累🏖️」" },
  { id: "d12", mode: "date", bg: "beach", title: "沙灘一起堆大城堡", bubu: "clean", yier: "happy", together: false, prop: "sun", dialogue: "布布：「這是布布一二王國！」一二：「海浪別沖走我們的城堡喔🏰」" },
  { id: "d13", mode: "date", bg: "beach", title: "海邊喝冰涼椰子水", bubu: "drink", yier: "drink", together: true, prop: "sun", dialogue: "布布：「很有度假的感覺耶！」一二：「考完司律一定要再來海邊🥥」" },
  { id: "d14", mode: "date", bg: "beach", title: "海邊看橘色夕陽貼貼", bubu: "hug", yier: "hug", together: true, prop: "sunset", dialogue: "布布：「夕陽把海面染成金色了！」一二：「靜靜靠在一起好浪漫🌅」" },
  { id: "d15", mode: "date", bg: "beach", title: "沙灘夏夜放仙女棒", bubu: "star", yier: "star", together: true, prop: "fireworks", dialogue: "布布：「滋滋滋好漂亮！」一二：「在空中畫一顆大愛心送你🎆」" },
  { id: "d16", mode: "date", bg: "library", title: "圖書館並肩衝司律", bubu: "study", yier: "study", together: false, prop: "desk", dialogue: "布布：「我們一起把這章看完！」一二：「有你陪讀一點都不孤單📚」" },
  { id: "d17", mode: "date", bg: "library", title: "圖書館偷傳加油紙條", bubu: "phone", yier: "happy", together: false, prop: "heart", dialogue: "布布（紙條）：「等等去吃漢堡？」一二（回傳）：「好！還加薯條🍔」" },
  { id: "d18", mode: "date", bg: "library", title: "圖書館趴桌一起打瞌睡", bubu: "sleep", yier: "sleep", together: true, prop: "desk", dialogue: "布布：「Zzz…民法184…」一二：「Zzz…刑法354…」" },
  { id: "d19", mode: "date", bg: "sakura", title: "櫻花樹下浪漫野餐", bubu: "eat", yier: "eat", together: true, prop: "sakura", dialogue: "布布：「花瓣飄進三明治裡了哈哈！」一二：「春天跟布布野餐最棒了🌸」" },
  { id: "d20", mode: "date", bg: "sakura", title: "公園一起騎協力車", bubu: "walk", yier: "walk", together: true, prop: "sakura", dialogue: "布布：「一二！一二！一起踩～」一二：「風吹過來好涼爽喔🚲」" },
  { id: "d21", mode: "date", bg: "park", title: "草地上一起放風箏", bubu: "dance", yier: "happy", together: false, prop: "sun", dialogue: "布布：「飛超高的！快看！」一二：「就像我們的分數一樣一路飆高🪁」" },
  { id: "d22", mode: "date", bg: "park", title: "公園長椅餵小鴿子", bubu: "sit", yier: "sit", together: true, prop: "sun", dialogue: "布布：「咕咕咕～好多小鴿子！」一二：「牠們好像也很喜歡我們耶🕊️」" },
  { id: "d23", mode: "date", bg: "cafe", title: "咖啡廳吃蜂蜜鬆餅", bubu: "eat", yier: "eat", together: true, prop: "heart", dialogue: "布布：「奶油加上蜂蜜太犯規了！」一二：「一口鬆餅一口拿鐵好幸福🥞」" },
  { id: "d24", mode: "date", bg: "cafe", title: "咖啡廳悠閒喝拿鐵", bubu: "drink", yier: "study", together: false, prop: "desk", dialogue: "布布：「拉花是一隻小熊耶！」一二：「捨不得喝掉，先拍一張☕」" },
  { id: "d25", mode: "date", bg: "cinema", title: "電影院看甜蜜愛情片", bubu: "tv", yier: "tv", together: true, prop: "heart", dialogue: "布布：「男女主角好閃喔～」一二：「我們兩個比他們更閃吧💕」" },
  { id: "d26", mode: "date", bg: "cinema", title: "看恐怖片嚇到抱緊緊", bubu: "hug", yier: "hug", together: true, prop: "tv", dialogue: "布布：「嗚哇嚇我一跳！」一二：「別怕別怕，一二保護你！🎬」" },
  { id: "d27", mode: "date", bg: "camp", title: "星空露營烤棉花糖", bubu: "cook", yier: "eat", together: true, prop: "stars", dialogue: "布布：「外酥內軟剛剛好！」一二：「營火暖呼呼的好療癒喔⛺」" },
  { id: "d28", mode: "date", bg: "camp", title: "帳篷外看流星許願", bubu: "star", yier: "star", together: true, prop: "fireworks", dialogue: "布布：「流星！快許願！」一二：「希望司律一次上榜，永遠在一起🌠」" },
  { id: "d29", mode: "date", bg: "rain", title: "雨中共撐一把小藍傘", bubu: "walk", yier: "walk", together: true, prop: "rain", dialogue: "布布：「靠過來一點別淋濕了！」一二：「下雨天能共撐傘也好甜☔」" },
  { id: "d30", mode: "date", bg: "library", title: "書店一起挑新六法", bubu: "walk", yier: "study", together: false, prop: "desk", dialogue: "布布：「這本字體好清楚喔！」一二：「買情侶款六法一起寫滿筆記📕」" },
];

export class PixelTheater {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.W = 200;
    this.H = 124;
    canvas.width = this.W;
    canvas.height = this.H;
    this.scenario = SCENARIOS[0];
    this.frame = 0;
    this.rafId = null;
    this.particles = [];
  }

  setScenario(scenario) {
    this.scenario = scenario || SCENARIOS[0];
    this.particles = [];
    for (let i = 0; i < 7; i++) {
      this.particles.push({
        x: 24 + Math.random() * 152,
        y: 16 + Math.random() * 55,
        vy: 0.14 + Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  start() {
    if (this.rafId) return;
    const loop = () => {
      this.frame += 1;
      this.draw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  px(x, y, w, h, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // Crisp pixel-art filled ellipse (no anti-aliasing, stair-stepped like reference)
  fillEllipse(cx, cy, rx, ry, color) {
    this.ctx.fillStyle = color;
    const x0 = Math.floor(cx - rx);
    const x1 = Math.ceil(cx + rx);
    const y0 = Math.floor(cy - ry);
    const y1 = Math.ceil(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / ry;
      const dy2 = dy * dy;
      if (dy2 > 1) continue;
      const span = Math.floor(rx * Math.sqrt(1 - dy2));
      this.ctx.fillRect(Math.round(cx - span), y, span * 2 + 1, 1);
    }
  }

  // Crisp 1px outlined pixel ellipse
  outlinedEllipse(cx, cy, rx, ry, fill, outline = "#4A2B22") {
    this.fillEllipse(cx, cy, rx + 1, ry + 1, outline);
    this.fillEllipse(cx, cy, rx, ry, fill);
  }

  drawBackground(bg) {
    const W = this.W;
    const H = this.H;
    const t = this.frame;

    if (bg === "living" || bg === "study" || bg === "kitchen" || bg === "cafe") {
      const wall = bg === "kitchen" ? "#FFF4E4" : bg === "cafe" ? "#F8E8D6" : "#FFF7EC";
      const floor = bg === "kitchen" ? "#EAD7C5" : "#E8C9AA";
      this.px(0, 0, W, 82, wall);
      // Subtle wallpaper stripes
      for (let x = 0; x < W; x += 12) {
        this.px(x, 0, 2, 82, "rgba(215, 180, 150, 0.14)");
      }
      this.px(0, 82, W, H - 82, floor);
      this.px(0, 81, W, 2, "#C9A584");
      // Window with sky & curtain
      this.px(16, 12, 38, 30, "#C9EEFF");
      this.px(16, 12, 38, 2, "#B88E6E");
      this.px(16, 40, 38, 2, "#B88E6E");
      this.px(16, 12, 2, 30, "#B88E6E");
      this.px(52, 12, 2, 30, "#B88E6E");
      this.px(34, 12, 2, 30, "#B88E6E");
      this.px(16, 26, 38, 2, "#B88E6E");
      // Curtain
      this.px(14, 10, 8, 34, "#FFE0E8");
      this.px(48, 10, 8, 34, "#FFE0E8");
      // Cozy pastel oval rug
      this.fillEllipse(100, 102, 66, 14, "#FFE3EC");
      this.fillEllipse(100, 102, 60, 10, "#FFF0F5");
    } else if (bg === "bedroom") {
      this.px(0, 0, W, 80, "#ECE7FB");
      this.px(0, 80, W, H - 80, "#DBD0EC");
      // Night window + crescent moon
      this.px(148, 12, 34, 28, "#3B396B");
      this.px(148, 12, 34, 2, "#B5A5D6");
      this.px(148, 38, 34, 2, "#B5A5D6");
      this.fillEllipse(166, 24, 5, 5, "#FFE88A");
      this.fillEllipse(168, 23, 4, 4, "#3B396B");
      // Cozy big bed
      this.px(24, 64, 152, 48, "#FFF8EA");
      this.px(24, 58, 152, 8, "#C7B4E3");
      this.px(24, 58, 152, 2, "#9F89C2");
      // Pillows
      this.outlinedEllipse(68, 70, 22, 7, "#FFFFFF", "#B8A5D4");
      this.outlinedEllipse(132, 70, 22, 7, "#FFFFFF", "#B8A5D4");
      // Blanket
      this.px(26, 84, 148, 28, "#FFE399");
      this.px(26, 84, 148, 3, "#FFF3CC");
    } else if (bg === "balcony" || bg === "camp" || bg === "nightmarket" || bg === "cinema") {
      this.px(0, 0, W, 82, bg === "cinema" ? "#252238" : "#272F59");
      this.px(0, 82, W, H - 82, bg === "camp" ? "#3B6148" : "#454966");
      for (let i = 0; i < 16; i++) {
        const sx = (i * 23 + 9) % (W - 10);
        const sy = (i * 13 + 6) % 56;
        const bright = (t + i * 7) % 44 < 26;
        this.px(sx, sy, bright ? 2 : 1, bright ? 2 : 1, bright ? "#FFF3B0" : "#9BA8D9");
      }
      if (bg === "nightmarket") {
        this.px(0, 12, W, 1, "#4A2B22");
        for (let x = 14; x < W; x += 30) {
          this.outlinedEllipse(x, 18, 6, 7, "#FF6B6B", "#4A2B22");
          this.px(x - 2, 16, 4, 4, "#FFD93D");
        }
      }
      if (bg === "camp") {
        const flick = t % 12 < 6 ? 0 : 2;
        this.px(92, 98, 16, 5, "#7A4B2A");
        this.fillEllipse(100, 92 - flick / 2, 6, 8 + flick, "#FF8C42");
        this.fillEllipse(100, 94, 3, 5, "#FFE66D");
      }
    } else if (bg === "beach") {
      // Exact reference-style beach palette!
      this.px(0, 0, W, 38, "#9DE4FF");
      this.px(0, 38, W, 34, "#72C0FF");
      this.px(0, 72, W, 22, "#FFE3B3");
      this.px(0, 94, W, H - 94, "#EFEAE6");
      this.px(0, 93, W, 2, "#D2C5BE");
      // Soft sun
      this.fillEllipse(164, 20, 10, 10, "#FFF1A8");
      // Gentle wave lines
      const wx = (t >> 3) % 20;
      this.px(14 + wx, 52, 24, 2, "#B5E6FF");
      this.px(110 - wx, 60, 28, 2, "#B5E6FF");
    } else if (bg === "sakura" || bg === "park" || bg === "library") {
      this.px(0, 0, W, 78, bg === "library" ? "#F7EFE5" : "#BDEAFF");
      this.px(0, 78, W, H - 78, bg === "library" ? "#E0C8AE" : "#A6DF96");
      if (bg === "sakura") {
        this.fillEllipse(24, 14, 34, 18, "#FFB7CE");
        this.fillEllipse(176, 14, 34, 18, "#FFC8DA");
        for (let i = 0; i < 10; i++) {
          const px = (i * 25 + (t >> 1)) % W;
          const py = (i * 17 + (t >> 2)) % 108;
          this.px(px, py, 3, 2, "#FF9EBB");
        }
      }
      if (bg === "library") {
        for (let x = 10; x < W - 16; x += 46) {
          this.px(x, 12, 36, 56, "#B68964");
          this.px(x + 2, 16, 32, 10, "#E07A5F");
          this.px(x + 2, 32, 32, 10, "#81B29A");
          this.px(x + 2, 48, 32, 10, "#F2CC8F");
        }
      }
    } else if (bg === "rain") {
      this.px(0, 0, W, 80, "#9EB4CC");
      this.px(0, 80, W, H - 80, "#7C93AD");
      for (let i = 0; i < 22; i++) {
        const rx = (i * 15 + (t >> 1)) % W;
        const ry = (i * 19 + t * 2) % H;
        this.px(rx, ry, 1, 6, "#D9EEFF");
      }
    }
  }

  drawProp(prop) {
    const t = this.frame;
    if (prop === "tv") {
      this.px(70, 22, 60, 34, "#4A2B22");
      this.px(73, 25, 54, 28, (t % 30 < 15) ? "#9BE7FF" : "#C5F1FF");
      this.px(92, 56, 16, 4, "#4A2B22");
    } else if (prop === "desk") {
      this.px(36, 86, 128, 7, "#B68055");
      this.px(36, 85, 128, 1, "#4A2B22");
      this.px(42, 93, 5, 20, "#96653E");
      this.px(153, 93, 5, 20, "#96653E");
    } else if (prop === "sink") {
      this.px(138, 76, 44, 22, "#D9E4EC");
      this.px(142, 72, 36, 6, "#9FD8FF");
      const b = (t >> 3) % 8;
      this.outlinedEllipse(152, 64 - b, 3, 3, "#FFFFFF", "#9FD8FF");
      this.outlinedEllipse(166, 58 - b, 2, 2, "#FFFFFF", "#9FD8FF");
    } else if (prop === "stove") {
      this.px(18, 76, 44, 22, "#E8D7C8");
      this.px(24, 68, 32, 8, "#5C4742");
      const s = (t >> 3) % 10;
      this.px(32, 58 - s, 2, 6, "#FFFFFF");
      this.px(44, 54 - s, 2, 6, "#FFFFFF");
    } else if (prop === "ramen" || prop === "chicken") {
      this.outlinedEllipse(100, 96, 16, 8, "#FF6B6B", "#4A2B22");
      this.fillEllipse(100, 93, 14, 4, "#FFE082");
      const s = (t >> 3) % 8;
      this.px(94, 82 - s, 2, 6, "#FFFFFF");
      this.px(106, 80 - s, 2, 6, "#FFFFFF");
    } else if (prop === "rain") {
      // Shared blue umbrella above both bears
      this.outlinedEllipse(100, 28, 38, 10, "#64B5F6", "#4A2B22");
      this.px(60, 29, 80, 12, "#9EB4CC");
      this.px(99, 28, 2, 46, "#4A2B22");
    } else if (prop === "fireworks") {
      const r = (t >> 2) % 14;
      const col = (t % 40 < 20) ? "#FFD166" : "#FF7597";
      this.px(100 + r, 24, 3, 3, col);
      this.px(100 - r, 24, 3, 3, col);
      this.px(100, 24 + r, 3, 3, col);
      this.px(100, 24 - r, 3, 3, col);
    }
  }

  // High-detail pixel-art bear matching the user's reference image!
  drawBear(cx, baseY, isBubu, action) {
    const t = this.frame;
    const fur = isBubu ? "#D4A184" : "#FFFFFF";
    const outline = "#4A2B22";
    const earInner = isBubu ? "#593226" : "#4A2B22";
    const blush = isBubu ? "#FFC685" : "#FFB3C1";

    let bob = 0;
    let step = 0;
    if (action === "walk" || action === "dance" || action === "swing") {
      bob = Math.round(Math.sin(t * 0.2) * 3);
      step = Math.round(Math.sin(t * 0.2) * 2);
    } else if (action === "eat" || action === "happy") {
      bob = Math.round(Math.abs(Math.sin(t * 0.24)) * -2);
    } else if (action === "sleep") {
      bob = Math.round(Math.sin(t * 0.08));
    }

    const x = Math.round(cx);
    const y = Math.round(baseY + bob);

    // Soft oval ground shadow (matching reference)
    this.fillEllipse(x, baseY + 26, 14, 3, "rgba(110, 82, 74, 0.35)");

    // Cute chubby feet
    const footCol = isBubu ? fur : outline;
    this.outlinedEllipse(x - 7, y + 21 - Math.max(0, step), 5, 4, footCol, outline);
    this.outlinedEllipse(x + 7, y + 21 + Math.min(0, step), 5, 4, footCol, outline);

    // Chubby body
    this.outlinedEllipse(x, y + 11, 13, 12, fur, outline);

    // Little raised paws
    this.outlinedEllipse(x - 14, y + 8, 5, 4, fur, outline);
    this.outlinedEllipse(x + 14, y + 8, 5, 4, fur, outline);

    // Round ears (drawn before head so head overlaps cleanly)
    this.outlinedEllipse(x - 14, y - 20, 6, 6, isBubu ? fur : outline, outline);
    if (isBubu) this.fillEllipse(x - 14, y - 20, 3, 3, earInner);
    this.outlinedEllipse(x + 14, y - 20, 6, 6, isBubu ? fur : outline, outline);
    if (isBubu) this.fillEllipse(x + 14, y - 20, 3, 3, earInner);

    // Big chubby round head (exact proportions of reference image!)
    this.outlinedEllipse(x, y - 9, 19, 16, fur, outline);

    // Smoothly blend neck into body (erase inner outline between head & body)
    this.px(x - 10, y + 5, 20, 4, fur);

    // Yier's signature dark brown neck bow
    if (!isBubu) {
      this.px(x - 8, y + 6, 16, 2, outline);
      this.fillEllipse(x - 2, y + 9, 2, 2, outline);
      this.fillEllipse(x + 2, y + 9, 2, 2, outline);
    }

    // Big round pastel cheeks (matching reference!)
    this.fillEllipse(x - 12, y - 3, 4, 4, blush);
    this.fillEllipse(x + 12, y - 3, 4, 4, blush);

    // Eyes (rounded '+' pixel dots like reference!)
    const blink = (t % 115) > 109;
    if (action === "sleep") {
      this.px(x - 9, y - 7, 5, 1, outline);
      this.px(x + 5, y - 7, 5, 1, outline);
      const bSize = (t % 30 < 15) ? 3 : 4;
      this.outlinedEllipse(x + 5, y - 3, bSize, bSize, "#C8EEFF", "#7BB8E0");
    } else if (blink) {
      this.px(x - 9, y - 7, 4, 1, outline);
      this.px(x + 6, y - 7, 4, 1, outline);
    } else {
      // Plus-shaped rounded 3x3 pixel eyes
      this.px(x - 8, y - 9, 2, 4, outline);
      this.px(x - 9, y - 8, 4, 2, outline);
      this.px(x + 7, y - 9, 2, 4, outline);
      this.px(x + 6, y - 8, 4, 2, outline);
      if (action === "happy" || action === "eat" || action === "star") {
        this.px(x - 8, y - 9, 1, 1, "#FFFFFF");
        this.px(x + 7, y - 9, 1, 1, "#FFFFFF");
      }
    }

    // Crisp 'w' mouth (matching reference!)
    if (action === "eat" && t % 16 < 8) {
      this.outlinedEllipse(x, y - 5, 3, 3, "#FF758F", outline);
    } else {
      this.px(x - 3, y - 6, 1, 2, outline);
      this.px(x - 2, y - 5, 2, 1, outline);
      this.px(x, y - 6, 1, 1, outline);
      this.px(x + 1, y - 5, 2, 1, outline);
      this.px(x + 3, y - 6, 1, 2, outline);
    }

    // Action props
    if (action === "study") {
      // Round glasses + law book
      this.outlinedEllipse(x - 7, y - 7, 4, 4, "rgba(255,255,255,0.25)", outline);
      this.outlinedEllipse(x + 8, y - 7, 4, 4, "rgba(255,255,255,0.25)", outline);
      this.px(x - 3, y - 7, 7, 1, outline);
      this.px(x - 8, y + 10, 16, 9, isBubu ? "#E05A5A" : "#4A8FE7");
      this.px(x - 8, y + 10, 16, 1, outline);
      this.px(x - 1, y + 10, 2, 9, "#FFF8E7");
    } else if (action === "phone") {
      this.px(x - 4, y + 9, 9, 12, outline);
      this.px(x - 3, y + 10, 7, 10, "#FF9EBB");
      this.px(x - 2, y + 11, 5, 7, "#D7F3FF");
    } else if (action === "drink") {
      this.px(x + 12, y + 2, 8, 12, outline);
      this.px(x + 13, y + 3, 6, 10, isBubu ? "#5AA9E6" : "#FF6B6B");
      this.px(x + 15, y - 3, 2, 5, "#FFFFFF");
    } else if (action === "cook") {
      this.outlinedEllipse(x, y - 28, 8, 5, "#FFFFFF", outline);
      this.px(x - 6, y - 25, 12, 4, "#FFFFFF");
    } else if (action === "mask") {
      this.fillEllipse(x, y - 7, 13, 10, "rgba(255,255,255,0.72)");
    } else if (action === "game") {
      this.px(x - 7, y + 12, 14, 6, "#4A4E69");
      this.px(x - 5, y + 14, 2, 2, "#FF6B6B");
      this.px(x + 3, y + 14, 2, 2, "#6BCB77");
    } else if (action === "music") {
      this.outlinedEllipse(x + 13, y + 8, 5, 4, "#D48C46", outline);
      this.px(x + 15, y - 2, 2, 9, "#7A4B2A");
    }
  }

  drawHeart(x, y) {
    const c = "#FF5D8F";
    this.px(x + 1, y, 2, 1, c);
    this.px(x + 4, y, 2, 1, c);
    this.px(x, y + 1, 7, 2, c);
    this.px(x + 1, y + 3, 5, 1, c);
    this.px(x + 2, y + 4, 3, 1, c);
    this.px(x + 3, y + 5, 1, 1, c);
  }

  draw() {
    const sc = this.scenario;
    this.ctx.imageSmoothingEnabled = false;
    this.drawBackground(sc.bg);
    if (sc.prop) this.drawProp(sc.prop);

    const bubuX = sc.together ? 76 : 56;
    const yierX = sc.together ? 124 : 144;
    const baseY = sc.bg === "bedroom" ? 78 : 84;

    this.drawBear(bubuX, baseY, true, sc.bubu);
    this.drawBear(yierX, baseY, false, sc.yier);

    if (sc.together) {
      const hy = 40 + Math.round(Math.sin(this.frame * 0.12) * 3);
      this.drawHeart(96, hy);
    }

    for (const p of this.particles) {
      p.y -= p.vy;
      if (p.y < 8) {
        p.y = 70;
        p.x = 24 + Math.random() * 152;
      }
      const px = p.x + Math.sin(this.frame * 0.08 + p.phase) * 3;
      this.px(px, p.y, 2, 2, sc.mode === "date" ? "#FF85A1" : "#FFD166");
    }
  }
}
