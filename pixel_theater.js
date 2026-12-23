// Ultra-Crisp 320x200 Pixel Art Dual-Bear Theater Engine (60 Scenarios: 30 Date + 30 Home)
// Features rich, choreography-driven pixel animations for every activity (swings, bumper cars,
// tandem bike, claw machine, dishwashing, cooking, sleeping under breathing quilt, kite, etc.)

export const SCENARIOS = [
  // ======================== 🏡 回家同居：一起互動 (15) ========================
  { id: "h01", mode: "home", bg: "living", title: "一起看電視吃爆米花", anim: "tv_popcorn", dialogue: "布布：「這部律政劇超好看！」一二：「爆米花分你一口，貼貼看～🍿」" },
  { id: "h02", mode: "home", bg: "bedroom", title: "一起蓋棉被睡覺", anim: "sleep_together", dialogue: "布布：「呼嚕嚕…晚安一二…」一二：「晚安布布，明天一起加油～💤」" },
  { id: "h03", mode: "home", bg: "living", title: "沙發抱抱貼貼", anim: "hug_cuddle", dialogue: "布布：「唸書好累，充個電！」一二：「來抱緊緊，給你滿滿能量！💕」" },
  { id: "h04", mode: "home", bg: "study", title: "一起背六法衝司律", anim: "study_pair", dialogue: "布布：「刑法354條是毀損罪！」一二：「沒錯！你記性越來越好了📖」" },
  { id: "h05", mode: "home", bg: "living", title: "一起打電動對決", anim: "gaming_battle", dialogue: "布布：「哈哈我要超車了！」一二：「不准偷放香蕉皮啦！🎮」" },
  { id: "h06", mode: "home", bg: "kitchen", title: "一起煮深夜拉麵", anim: "cook_ramen", dialogue: "布布：「加顆溏心蛋完美！」一二：「好香喔，布布大廚最棒了🍜」" },
  { id: "h07", mode: "home", bg: "living", title: "一起喝珍奶追劇", anim: "drink_toast", dialogue: "布布：「半糖微冰最對味！」一二：「吸管借我喝一口嘛～🧋」" },
  { id: "h08", mode: "home", bg: "bedroom", title: "一起敷面膜保養", anim: "spa_mask", dialogue: "布布：「不能笑，面膜會皺掉！」一二：「哈哈你看起來好像白熊喔😆」" },
  { id: "h09", mode: "home", bg: "living", title: "一起聽音樂搖擺", anim: "dance_music", dialogue: "布布：「這首歌節奏好讚！」一二：「左右搖擺～壓力全飛走！🎵」" },
  { id: "h10", mode: "home", bg: "study", title: "一起整理法典書桌", anim: "tidy_books", dialogue: "布布：「民法放左邊、刑法放右邊！」一二：「書桌變超整齊的✨」" },
  { id: "h11", mode: "home", bg: "living", title: "一起拼千片拼圖", anim: "puzzle_play", dialogue: "布布：「找到最後一塊藍天了！」一二：「耶！我們兩個超有默契🧩」" },
  { id: "h12", mode: "home", bg: "kitchen", title: "一起烤小熊餅乾", anim: "cook_flip", dialogue: "布布：「這個餅乾長得像你！」一二：「那我要把布布餅乾吃掉🍪」" },
  { id: "h13", mode: "home", bg: "balcony", title: "陽台一起看星星", anim: "stargaze", dialogue: "布布：「今晚的星星好亮喔～」一二：「有你在身邊，每天都很幸福✨」" },
  { id: "h14", mode: "home", bg: "living", title: "一起做早安伸展操", anim: "morning_stretch", dialogue: "布布：「一二三四、伸個大懶腰！」一二：「動一動精神都來了💪」" },
  { id: "h15", mode: "home", bg: "bedroom", title: "一起午睡流口水", anim: "sleep_together", dialogue: "布布：「再睡五分鐘就好…」一二：「嗯…五分鐘後再起來背法條💤」" },

  // ======================== 🏡 回家同居：分工日常 (15) ========================
  { id: "h16", mode: "home", bg: "kitchen", title: "布布看書 × 一二洗碗", anim: "study_wash", dialogue: "布布：「謝謝一二幫忙洗碗～」一二：「你專心衝司律，家事交給我🫧」" },
  { id: "h17", mode: "home", bg: "kitchen", title: "一二看書 × 布布煮飯", anim: "cook_study", dialogue: "布布：「晚餐快好囉，先休息一下！」一二：「好香！背完這條就來吃🍳」" },
  { id: "h18", mode: "home", bg: "bedroom", title: "布布滑手機 × 一二吹頭髮", anim: "hairdryer", dialogue: "布布：「一二我幫你吹頭髮吧！」一二：「暖呼呼的好舒服喔～💨」" },
  { id: "h19", mode: "home", bg: "living", title: "布布拖地 × 一二折衣服", anim: "mop_fold", dialogue: "布布：「地板亮晶晶！」一二：「衣服也都折得方方正正囉👕」" },
  { id: "h20", mode: "home", bg: "study", title: "布布泡咖啡 × 一二背法條", anim: "coffee_study", dialogue: "布布：「熱拿鐵來囉，提神一下！」一二：「謝謝布布，這口超續命☕」" },
  { id: "h21", mode: "home", bg: "bedroom", title: "布布賴床 × 一二叫起床", anim: "wakeup_bed", dialogue: "一二：「太陽曬屁股啦快起床！」布布：「唔…再抱一下就起來啦☀️」" },
  { id: "h22", mode: "home", bg: "kitchen", title: "布布寫筆記 × 一二切水果", anim: "study_fruit", dialogue: "一二：「切了甜滋滋草莓給你！」布布：「有草莓陪讀效率翻倍🍓」" },
  { id: "h23", mode: "home", bg: "living", title: "布布彈吉他 × 一二拍手", anim: "guitar_clap", dialogue: "布布：「這首獻給最可愛的一二～」一二：「安可安可！超好聽🎸」" },
  { id: "h24", mode: "home", bg: "balcony", title: "布布澆花 × 一二賞花", anim: "water_plant", dialogue: "布布：「小花喝飽水長高高！」一二：「你看它今天開新花苞了🌱」" },
  { id: "h25", mode: "home", bg: "study", title: "布布刷題 × 一二捶背按摩", anim: "massage_study", dialogue: "一二：「肩膀硬邦邦，幫你按按～」布布：「哇好舒服，滿血復活了💖」" },
  { id: "h26", mode: "home", bg: "living", title: "布布畫畫 × 一二當模特兒", anim: "paint_model", dialogue: "布布：「一二別動，要把腮紅畫圓圓！」一二：「要幫我畫可愛一點喔🎨」" },
  { id: "h27", mode: "home", bg: "living", title: "布布收快遞 × 一二拆包裹", anim: "unbox_parcel", dialogue: "布布：「你的新法典寄到囉！」一二：「耶！還有附贈可愛貼紙📦」" },
  { id: "h28", mode: "home", bg: "kitchen", title: "布布烤吐司 × 一二泡奶茶", anim: "toast_tea", dialogue: "布布：「叮！奶油吐司出爐～」一二：「配上熱奶茶就是滿分早餐🍞」" },
  { id: "h29", mode: "home", bg: "living", title: "布布看球賽 × 一二吃零食", anim: "baseball_tv", dialogue: "布布：「哇全壘打！！」一二：「太精彩了，洋芋片停不下來⚾」" },
  { id: "h30", mode: "home", bg: "living", title: "布布打電動 × 一二旁觀加油", anim: "gaming_cheer", dialogue: "一二：「布布加油！打倒大魔王！」布布：「看我的必殺技！🔥」" },

  // ======================== 💕 外出約會：甜蜜情境 (30) ========================
  { id: "d01", mode: "date", bg: "park", title: "遊樂園並肩盪鞦韆", anim: "swing_set", dialogue: "布布：「一二你看我盪好高！」一二：「等等我，一起飛向天空～🎡」" },
  { id: "d02", mode: "date", bg: "nightpark", title: "摩天輪看璀璨夜景", anim: "ferris_wheel", dialogue: "布布：「升到最高點了耶！」一二：「夜景好美，跟你一起更美✨」" },
  { id: "d03", mode: "date", bg: "park", title: "碰碰車歡樂大戰", anim: "bumper_cars", dialogue: "布布：「哈哈撞到你囉！」一二：「看我華麗大甩尾反擊！🚗」" },
  { id: "d04", mode: "date", bg: "park", title: "搭旋轉木馬轉圈圈", anim: "carousel", dialogue: "布布：「像童話故事一樣！」一二：「快幫我拍一張可愛照片🎠」" },
  { id: "d05", mode: "date", bg: "park", title: "分吃超大棉花糖", anim: "cotton_candy", dialogue: "布布：「黏到鼻頭上了哈哈！」一二：「甜滋滋的像雲朵一樣☁️」" },
  { id: "d06", mode: "date", bg: "nightmarket", title: "夜市大啖豚骨拉麵", anim: "slurp_ramen", dialogue: "布布：「這家湯頭超濃郁！」一二：「叉燒分你一片，乾杯！🍜」" },
  { id: "d07", mode: "date", bg: "nightmarket", title: "夜市夾娃娃大作戰", anim: "claw_machine", dialogue: "布布：「差一點就夾到了！」一二：「布布好厲害，再試一次🧸」" },
  { id: "d08", mode: "date", bg: "nightmarket", title: "夜市一起喝木瓜牛奶", anim: "drink_toast", dialogue: "布布：「冰冰涼涼超順口！」一二：「逛夜市必喝這一杯！🥛」" },
  { id: "d09", mode: "date", bg: "nightmarket", title: "夜市射氣球拿獎品", anim: "balloon_dart", dialogue: "布布：「碰！五發全中！」一二：「哇神射手布布，贏到大玩偶🎯」" },
  { id: "d10", mode: "date", bg: "nightmarket", title: "夜市啃香脆大雞排", anim: "eat_chicken", dialogue: "布布：「剛炸好燙呼呼超脆！」一二：「罪惡但太幸福啦🍗」" },
  { id: "d11", mode: "date", bg: "beach", title: "海邊牽手散步", anim: "beach_walk", dialogue: "布布：「踩在沙灘上軟綿綿的～」一二：「牽緊緊走一整天都不累🏖️」" },
  { id: "d12", mode: "date", bg: "beach", title: "沙灘一起堆大城堡", anim: "sandcastle", dialogue: "布布：「這是布布一二王國！」一二：「海浪別沖走我們的城堡喔🏰」" },
  { id: "d13", mode: "date", bg: "beach", title: "海邊喝冰涼椰子水", anim: "drink_toast", dialogue: "布布：「很有度假的感覺耶！」一二：「考完司律一定要再來海邊🥥」" },
  { id: "d14", mode: "date", bg: "sunset_beach", title: "海邊看橘色夕陽貼貼", anim: "hug_cuddle", dialogue: "布布：「夕陽把海面染成金色了！」一二：「靜靜靠在一起好浪漫🌅」" },
  { id: "d15", mode: "date", bg: "nightbeach", title: "沙灘夏夜放仙女棒", anim: "sparklers", dialogue: "布布：「滋滋滋好漂亮！」一二：「在空中畫一顆大愛心送你🎆」" },
  { id: "d16", mode: "date", bg: "library", title: "圖書館並肩衝司律", anim: "study_pair", dialogue: "布布：「我們一起把這章看完！」一二：「有你陪讀一點都不孤單📚」" },
  { id: "d17", mode: "date", bg: "library", title: "圖書館偷傳加油紙條", anim: "pass_note", dialogue: "布布（紙條）：「等等去吃漢堡？」一二（回傳）：「好！還加薯條🍔」" },
  { id: "d18", mode: "date", bg: "library", title: "圖書館趴桌一起打瞌睡", anim: "desk_nap", dialogue: "布布：「Zzz…民法184…」一二：「Zzz…刑法354…」" },
  { id: "d19", mode: "date", bg: "sakura", title: "櫻花樹下浪漫野餐", anim: "sakura_picnic", dialogue: "布布：「花瓣飄進三明治裡了哈哈！」一二：「春天跟布布野餐最棒了🌸」" },
  { id: "d20", mode: "date", bg: "sakura", title: "公園一起騎協力車", anim: "tandem_bike", dialogue: "布布：「一二！一二！一起踩～」一二：「風吹過來好涼爽喔🚲」" },
  { id: "d21", mode: "date", bg: "park", title: "草地上一起放風箏", anim: "fly_kite", dialogue: "布布：「飛超高的！快看！」一二：「就像我們的分數一樣一路飆高🪁」" },
  { id: "d22", mode: "date", bg: "park", title: "公園長椅餵小鴿子", anim: "feed_pigeons", dialogue: "布布：「咕咕咕～好多小鴿子！」一二：「牠們好像也很喜歡我們耶🕊️」" },
  { id: "d23", mode: "date", bg: "cafe", title: "咖啡廳吃蜂蜜鬆餅", anim: "eat_pancake", dialogue: "布布：「奶油加上蜂蜜太犯規了！」一二：「一口鬆餅一口拿鐵好幸福🥞」" },
  { id: "d24", mode: "date", bg: "cafe", title: "咖啡廳悠閒喝拿鐵", anim: "coffee_study", dialogue: "布布：「拉花是一隻小熊耶！」一二：「捨不得喝掉，先拍一張☕」" },
  { id: "d25", mode: "date", bg: "cinema", title: "電影院看甜蜜愛情片", anim: "cinema_romance", dialogue: "布布：「男女主角好閃喔～」一二：「我們兩個比他們更閃吧💕」" },
  { id: "d26", mode: "date", bg: "cinema", title: "看恐怖片嚇到抱緊緊", anim: "cinema_horror", dialogue: "布布：「嗚哇嚇我一跳！」一二：「別怕別怕，一二保護你！🎬」" },
  { id: "d27", mode: "date", bg: "camp", title: "星空露營烤棉花糖", anim: "camp_roast", dialogue: "布布：「外酥內軟剛剛好！」一二：「營火暖呼呼的好療癒喔⛺」" },
  { id: "d28", mode: "date", bg: "camp", title: "帳篷外看流星許願", anim: "meteor_shower", dialogue: "布布：「流星！快許願！」一二：「希望司律一次上榜，永遠在一起🌠」" },
  { id: "d29", mode: "date", bg: "rain", title: "雨中共撐一把小藍傘", anim: "rain_umbrella", dialogue: "布布：「靠過來一點別淋濕了！」一二：「下雨天能共撐傘也好甜☔」" },
  { id: "d30", mode: "date", bg: "library", title: "書店一起挑新六法", anim: "tidy_books", dialogue: "布布：「這本字體好清楚喔！」一二：「買情侶款六法一起寫滿筆記📕」" },
];

export class PixelTheater {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.W = 320;
    this.H = 200;
    canvas.width = this.W;
    canvas.height = this.H;
    this.scenario = SCENARIOS[0];
    this.frame = 0;
    this.rafId = null;
    this.particles = [];

    this.bubuImg = new Image();
    this.bubuImg.src = "assets/pixel_bubu.png";
    this.yierImg = new Image();
    this.yierImg.src = "assets/pixel_yier.png";
  }

  setScenario(scenario) {
    this.scenario = scenario || SCENARIOS[0];
    this.frame = 0;
    this.particles = [];
    for (let i = 0; i < 10; i++) {
      this.particles.push({
        x: 24 + Math.random() * 272,
        y: 20 + Math.random() * 100,
        vy: 0.2 + Math.random() * 0.25,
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

  // ---------- Pixel Drawing Primitives ----------
  px(x, y, w, h, color) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // Crisp pixel-art Bresenham line
  line(x0, y0, x1, y1, color, thickness = 2) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    this.ctx.fillStyle = color;
    while (true) {
      this.ctx.fillRect(x0 - Math.floor(thickness / 2), y0 - Math.floor(thickness / 2), thickness, thickness);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x0 += sx; }
      if (e2 < dx) { err += dx; y0 += sy; }
    }
  }

  fillEllipse(cx, cy, rx, ry, color) {
    this.ctx.fillStyle = color;
    const y0 = Math.floor(cy - ry);
    const y1 = Math.ceil(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / ry;
      if (dy * dy > 1) continue;
      const span = Math.floor(rx * Math.sqrt(1 - dy * dy));
      this.ctx.fillRect(Math.round(cx - span), y, span * 2 + 1, 1);
    }
  }

  outlinedEllipse(cx, cy, rx, ry, fill, outline = "#4A2B22") {
    this.fillEllipse(cx, cy, rx + 2, ry + 2, outline);
    this.fillEllipse(cx, cy, rx, ry, fill);
  }

  drawHeart(x, y, scale = 1, color = "#FF5D8F") {
    const s = scale;
    this.px(x + 1 * s, y, 2 * s, 1 * s, color);
    this.px(x + 4 * s, y, 2 * s, 1 * s, color);
    this.px(x, y + 1 * s, 7 * s, 2 * s, color);
    this.px(x + 1 * s, y + 3 * s, 5 * s, 1 * s, color);
    this.px(x + 2 * s, y + 4 * s, 3 * s, 1 * s, color);
    this.px(x + 3 * s, y + 5 * s, 1 * s, 1 * s, color);
  }

  drawNote(x, y, color = "#FF7597") {
    this.px(x, y + 6, 4, 3, color);
    this.px(x + 3, y, 2, 8, color);
    this.px(x + 3, y, 6, 2, color);
    this.px(x + 7, y + 2, 2, 3, color);
  }

  drawZ(x, y, size = 1, color = "#8B7CC8") {
    const s = size;
    this.px(x, y, 5 * s, 1 * s, color);
    this.px(x + 3 * s, y + 1 * s, 1 * s, 1 * s, color);
    this.px(x + 2 * s, y + 2 * s, 1 * s, 1 * s, color);
    this.px(x + 1 * s, y + 3 * s, 1 * s, 1 * s, color);
    this.px(x, y + 4 * s, 5 * s, 1 * s, color);
  }

  drawStarburst(cx, cy, r, color = "#FFD166") {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      this.line(cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, color, 2);
    }
    this.fillEllipse(cx, cy, Math.max(2, r * 0.35), Math.max(2, r * 0.35), "#FFFFFF");
  }

  // Transform-capable bear sprite renderer (supports rotation, scale, flip, sleep, blink, chew, props)
  drawBear(opts) {
    const {
      cx,
      cy, // center of bear
      isBubu = true,
      scale = 1,
      angle = 0,
      flipX = false,
      squashX = 1,
      squashY = 1,
      sleep = false,
      chew = false,
      glasses = false,
      mask = false,
      chefHat = false,
      shadowY = null,
    } = opts;

    const img = isBubu ? this.bubuImg : this.yierImg;
    const fur = isBubu ? "#D6A184" : "#FFFFFF";
    const outline = "#4A2B22";
    const w = 53;
    const h = 72;

    if (shadowY !== null) {
      this.fillEllipse(cx, shadowY, 20 * scale, 5 * scale, "rgba(110, 82, 74, 0.28)");
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    if (angle) ctx.rotate(angle);
    ctx.scale((flipX ? -1 : 1) * scale * squashX, scale * squashY);
    ctx.imageSmoothingEnabled = false;

    const x = -w / 2;
    const y = -h / 2;

    if (img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, Math.round(x), Math.round(y), w, h);
    }

    const blink = (this.frame % 120) > 114;
    if (sleep || blink) {
      this.px(x + 12, y + 26, 9, 8, fur);
      this.px(x + 32, y + 26, 9, 8, fur);
      this.px(x + 13, y + 30, 7, 2, outline);
      this.px(x + 33, y + 30, 7, 2, outline);
    }

    if (sleep) {
      const bSize = 3.5 + Math.sin(this.frame * 0.1) * 1.5;
      this.outlinedEllipse(x + 34, y + 36, bSize, bSize, "#C8EEFF", "#7BB8E0");
    }

    if (chew && this.frame % 16 < 8) {
      this.outlinedEllipse(0, y + 34, 4, 4, "#FF758F", outline);
    }

    if (glasses) {
      this.outlinedEllipse(x + 16, y + 30, 6, 6, "rgba(255,255,255,0.22)", outline);
      this.outlinedEllipse(x + 37, y + 30, 6, 6, "rgba(255,255,255,0.22)", outline);
      this.px(x + 22, y + 30, 9, 2, outline);
    }

    if (mask) {
      this.fillEllipse(0, y + 30, 18, 13, "rgba(255,255,255,0.75)");
      this.px(x + 14, y + 29, 5, 3, fur);
      this.px(x + 34, y + 29, 5, 3, fur);
    }

    if (chefHat) {
      this.outlinedEllipse(0, y - 4, 13, 8, "#FFFFFF", outline);
      this.px(-10, y + 1, 20, 6, "#FFFFFF");
    }

    ctx.restore();
  }

  // ---------- Backgrounds ----------
  drawBackground(bg, scrollX = 0) {
    const W = this.W;
    const H = this.H;
    const t = this.frame;

    if (bg === "living" || bg === "study" || bg === "kitchen" || bg === "cafe") {
      const wall = bg === "kitchen" ? "#FFF4E4" : bg === "cafe" ? "#F8E8D6" : "#FFF7EC";
      const floor = bg === "kitchen" ? "#EAD7C5" : "#E8C9AA";
      this.px(0, 0, W, 132, wall);
      for (let x = 0; x < W; x += 18) {
        this.px(x, 0, 3, 132, "rgba(215, 180, 150, 0.14)");
      }
      this.px(0, 132, W, H - 132, floor);
      this.px(0, 130, W, 3, "#C9A584");
      // Window
      this.px(22, 16, 56, 44, "#C9EEFF");
      this.px(22, 16, 56, 3, "#B88E6E");
      this.px(22, 57, 56, 3, "#B88E6E");
      this.px(22, 16, 3, 44, "#B88E6E");
      this.px(75, 16, 3, 44, "#B88E6E");
      this.px(49, 16, 3, 44, "#B88E6E");
      this.px(22, 37, 56, 3, "#B88E6E");
      this.px(18, 14, 11, 50, "#FFE0E8");
      this.px(71, 14, 11, 50, "#FFE0E8");
      this.fillEllipse(160, 168, 108, 22, "#FFE3EC");
      this.fillEllipse(160, 168, 98, 16, "#FFF0F5");
    } else if (bg === "bedroom") {
      this.px(0, 0, W, 128, "#ECE7FB");
      this.px(0, 128, W, H - 128, "#DBD0EC");
      this.px(236, 16, 54, 42, "#3B396B");
      this.px(236, 16, 54, 3, "#B5A5D6");
      this.px(236, 55, 54, 3, "#B5A5D6");
      this.fillEllipse(264, 34, 8, 8, "#FFE88A");
      this.fillEllipse(268, 32, 7, 7, "#3B396B");
      // Bed headboard & mattress
      this.px(42, 100, 236, 86, "#FFF8EA");
      this.px(42, 90, 236, 12, "#C7B4E3");
      this.px(42, 90, 236, 3, "#9F89C2");
      this.outlinedEllipse(112, 112, 36, 12, "#FFFFFF", "#B8A5D4");
      this.outlinedEllipse(208, 112, 36, 12, "#FFFFFF", "#B8A5D4");
    } else if (bg === "balcony" || bg === "camp" || bg === "nightmarket" || bg === "cinema" || bg === "nightpark" || bg === "nightbeach") {
      this.px(0, 0, W, 132, bg === "cinema" ? "#201D33" : "#242B54");
      if (bg === "nightbeach") {
        this.px(0, 96, W, 38, "#29467A");
        this.px(0, 134, W, H - 134, "#D6BFA0");
      } else {
        this.px(0, 132, W, H - 132, bg === "camp" ? "#345942" : "#404463");
      }
      if (bg !== "cinema") {
        for (let i = 0; i < 22; i++) {
          const sx = (i * 31 + 11) % (W - 12);
          const sy = (i * 19 + 8) % 86;
          const bright = (t + i * 7) % 44 < 26;
          this.px(sx, sy, bright ? 3 : 2, bright ? 3 : 2, bright ? "#FFF3B0" : "#9BA8D9");
        }
      }
      if (bg === "nightmarket") {
        this.px(0, 16, W, 2, "#4A2B22");
        for (let x = 22; x < W; x += 46) {
          this.outlinedEllipse(x, 26, 9, 11, "#FF6B6B", "#4A2B22");
          this.px(x - 3, 23, 6, 6, "#FFD93D");
        }
      }
      if (bg === "balcony") {
        // Balcony railing
        this.px(0, 118, W, 4, "#9EA7C9");
        for (let x = 12; x < W; x += 24) {
          this.px(x, 122, 4, 24, "#8891B5");
        }
      }
    } else if (bg === "beach" || bg === "sunset_beach") {
      const skyTop = bg === "sunset_beach" ? "#FF9E7D" : "#9DE4FF";
      const sea = bg === "sunset_beach" ? "#FFBE88" : "#72C0FF";
      this.px(0, 0, W, 62, skyTop);
      this.px(0, 62, W, 52, sea);
      this.px(0, 114, W, 36, "#FFE3B3");
      this.px(0, 150, W, H - 150, "#EFEAE6");
      this.px(0, 148, W, 3, "#D2C5BE");
      this.fillEllipse(bg === "sunset_beach" ? 160 : 262, bg === "sunset_beach" ? 56 : 30, 18, 18, bg === "sunset_beach" ? "#FFE066" : "#FFF1A8");
      const wx = ((t >> 2) + scrollX) % 40;
      for (let x = -40; x < W + 40; x += 68) {
        this.px(x - wx, 84, 34, 3, bg === "sunset_beach" ? "#FFF3B0" : "#B5E6FF");
        this.px(x + 22 - wx, 98, 28, 3, bg === "sunset_beach" ? "#FFD6A5" : "#B5E6FF");
      }
    } else if (bg === "sakura" || bg === "park" || bg === "library") {
      this.px(0, 0, W, 126, bg === "library" ? "#F7EFE5" : "#BDEAFF");
      this.px(0, 126, W, H - 126, bg === "library" ? "#E0C8AE" : "#A6DF96");
      if (bg === "park" || bg === "sakura") {
        // Drifting clouds
        const cx1 = (W - ((t * 0.25 + scrollX * 0.5) % (W + 80))) + 20;
        const cx2 = (W - ((t * 0.18 + 160 + scrollX * 0.5) % (W + 80))) + 20;
        this.fillEllipse(cx1, 28, 22, 9, "#FFFFFF");
        this.fillEllipse(cx1 + 14, 26, 14, 8, "#FFFFFF");
        this.fillEllipse(cx2, 42, 18, 7, "#FFFFFF");
      }
      if (bg === "sakura") {
        for (let i = 0; i < 3; i++) {
          const tx = ((i * 140 - scrollX) % 420 + 420) % 420 - 50;
          this.px(tx + 20, 48, 14, 80, "#8D6346");
          this.fillEllipse(tx + 27, 36, 42, 24, "#FFB7CE");
          this.fillEllipse(tx + 12, 46, 26, 16, "#FFC8DA");
        }
        for (let i = 0; i < 14; i++) {
          const px = ((i * 33 - t * 0.9) % W + W) % W;
          const py = (i * 23 + t * 0.6) % 180;
          this.px(px, py, 4, 3, "#FF9EBB");
        }
      }
      if (bg === "library") {
        for (let x = 16; x < W - 24; x += 72) {
          this.px(x, 16, 56, 92, "#B68964");
          this.px(x + 4, 22, 48, 16, "#E07A5F");
          this.px(x + 4, 46, 48, 16, "#81B29A");
          this.px(x + 4, 70, 48, 16, "#F2CC8F");
        }
      }
    } else if (bg === "rain") {
      this.px(0, 0, W, 128, "#8FA6BF");
      this.px(0, 128, W, H - 128, "#6E859E");
    }
  }

  // ---------- Complex Choreography Renderers ----------
  draw() {
    const sc = this.scenario;
    const t = this.frame;
    const anim = sc.anim || "hug_cuddle";
    this.ctx.imageSmoothingEnabled = false;

    // 1. REAL SWING SET (Pendulum arcs, rotating bears, wooden seats & wind!)
    if (anim === "swing_set") {
      this.drawBackground(sc.bg);
      // Wooden A-frame structure
      this.line(30, 180, 56, 20, "#8B5A3C", 6);
      this.line(290, 180, 264, 20, "#8B5A3C", 6);
      this.px(44, 18, 232, 8, "#75482E");
      this.px(44, 20, 232, 3, "#A36D4B");

      const drawOneSwing = (anchorX, phase, isBubu) => {
        const ang = Math.sin(t * 0.065 + phase) * 0.44;
        const ropeLen = 104;
        const seatX = anchorX + Math.sin(ang) * ropeLen;
        const seatY = 26 + Math.cos(ang) * ropeLen;
        const scale = 0.78 + Math.sin(t * 0.065 + phase) * 0.06;

        // Ground shadow shifting with swing
        this.fillEllipse(seatX, 174, 20 * scale, 5, "rgba(70,100,60,0.28)");
        // Back rope
        this.line(anchorX - 14, 26, seatX - 14, seatY + 12, "#D4B483", 2);
        // Bear riding the swing with tilt!
        this.drawBear({
          cx: seatX,
          cy: seatY - 12,
          isBubu,
          scale,
          angle: -ang * 0.75,
        });
        // Wooden seat board
        this.px(seatX - 20, seatY + 14, 40, 6, "#5C3A21");
        this.px(seatX - 18, seatY + 15, 36, 3, "#A66E45");
        // Front rope
        this.line(anchorX + 14, 26, seatX + 14, seatY + 12, "#E8CCA0", 2);
      };

      drawOneSwing(114, 0, true);
      drawOneSwing(206, 1.35, false);
      this.drawHeart(153, 46 + Math.sin(t * 0.1) * 4, 2);
      return;
    }

    // 2. FERRIS WHEEL NIGHT DATE
    if (anim === "ferris_wheel") {
      this.drawBackground("nightpark");
      const wx = 160, wy = 78, R = 64;
      // Support legs
      this.line(wx - 34, 150, wx, wy, "#8D99AE", 4);
      this.line(wx + 34, 150, wx, wy, "#8D99AE", 4);
      // Spinning rim & gondolas
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.015;
        const gx = wx + Math.cos(a) * R;
        const gy = wy + Math.sin(a) * R;
        this.line(wx, wy, gx, gy, "#CBD5E1", 2);
        const col = i % 2 === 0 ? "#FF85A1" : "#FFD166";
        this.px(gx - 6, gy - 2, 12, 10, col);
        this.px(gx - 4, gy, 8, 4, "#FFF8E7");
      }
      this.outlinedEllipse(wx, wy, 7, 7, "#FFE066", "#4A2B22");

      // Foreground cozy cabin with Bubu & Yier gently swaying
      const sway = Math.sin(t * 0.05) * 4;
      this.px(88 + sway, 98, 144, 86, "rgba(255,245,250,0.92)");
      this.px(88 + sway, 98, 144, 8, "#FF7597");
      this.px(88 + sway, 98, 6, 86, "#FF7597");
      this.px(226 + sway, 98, 6, 86, "#FF7597");
      this.drawBear({ cx: 138 + sway, cy: 148, isBubu: true, scale: 0.88, angle: 0.06 });
      this.drawBear({ cx: 182 + sway, cy: 148, isBubu: false, scale: 0.88, angle: -0.06 });
      this.px(88 + sway, 174, 144, 14, "#FF7597");
      this.drawHeart(153 + sway, 106 + Math.sin(t * 0.12) * 3, 2);
      return;
    }

    // 3. BUMPER CARS COLLISION BATTLE
    if (anim === "bumper_cars") {
      this.drawBackground("park");
      this.px(0, 122, this.W, 78, "#94A3B8");
      this.px(0, 122, this.W, 4, "#64748B");
      // Cycle: approach -> BONK -> bounce back
      const cycle = (t % 90) / 90;
      let dist;
      let bonk = false;
      if (cycle < 0.45) {
        dist = 78 - (cycle / 0.45) * 46;
      } else if (cycle < 0.58) {
        dist = 32;
        bonk = true;
      } else {
        dist = 32 + ((cycle - 0.58) / 0.42) * 46;
      }
      const bx = 160 - dist;
      const yx = 160 + dist;
      const shake = bonk ? ((t % 4 < 2) ? -3 : 3) : 0;

      // Bubu car (red)
      this.drawBear({ cx: bx + shake, cy: 126, isBubu: true, scale: 0.78, angle: bonk ? -0.15 : 0.05 });
      this.outlinedEllipse(bx + shake, 156, 30, 14, "#FF6B6B", "#4A2B22");
      this.px(bx - 32 + shake, 160, 64, 8, "#334155");
      // Yier car (sky blue)
      this.drawBear({ cx: yx - shake, cy: 126, isBubu: false, scale: 0.78, angle: bonk ? 0.15 : -0.05 });
      this.outlinedEllipse(yx - shake, 156, 30, 14, "#4EA8DE", "#4A2B22");
      this.px(yx - 32 - shake, 160, 64, 8, "#334155");

      if (bonk) {
        this.drawStarburst(160, 146, 18, "#FFE066");
      }
      return;
    }

    // 4. CAROUSEL
    if (anim === "carousel") {
      this.drawBackground("park");
      // Striped canopy roof
      for (let i = 0; i < 8; i++) {
        this.px(i * 40, 0, 40, 26, i % 2 === 0 ? "#FF85A1" : "#FFF3B0");
      }
      this.px(0, 26, this.W, 4, "#E09F3E");
      const upB = Math.sin(t * 0.08) * 14;
      const upY = Math.sin(t * 0.08 + Math.PI) * 14;

      // Golden poles
      this.px(110, 30, 6, 150, "#FFD166");
      this.px(204, 30, 6, 150, "#FFD166");
      // Wooden platform
      this.px(24, 174, 272, 16, "#E09F3E");

      this.drawBear({ cx: 113, cy: 116 + upB, isBubu: true, scale: 0.85 });
      this.outlinedEllipse(113, 146 + upB, 22, 10, "#FFFFFF", "#4A2B22");

      this.drawBear({ cx: 207, cy: 116 + upY, isBubu: false, scale: 0.85 });
      this.outlinedEllipse(207, 146 + upY, 22, 10, "#FFE0E8", "#4A2B22");

      this.drawNote(154, 48 + Math.sin(t * 0.1) * 6, "#FF5D8F");
      return;
    }

    // 5. TANDEM BICYCLE RIDING
    if (anim === "tandem_bike") {
      this.drawBackground("sakura", t * 2);
      // Scrolling path
      this.px(0, 154, this.W, 34, "#F5DFC2");
      for (let x = -((t * 3) % 40); x < this.W; x += 40) {
        this.px(x, 170, 16, 3, "#DEC19B");
      }
      const bounce = Math.sin(t * 0.3) * 2;
      // Spinning wheels
      const drawWheel = (wx, wy) => {
        this.outlinedEllipse(wx, wy, 17, 17, "#4A2B22", "#4A2B22");
        this.fillEllipse(wx, wy, 13, 13, "#F5DFC2");
        for (let k = 0; k < 4; k++) {
          const a = t * 0.25 + (k * Math.PI) / 2;
          this.line(wx, wy, wx + Math.cos(a) * 12, wy + Math.sin(a) * 12, "#8D99AE", 2);
        }
        this.fillEllipse(wx, wy, 3, 3, "#4A2B22");
      };
      drawWheel(104, 160);
      drawWheel(222, 160);
      // Frame
      this.line(104, 160, 144, 140 + bounce, "#FF7597", 4);
      this.line(144, 140 + bounce, 222, 160, "#FF7597", 4);
      this.line(124, 130 + bounce, 204, 130 + bounce, "#FF7597", 4);
      this.line(212, 118 + bounce, 222, 160, "#FF7597", 4);
      this.px(206, 116 + bounce, 14, 4, "#4A2B22");
      // Bears riding!
      this.drawBear({ cx: 132, cy: 112 + bounce, isBubu: false, scale: 0.8, angle: 0.05 });
      this.drawBear({ cx: 192, cy: 112 + bounce, isBubu: true, scale: 0.8, angle: 0.08 });
      return;
    }

    // 6. FLYING A KITE
    if (anim === "fly_kite") {
      this.drawBackground("park");
      const kx = 212 + Math.sin(t * 0.05) * 34;
      const ky = 44 + Math.cos(t * 0.08) * 16;
      // String from Bubu's paw to kite
      this.line(118, 138, kx, ky + 10, "#FFFFFF", 2);
      // Diamond kite
      this.px(kx - 10, ky - 10, 20, 20, "#FF6B6B");
      this.px(kx - 10, ky - 10, 10, 10, "#FFD166");
      this.px(kx, ky, 10, 10, "#4EA8DE");
      // Fluttering tail
      for (let i = 1; i <= 5; i++) {
        this.px(kx - i * 6, ky + 10 + i * 5 + Math.sin(t * 0.2 + i) * 3, 4, 4, i % 2 === 0 ? "#FFD166" : "#FF85A1");
      }
      this.drawBear({ cx: 102, cy: 142 + Math.sin(t * 0.15) * 3, isBubu: true, scale: 0.9, shadowY: 178 });
      this.drawBear({ cx: 164, cy: 142 - Math.abs(Math.sin(t * 0.2)) * 8, isBubu: false, scale: 0.9, shadowY: 178 });
      return;
    }

    // 7. CLAW MACHINE AT NIGHT MARKET
    if (anim === "claw_machine") {
      this.drawBackground("nightmarket");
      // Machine cabinet
      this.px(110, 42, 100, 144, "#FF85A1");
      this.px(116, 56, 88, 86, "#E0F4FF");
      this.px(110, 42, 100, 14, "#FF5D8F");
      // Plushies inside
      this.outlinedEllipse(136, 130, 11, 9, "#FFD166", "#4A2B22");
      this.outlinedEllipse(162, 132, 12, 10, "#C7B4E3", "#4A2B22");
      this.outlinedEllipse(186, 130, 11, 9, "#98F5E1", "#4A2B22");

      // Claw cycle: move right -> drop -> lift plushie -> return
      const c = t % 120;
      let clawX = 160;
      let clawY = 66;
      let hasPlush = false;
      if (c < 35) {
        clawX = 132 + (c / 35) * 30;
      } else if (c < 60) {
        clawX = 162;
        clawY = 66 + ((c - 35) / 25) * 54;
      } else if (c < 90) {
        clawX = 162;
        clawY = 120 - ((c - 60) / 30) * 54;
        hasPlush = true;
      } else {
        clawX = 162 - ((c - 90) / 30) * 30;
        hasPlush = c < 110;
      }
      this.line(clawX, 56, clawX, clawY, "#64748B", 2);
      this.line(clawX, clawY, clawX - 8, clawY + 10, "#475569", 2);
      this.line(clawX, clawY, clawX + 8, clawY + 10, "#475569", 2);
      if (hasPlush) {
        this.outlinedEllipse(clawX, clawY + 12, 10, 8, "#FF9EBB", "#4A2B22");
      }

      // Bubu playing + Yier cheering
      this.drawBear({ cx: 76, cy: 142, isBubu: true, scale: 0.9, shadowY: 178 });
      this.drawBear({ cx: 244, cy: 142 - Math.abs(Math.sin(t * 0.22)) * 8, isBubu: false, scale: 0.9, shadowY: 178 });
      return;
    }

    // 8. NIGHT MARKET BALLOON DART
    if (anim === "balloon_dart") {
      this.drawBackground("nightmarket");
      this.px(210, 46, 92, 114, "#FFF3D6");
      this.px(210, 46, 92, 6, "#E07A5F");
      const cycle = t % 75;
      const popped = cycle > 42 && cycle < 68;
      const balloons = [
        [232, 74, "#FF6B6B"], [258, 74, "#4EA8DE"], [282, 74, "#FFD166"],
        [232, 112, "#80ED99"], [258, 112, "#FF85A1"], [282, 112, "#C77DFF"],
      ];
      balloons.forEach(([bx, by, col], idx) => {
        if (idx === 4 && popped) {
          if (cycle < 52) this.drawStarburst(bx, by, 14, "#FF85A1");
          return;
        }
        this.outlinedEllipse(bx, by + Math.sin(t * 0.1 + idx) * 2, 10, 12, col, "#4A2B22");
      });
      // Flying dart
      if (cycle >= 15 && cycle <= 42) {
        const p = (cycle - 15) / 27;
        const dx = 112 + p * 146;
        const dy = 128 - Math.sin(p * Math.PI) * 28 - p * 16;
        this.line(dx - 10, dy, dx + 4, dy, "#4A2B22", 3);
        this.px(dx - 12, dy - 3, 5, 6, "#FF5D8F");
      }
      this.drawBear({ cx: 92, cy: 142, isBubu: true, scale: 0.9, shadowY: 178 });
      this.drawBear({ cx: 152, cy: 142 - (popped ? Math.abs(Math.sin(t * 0.3)) * 10 : 0), isBubu: false, scale: 0.9, shadowY: 178 });
      return;
    }

    // 9. STUDYING & DISHWASHING SPLIT CHORE (h16)
    if (anim === "study_wash") {
      this.drawBackground("kitchen");
      // Left: Bubu studying at desk with flipping book pages
      this.px(22, 148, 114, 10, "#B68055");
      this.drawBear({ cx: 78, cy: 124, isBubu: true, scale: 0.92, glasses: true });
      this.px(56, 138, 44, 14, "#E05A5A");
      this.px(77, 138, 3, 14, "#FFF8E7");
      if (t % 70 < 12) this.px(78, 134, 16, 12, "#FFFDF5"); // flipping page
      if (t % 90 > 65) this.outlinedEllipse(78, 72, 7, 7, "#FFE066", "#4A2B22"); // eureka bulb

      // Right: Yier scrubbing dishes at sink with bubbles!
      this.px(196, 134, 96, 44, "#D9E4EC");
      this.px(204, 126, 80, 10, "#9FD8FF");
      this.drawBear({ cx: 244, cy: 112 + Math.sin(t * 0.25) * 2, isBubu: false, scale: 0.92, angle: Math.sin(t * 0.25) * 0.06 });
      // Scrubbing plate
      const plateX = 244 + Math.sin(t * 0.35) * 10;
      this.outlinedEllipse(plateX, 132, 12, 8, "#FFFFFF", "#94A3B8");
      // Rising soap bubbles
      for (let i = 0; i < 5; i++) {
        const by = 122 - ((t * 0.8 + i * 16) % 72);
        const bx = 224 + i * 11 + Math.sin(t * 0.1 + i) * 4;
        this.outlinedEllipse(bx, by, 4 + (i % 2), 4 + (i % 2), "rgba(255,255,255,0.7)", "#7DD3FC");
      }
      return;
    }

    // 10. COOKING / FLIPPING FOOD / TOASTER
    if (anim === "cook_ramen" || anim === "cook_study" || anim === "cook_flip" || anim === "toast_tea" || anim === "study_fruit") {
      this.drawBackground("kitchen");
      this.px(24, 134, 118, 46, "#EAD7C5");
      this.px(32, 122, 62, 12, "#5C4742");
      // Tossing food arc in pan!
      const toss = Math.abs(Math.sin(t * 0.12));
      const fy = 114 - toss * 34;
      const foodCol = anim === "study_fruit" ? "#FF5D8F" : "#FFD166";
      this.outlinedEllipse(63, fy, 11, 7, foodCol, "#8B5A3C");
      // Steam
      const st = (t >> 2) % 16;
      this.px(52, 100 - st, 3, 8, "#FFFFFF");
      this.px(74, 96 - st, 3, 8, "#FFFFFF");

      const bubuStudies = anim === "study_fruit";
      const yierStudies = anim === "cook_study";
      this.drawBear({ cx: 98, cy: 122, isBubu: true, scale: 0.92, chefHat: !bubuStudies, glasses: bubuStudies, shadowY: 176 });
      this.drawBear({ cx: 222, cy: 128, isBubu: false, scale: 0.92, chefHat: anim === "cook_flip" || anim === "study_fruit", glasses: yierStudies, chew: anim === "cook_ramen", shadowY: 176 });
      if (yierStudies) {
        this.px(196, 148, 52, 14, "#4A8FE7");
      }
      return;
    }

    // 11. SLEEPING TOGETHER UNDER BREATHING QUILT / WAKE UP BED
    if (anim === "sleep_together" || anim === "wakeup_bed" || anim === "spa_mask") {
      this.drawBackground("bedroom");
      const breathe = Math.sin(t * 0.06) * 2.5;
      if (anim === "wakeup_bed") {
        // Bubu sleeping deeply under quilt; Yier jumping next to bed!
        this.drawBear({ cx: 116, cy: 126 + breathe, isBubu: true, scale: 0.92, sleep: true });
        this.px(44, 138 + breathe * 0.6, 138, 48, "#FFE399");
        this.px(44, 138 + breathe * 0.6, 138, 5, "#FFF5D6");
        this.drawBear({ cx: 224, cy: 126 - Math.abs(Math.sin(t * 0.24)) * 14, isBubu: false, scale: 0.92, angle: Math.sin(t * 0.24) * 0.1 });
        // Pulsing exclamation marks!
        if (t % 24 < 16) {
          this.px(184, 78, 4, 14, "#FF5D8F");
          this.px(184, 96, 4, 4, "#FF5D8F");
        }
        this.drawZ(134, 76 - ((t * 0.4) % 28), 2);
      } else {
        this.drawBear({ cx: 122, cy: 124 + breathe, isBubu: true, scale: 0.94, sleep: anim === "sleep_together", mask: anim === "spa_mask" });
        this.drawBear({ cx: 198, cy: 124 + breathe, isBubu: false, scale: 0.94, sleep: anim === "sleep_together", mask: anim === "spa_mask" });
        // Breathing blanket
        this.px(44, 138 + breathe * 0.6, 232, 48, "#FFE399");
        this.px(44, 138 + breathe * 0.6, 232, 6, "#FFF5D6");
        if (anim === "sleep_together") {
          this.drawZ(138, 76 - ((t * 0.4) % 30), 2);
          this.drawZ(216, 68 - (((t * 0.4) + 14) % 30), 2);
        } else {
          this.drawHeart(153, 62 + Math.sin(t * 0.1) * 4, 2);
        }
      }
      return;
    }

    // 12. TV / CINEMA / GAMING / BASEBALL / HORROR
    if (anim === "tv_popcorn" || anim === "gaming_battle" || anim === "gaming_cheer" || anim === "baseball_tv" || anim === "cinema_romance" || anim === "cinema_horror") {
      this.drawBackground(sc.bg);
      // Animated TV / Cinema Screen
      const sx = 98, sy = 20, sw = 124, sh = 66;
      this.px(sx - 4, sy - 4, sw + 8, sh + 8, "#3B3547");
      const scrBg = anim === "cinema_horror" ? (t % 20 < 10 ? "#1F2937" : "#2D3A4B") : anim === "baseball_tv" ? "#4CAF50" : "#B8EEFF";
      this.px(sx, sy, sw, sh, scrBg);

      if (anim === "cinema_horror") {
        // Spooky pixel ghost floating across screen!
        const gx = sx + 22 + ((t * 1.4) % 80);
        const gy = sy + 28 + Math.sin(t * 0.15) * 8;
        this.outlinedEllipse(gx, gy, 11, 13, "#E2E8F0", "#334155");
        this.px(gx - 4, gy - 2, 3, 3, "#111827");
        this.px(gx + 2, gy - 2, 3, 3, "#111827");
      } else if (anim === "baseball_tv") {
        // Flying baseball arc!
        const p = (t % 45) / 45;
        this.fillEllipse(sx + 14 + p * 96, sy + 52 - Math.sin(p * Math.PI) * 38, 5, 5, "#FFFFFF");
        if (p > 0.75) this.drawStarburst(sx + 96, sy + 20, 12, "#FFE066");
      } else if (anim === "gaming_battle" || anim === "gaming_cheer") {
        // Two pixel racers zooming on screen
        this.px(sx + 16 + ((t * 2) % 86), sy + 24, 16, 10, "#FF6B6B");
        this.px(sx + 24 + ((t * 2.3) % 80), sy + 44, 16, 10, "#4EA8DE");
      } else {
        // Romance / Law drama hearts on screen
        this.drawHeart(sx + 52, sy + 22 + Math.sin(t * 0.15) * 4, 3, "#FF5D8F");
      }

      // Bears reacting!
      const isHorror = anim === "cinema_horror";
      const shiver = isHorror ? ((t % 4 < 2) ? -2 : 2) : 0;
      const dist = isHorror ? 22 : 34;
      const lean = anim === "gaming_battle" ? Math.sin(t * 0.3) * 0.12 : 0;

      this.drawBear({ cx: 160 - dist + shiver, cy: 142, isBubu: true, scale: 0.92, angle: isHorror ? 0.12 : lean, chew: anim === "tv_popcorn", shadowY: 180 });
      this.drawBear({ cx: 160 + dist - shiver, cy: 142, isBubu: false, scale: 0.92, angle: isHorror ? -0.12 : -lean, chew: anim === "tv_popcorn" || anim === "baseball_tv", shadowY: 180 });

      if (anim === "tv_popcorn") {
        // Popcorn bucket with jumping popcorn kernels!
        this.px(148, 152, 24, 24, "#FF6B6B");
        this.px(154, 152, 4, 24, "#FFFFFF");
        this.px(164, 152, 4, 24, "#FFFFFF");
        const popY = 148 - Math.abs(Math.sin(t * 0.18)) * 18;
        this.fillEllipse(160 + Math.sin(t * 0.2) * 8, popY, 4, 4, "#FFF3B0");
      }
      return;
    }

    // 13. SLURP RAMEN / EAT CHICKEN / COTTON CANDY / PANCAKE / PICNIC
    if (anim === "slurp_ramen" || anim === "eat_chicken" || anim === "cotton_candy" || anim === "eat_pancake" || anim === "sakura_picnic") {
      this.drawBackground(sc.bg);
      const lift = Math.abs(Math.sin(t * 0.14));
      this.drawBear({ cx: 112, cy: 132, isBubu: true, scale: 0.92, chew: true, squashY: 1 + lift * 0.04, shadowY: 174 });
      this.drawBear({ cx: 208, cy: 132, isBubu: false, scale: 0.92, chew: true, squashY: 1 + (1 - lift) * 0.04, shadowY: 174 });

      if (anim === "slurp_ramen") {
        this.outlinedEllipse(160, 156, 28, 14, "#FF6B6B", "#4A2B22");
        this.fillEllipse(160, 150, 24, 7, "#FFE082");
        // Animated noodles lifting up & down!
        const ny = 148 - lift * 24;
        this.px(152, ny, 3, 148 - ny, "#FFD166");
        this.px(158, ny + 2, 3, 146 - ny, "#FFD166");
        this.px(164, ny, 3, 148 - ny, "#FFD166");
        this.line(136, ny - 4, 174, ny, "#7A4B2A", 3);
      } else if (anim === "cotton_candy") {
        this.px(158, 148, 4, 30, "#FFFFFF");
        this.outlinedEllipse(160, 128, 22 - lift * 2, 18 - lift * 2, "#FFC8DD", "#FF8FAB");
        this.fillEllipse(152, 122, 10, 9, "#BDE0FE");
      } else {
        this.outlinedEllipse(160, 158, 26, 10, "#FFFFFF", "#CBD5E1");
        this.outlinedEllipse(160, 148 - lift * 6, 18, 9, anim === "eat_chicken" ? "#E08E45" : "#F4C27F", "#4A2B22");
      }
      this.drawHeart(153, 62 + Math.sin(t * 0.12) * 5, 2);
      return;
    }

    // 14. RAIN UMBRELLA WALKING TOGETHER
    if (anim === "rain_umbrella") {
      this.drawBackground("rain");
      const bob = Math.sin(t * 0.18) * 3;
      this.drawBear({ cx: 136, cy: 136 + bob, isBubu: true, scale: 0.9, angle: Math.sin(t * 0.18) * 0.05, shadowY: 176 });
      this.drawBear({ cx: 184, cy: 136 - bob, isBubu: false, scale: 0.9, angle: -Math.sin(t * 0.18) * 0.05, shadowY: 176 });
      // Shared blue umbrella bobbing
      const uy = 68 + bob * 0.6;
      this.px(159, uy, 3, 82, "#4A2B22");
      this.outlinedEllipse(160, uy, 68, 20, "#64B5F6", "#3B6998");
      this.px(88, uy + 2, 144, 24, "rgba(143,166,191,0.01)"); // trim visual
      this.px(94, uy + 2, 132, 6, "#90CAF9");
      // Slanted pixel rain + puddle ripples
      for (let i = 0; i < 32; i++) {
        const rx = ((i * 21 - t * 2) % this.W + this.W) % this.W;
        const ry = (i * 19 + t * 5) % this.H;
        // Stop rain on umbrella dome!
        if (rx > 94 && rx < 226 && ry > uy && ry < 176) continue;
        this.line(rx, ry, rx - 3, ry + 8, "#D9EEFF", 2);
      }
      const rip = (t % 30);
      this.outlinedEllipse(60, 178, rip * 0.6, rip * 0.2, "transparent", "#D9EEFF");
      this.outlinedEllipse(260, 174, ((t + 15) % 30) * 0.6, ((t + 15) % 30) * 0.2, "transparent", "#D9EEFF");
      return;
    }

    // 15. BEACH WALK / SANDCASTLE / SPARKLERS / METEOR / CAMP ROAST
    if (anim === "beach_walk" || anim === "sandcastle" || anim === "sparklers" || anim === "meteor_shower" || anim === "camp_roast") {
      this.drawBackground(sc.bg, anim === "beach_walk" ? t : 0);
      if (anim === "meteor_shower") {
        // Shooting stars streaking diagonally!
        for (let m = 0; m < 3; m++) {
          const mp = ((t + m * 32) % 96) / 96;
          const mx = 280 - mp * 240;
          const my = 14 + m * 16 + mp * 70;
          this.line(mx, my, mx + 26, my - 10, "#FFF3B0", 2);
          this.px(mx - 1, my - 1, 4, 4, "#FFFFFF");
        }
      }
      if (anim === "camp_roast") {
        // Campfire + roasting marshmallows on sticks!
        const fl = t % 10 < 5 ? 0 : 4;
        this.px(144, 166, 32, 8, "#7A4B2A");
        this.fillEllipse(160, 154 - fl / 2, 12, 16 + fl, "#FF8C42");
        this.fillEllipse(160, 158, 6, 9, "#FFE66D");
        const stickBob = Math.sin(t * 0.12) * 4;
        this.line(110, 140, 148, 146 + stickBob, "#A36D4B", 2);
        this.line(210, 140, 172, 146 - stickBob, "#A36D4B", 2);
        this.outlinedEllipse(148, 146 + stickBob, 5, 4, "#FFFDF5", "#D4A373");
        this.outlinedEllipse(172, 146 - stickBob, 5, 4, "#FFE5B4", "#D4A373");
      }
      if (anim === "sandcastle") {
        // Sandcastle with waving red flag!
        this.px(138, 134, 44, 34, "#F3CA88");
        this.px(144, 118, 32, 16, "#F3CA88");
        this.px(158, 100, 2, 18, "#4A2B22");
        this.px(160, 100, 12 + (t % 12 < 6 ? 2 : 0), 7, "#FF5D8F");
      }

      const walkStep = anim === "beach_walk" ? Math.sin(t * 0.2) * 4 : 0;
      const dist = anim === "beach_walk" ? 28 : 60;
      this.drawBear({ cx: 160 - dist, cy: 136 + walkStep, isBubu: true, scale: 0.9, angle: walkStep * 0.02, shadowY: 176 });
      this.drawBear({ cx: 160 + dist, cy: 136 - walkStep, isBubu: false, scale: 0.9, angle: -walkStep * 0.02, shadowY: 176 });

      if (anim === "sparklers") {
        // Waving sparklers bursting golden sparks!
        const sw = Math.sin(t * 0.18) * 14;
        this.line(124, 136, 136 + sw, 114, "#94A3B8", 2);
        this.line(196, 136, 184 - sw, 114, "#94A3B8", 2);
        this.drawStarburst(136 + sw, 112, 10 + (t % 6), "#FFE066");
        this.drawStarburst(184 - sw, 112, 10 + ((t + 3) % 6), "#FF85A1");
      }
      if (anim === "beach_walk") this.drawHeart(153, 66 + Math.sin(t * 0.12) * 4, 2);
      return;
    }

    // 16. MOPPING & FOLDING / WATERING PLANT / UNBOXING / FEED PIGEONS / PASS NOTE / MASSAGE / GUITAR / HUG
    this.drawBackground(sc.bg);

    if (anim === "mop_fold") {
      // Bubu sliding left-right with a mop!
      const mx = 88 + Math.sin(t * 0.1) * 32;
      this.drawBear({ cx: mx, cy: 132, isBubu: true, scale: 0.9, angle: Math.sin(t * 0.1) * 0.08, shadowY: 174 });
      this.line(mx + 14, 128, mx + 28, 170, "#A36D4B", 3);
      this.px(mx + 18, 168, 22, 7, "#90CAF9");
      if (t % 16 < 8) this.drawStarburst(mx + 28, 166, 6, "#FFFFFF");
      // Yier folding growing stack of pastel clothes
      this.drawBear({ cx: 230, cy: 132, isBubu: false, scale: 0.9, shadowY: 174 });
      const stack = 2 + (Math.floor(t / 35) % 4);
      const colors = ["#FFB7CE", "#BDE0FE", "#FFE5B4", "#C7F9CC"];
      for (let i = 0; i < stack; i++) {
        this.px(254, 166 - i * 8, 26, 7, colors[i]);
      }
      return;
    }

    if (anim === "water_plant") {
      this.drawBear({ cx: 102, cy: 132, isBubu: true, scale: 0.9, angle: 0.08, shadowY: 174 });
      // Tilted watering can pouring droplets!
      this.px(126, 122, 18, 12, "#64B5F6");
      this.line(144, 126, 154, 134, "#64B5F6", 3);
      for (let i = 0; i < 4; i++) {
        const dy = 136 + ((t * 2 + i * 8) % 28);
        this.px(154 + i * 2, dy, 3, 4, "#90E0EF");
      }
      // Blooming flower pot swaying!
      this.px(150, 158, 24, 18, "#D48C46");
      const sway = Math.sin(t * 0.12) * 3;
      this.line(162, 158, 162 + sway, 136, "#52B788", 3);
      this.outlinedEllipse(162 + sway, 132, 8, 8, "#FF85A1", "#4A2B22");
      this.fillEllipse(162 + sway, 132, 3, 3, "#FFE066");
      this.drawBear({ cx: 224, cy: 132 - Math.abs(Math.sin(t * 0.14)) * 4, isBubu: false, scale: 0.9, shadowY: 174 });
      return;
    }

    if (anim === "pass_note") {
      this.px(44, 148, 232, 10, "#B68055");
      this.drawBear({ cx: 92, cy: 126, isBubu: true, scale: 0.92, glasses: true });
      this.drawBear({ cx: 228, cy: 126, isBubu: false, scale: 0.92, glasses: true });
      // Paper note flying back & forth across desk!
      const p = (Math.sin(t * 0.07) + 1) / 2;
      const nx = 112 + p * 96;
      const ny = 120 - Math.sin(p * Math.PI) * 38;
      this.px(nx - 6, ny - 4, 12, 8, "#FFFFFF");
      this.px(nx - 4, ny - 1, 8, 2, "#FF5D8F");
      this.drawHeart(153, 56 + Math.sin(t * 0.12) * 4, 2);
      return;
    }

    if (anim === "massage_study") {
      this.px(46, 150, 136, 10, "#B68055");
      const pat = Math.sin(t * 0.3);
      this.drawBear({ cx: 132, cy: 128 + pat * 2, isBubu: true, scale: 0.92, glasses: true });
      this.drawBear({ cx: 184, cy: 126 - Math.abs(pat) * 4, isBubu: false, scale: 0.92, angle: -0.1 });
      if (pat > 0.5) this.drawStarburst(156, 120, 8, "#FF85A1");
      this.drawHeart(156, 62 + Math.sin(t * 0.12) * 4, 2);
      return;
    }

    if (anim === "feed_pigeons") {
      this.drawBear({ cx: 98, cy: 128, isBubu: true, scale: 0.9, shadowY: 170 });
      this.drawBear({ cx: 222, cy: 128, isBubu: false, scale: 0.9, shadowY: 170 });
      // Animated hopping & pecking pigeons!
      for (let i = 0; i < 3; i++) {
        const px = 136 + i * 24 + Math.sin(t * 0.08 + i) * 6;
        const hop = Math.abs(Math.sin(t * 0.2 + i * 2)) * 5;
        this.outlinedEllipse(px, 166 - hop, 7, 5, "#E2E8F0", "#475569");
        this.px(px + 5, 164 - hop, 4, 2, "#F59E0B");
      }
      return;
    }

    if (anim === "unbox_parcel") {
      const wob = Math.sin(t * 0.25) * 3;
      this.drawBear({ cx: 92, cy: 132, isBubu: true, scale: 0.9, shadowY: 174 });
      this.drawBear({ cx: 228, cy: 132 - Math.abs(Math.sin(t * 0.2)) * 6, isBubu: false, scale: 0.9, shadowY: 174 });
      this.px(138 + wob, 140, 44, 34, "#D4A373");
      this.px(138 + wob, 140, 44, 6, "#B07D50");
      // Red law book popping out!
      const rise = Math.abs(Math.sin(t * 0.08)) * 22;
      this.px(148, 134 - rise, 24, 18, "#E05A5A");
      if (rise > 14) this.drawStarburst(160, 108, 10, "#FFE066");
      return;
    }

    if (anim === "guitar_clap" || anim === "dance_music" || anim === "morning_stretch") {
      const sway = Math.sin(t * 0.16);
      this.drawBear({ cx: 114, cy: 134 - Math.abs(sway) * 6, isBubu: true, scale: 0.92, angle: sway * 0.14, shadowY: 176 });
      this.drawBear({ cx: 206, cy: 134 - Math.abs(Math.cos(t * 0.16)) * 6, isBubu: false, scale: 0.92, angle: -sway * 0.14, shadowY: 176 });
      if (anim === "guitar_clap") {
        this.outlinedEllipse(134, 142, 11, 8, "#D48C46", "#4A2B22");
        this.line(142, 138, 156, 124, "#7A4B2A", 3);
      }
      this.drawNote(150, 72 - ((t * 0.7) % 36), "#FF5D8F");
      this.drawNote(176, 82 - (((t * 0.7) + 18) % 36), "#4EA8DE");
      return;
    }

    // Default Cuddle / Study / Drink / Hairdryer / Paint / Puzzle / Stargaze
    const cuddle = anim === "hug_cuddle" || anim === "stargaze";
    const slide = cuddle ? Math.abs(Math.sin(t * 0.06)) * 10 : 0;
    const bx = (cuddle ? 132 : 108) + slide;
    const yx = (cuddle ? 188 : 212) - slide;

    this.drawBear({
      cx: bx,
      cy: 134 + (anim === "desk_nap" ? 6 : 0),
      isBubu: true,
      scale: 0.92,
      angle: cuddle ? 0.08 : 0,
      sleep: anim === "desk_nap",
      glasses: anim === "study_pair" || anim === "tidy_books",
      shadowY: 176,
    });
    this.drawBear({
      cx: yx,
      cy: 134 + (anim === "desk_nap" ? 6 : 0),
      isBubu: false,
      scale: 0.92,
      angle: cuddle ? -0.08 : 0,
      sleep: anim === "desk_nap",
      glasses: anim === "study_pair" || anim === "coffee_study",
      shadowY: 176,
    });

    if (anim === "drink_toast") {
      // Clinking drinks in the center!
      const clink = Math.sin(t * 0.14) * 5;
      this.px(142 + clink, 126, 12, 18, "#5AA9E6");
      this.px(166 - clink, 126, 12, 18, "#FF85A1");
      if (clink > 3.5) this.drawStarburst(160, 124, 8, "#FFE066");
    } else if (anim === "hairdryer") {
      // Wind stream from hairdryer!
      for (let i = 0; i < 3; i++) {
        this.px(144 + ((t * 2 + i * 14) % 42), 118 + i * 7, 10, 2, "#B8EEFF");
      }
    } else if (anim === "study_pair" || anim === "desk_nap" || anim === "coffee_study" || anim === "tidy_books") {
      this.px(52, 152, 216, 10, "#B68055");
      this.px(88, 144, 34, 10, "#E05A5A");
      this.px(196, 144, 34, 10, "#4A8FE7");
      if (anim === "desk_nap") this.drawZ(154, 72 - ((t * 0.4) % 28), 2);
    } else if (anim === "puzzle_play") {
      this.px(144, 152, 14, 14, "#FFD166");
      this.px(158, 152, 14, 14, "#4EA8DE");
      this.px(151, 138 - Math.abs(Math.sin(t * 0.1)) * 12, 14, 14, "#FF85A1");
    }

    if (cuddle) {
      this.drawHeart(153, 56 + Math.sin(t * 0.12) * 5, 2);
    }
  }
}
