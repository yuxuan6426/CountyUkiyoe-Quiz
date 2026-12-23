const byId = id => document.getElementById(id);
const data = JSON.parse(byId('share-data').textContent);
const shareStatus = byId('share-status');
const posterStatus = byId('poster-status');
const dialog = byId('poster-dialog');
const posterShare = byId('poster-share');
const posterImage = byId('poster-image');
const download = byId('poster-download');
const copyButton = byId('copy-link');
const posterButton = byId('poster-open');
const isPair = data.kind === 'duo';
const invitation = isPair ? '喊上朋友，各翻一张县城人物卡。' : '你会翻到哪位县城人物？点开也测一张。';
const ids = data.id.split('-');
const caption = i => data.ordered ? (i === 0 ? '发起方' : '应邀方') : '图鉴原型';
const shareText = isPair
  ? `我们在县城隐藏属性测试翻到了${caption(0)}「${data.roles[0]} · ${ids[0]}」和${caption(1)}「${data.roles[1]} · ${ids[1]}」。\n${invitation}`
  : `我在县城隐藏属性测试翻到了「${data.role} · ${data.id}」。\n${invitation}`;
const shareCopy = `${shareText}\n\n${data.url}`;
const posters = new Map();
let activePoster;

async function copyText(value, field, manual, status, caption) {
  try {
    await navigator.clipboard.writeText(value);
    manual.hidden = true;
    status.textContent = `${caption}已复制。`;
  } catch {
    manual.hidden = false;
    field.value = value;
    field.focus();
    field.select();
    status.textContent = `${caption}已选中，可以直接复制。`;
  }
}

async function sendShare(payload, status, help) {
  try {
    await navigator.share(payload);
    status.textContent = '';
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = help;
  }
}

function canSharePoster(file) {
  try {
    return !!(file && typeof navigator.share === 'function' && navigator.canShare?.({ files: [file] }));
  } catch {
    return false;
  }
}

function writeLines(ctx, text, x, y, width, lineHeight) {
  let line = '';
  for (const character of text) {
    if (line && ctx.measureText(line + character).width > width) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = '';
    }
    line += character;
  }
  ctx.fillText(line, x, y);
  return y + lineHeight;
}

function drawQR(ctx, rows, left, top, size) {
  const unit = Math.floor(size / (rows.length + 8));
  const dimension = unit * (rows.length + 8);
  const inset = Math.floor((size - dimension) / 2);
  ctx.fillStyle = '#fff';
  ctx.fillRect(left, top, size, size);
  ctx.fillStyle = '#000';
  for (const [y, row] of rows.entries()) {
    for (const [x, value] of [...row].entries()) {
      if (value === '1') ctx.fillRect(left + inset + (x + 4) * unit, top + inset + (y + 4) * unit, unit, unit);
    }
  }
}

const ink = '#1e352c';
const paper = '#fffaf0';
const yellow = '#f5db79';
const red = '#a8332b';
const sans = '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
const display = '"STZhongsong", "Songti SC", "Noto Serif CJK SC", "SimSun", serif';

function drawPortrait(ctx, image, x, y, width, height) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;
  ctx.fillStyle = '#e2ebdc';
  ctx.fillRect(x, y, width, height);
  ctx.drawImage(image, x + (width - imageWidth) / 2, y + (height - imageHeight) / 2, imageWidth, imageHeight);
  ctx.strokeStyle = ink;
  ctx.strokeRect(x, y, width, height);
}

function createPoster(info, portraits) {
  const canvas = document.createElement('canvas');
  canvas.width = 840;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.reject(new Error('Canvas unavailable'));
  ctx.textBaseline = 'top';
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 840, 1120);
  ctx.fillStyle = paper;
  ctx.fillRect(32, 32, 776, 1056);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(51, 51, 738, 1018);
  ctx.fillStyle = yellow;
  ctx.fillRect(75, 75, 690, 90);
  ctx.fillStyle = ink;
  ctx.font = '700 39px ' + display;
  ctx.fillText('县城浮世绘', 100, 98);
  ctx.textAlign = 'right';
  ctx.font = '700 27px ' + sans;
  ctx.fillText(info.isInvite ? '好友翻卡邀请' : (isPair ? '双人结果' : '隐藏属性卡'), 740, 109);
  ctx.textAlign = 'left';

  if (isPair) {
    portraits.forEach((image, index) => {
      const x = 75 + index * 353;
      drawPortrait(ctx, image, x, 205, 337, 449);
      ctx.fillStyle = ink;
      ctx.font = '700 22px ' + sans;
      ctx.fillText(caption(index) + ' · ' + ids[index], x, 669);
      ctx.font = '700 32px ' + display;
      writeLines(ctx, info.roles[index], x, 705, 337, 37);
    });
  } else {
    drawPortrait(ctx, portraits[0], 75, 205, 417, 556);
    ctx.fillStyle = red;
    ctx.font = '700 27px ' + sans;
    ctx.fillText(info.isInvite ? '邀请你一起翻卡' : '我翻到的县城人物', 520, 235, 245);
    ctx.font = '22px ' + sans;
    ctx.fillText('图鉴原型 · ' + info.id, 520, 278);
    ctx.fillStyle = ink;
    ctx.font = '700 46px ' + display;
    const nameEnd = writeLines(ctx, info.role, 520, 333, 245, 60);
    ctx.fillStyle = red;
    ctx.font = '700 29px ' + sans;
    writeLines(ctx, info.detail, 520, nameEnd + 24, 245, 37);
  }

  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(75, 793);
  ctx.lineTo(765, 793);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = ink;
  ctx.font = '700 36px ' + display;
  ctx.fillText(info.isInvite ? '扫码接受邀请' : '扫码看这张人物卡', 75, 838);
  ctx.font = '25px ' + sans;
  ctx.fillText(info.isInvite ? '答完就能生成你们的双人卡' : (isPair ? '打开同一张双人卡' : '从这张卡也能邀请好友'), 75, 900);
  ctx.font = '20px ' + sans;
  ctx.fillText('肖像来自县城浮世绘人物图鉴 · yuxuan6426', 75, 962, 460);
  ctx.fillText('github.com/yuxuan6426/CountyUkiyoe', 75, 992, 460);
  ctx.fillText('CC BY-NC-ND 4.0 · 原图', 75, 1022, 460);
  drawQR(ctx, info.qr, 555, 820, 210);

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Poster encoding failed')), 'image/png');
  });
}

const displayedPortraits = [...document.querySelectorAll('.result-portrait img, .duo-role img')];


async function makePoster(info) {
  const portraits = displayedPortraits;
  await Promise.all(portraits.map(image => image.decode()));
  if (!info.qr) {
    const { default: qrcode } = await import('./qrcode.mjs?v=682459c92e0d8aff');
    const code = qrcode(0, 'M');
    code.addData(info.url);
    code.make();
    const size = code.getModuleCount();
    info.qr = Array.from({ length: size }, (_, row) =>
      Array.from({ length: size }, (_, col) => code.isDark(row, col) ? '1' : '0').join(''));
  }
  const blob = await createPoster(info, portraits);
  const fileName = `county-quiz-${info.isInvite ? 'invite-' : ''}${info.id}.png`;
  return { url: URL.createObjectURL(blob), fileName,
    file: typeof File === 'function' ? new File([blob], fileName, { type: 'image/png' }) : null,
    title: info.title };
}

function showDialog(panel) {
  if (panel.open) return;
  if (typeof panel.showModal === 'function') panel.showModal();
  else panel.setAttribute('open', '');
}

async function openPoster(info) {
  const key = info.url;
  showDialog(dialog);
  byId('poster-title').textContent = info.isInvite ? '邀请海报' : '分享海报';
  activePoster = null;
  posterImage.hidden = true;
  download.hidden = true;
  posterShare.hidden = true;
  posterStatus.textContent = '正在排版海报…';
  if (!posters.has(key)) posters.set(key, makePoster(info));
  const request = posters.get(key);
  try {
    const poster = await request;
    if (byId('poster-title').textContent !== (info.isInvite ? '邀请海报' : '分享海报')) return;
    activePoster = poster;
    posterImage.src = poster.url;
    posterImage.hidden = false;
    download.href = poster.url;
    download.download = poster.fileName;
    download.hidden = false;
    posterShare.hidden = !canSharePoster(poster.file);
    posterStatus.textContent = '可以下载，手机上也可以长按图片保存。';
  } catch {
    posters.delete(key);
    if (byId('poster-title').textContent === (info.isInvite ? '邀请海报' : '分享海报')) {
      posterStatus.textContent = '这次海报没画出来，可以关掉重试，或直接复制文案。';
    }
  }
}

function supportDialogClose(panel, opener) {
  if (typeof panel.showModal !== 'function') {
    panel.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      panel.removeAttribute('open');
      opener.focus();
    });
  }
}

supportDialogClose(dialog, posterButton);
copyButton.addEventListener('click', () => copyText(shareCopy, byId('share-copy'),
  byId('manual-copy'), shareStatus, '分享文案'));
posterButton.addEventListener('click', () => openPoster(data));
posterShare.addEventListener('click', () => {
  if (activePoster?.file) sendShare({ files: [activePoster.file], title: activePoster.title },
    posterStatus, '可以下载或长按图片保存。');
});

if (data.invite) {
  const inviteDialog = byId('invite-dialog');
  const inviteButton = byId('invite-open');
  supportDialogClose(inviteDialog, inviteButton);
  inviteButton.addEventListener('click', () => {
    byId('invite-options').hidden = false;
    byId('invite-online-tools').hidden = true;
    byId('invite-manual').hidden = true;
    byId('invite-status').textContent = '';
    showDialog(inviteDialog);
  });
  byId('invite-online').addEventListener('click', () => {
    byId('invite-options').hidden = true;
    byId('invite-online-tools').hidden = false;
    byId('copy-invite').focus();
  });
  const message = `我翻到了「${data.role} · ${data.id}」。点开邀请也翻一张，看看我们的双人卡！\n\n${data.invite}`;
  byId('copy-invite').addEventListener('click', () => copyText(message, byId('invite-copy'),
    byId('invite-manual'), byId('invite-status'), '邀请文案'));
  byId('invite-poster').addEventListener('click', () => {
    if (typeof inviteDialog.close === 'function') inviteDialog.close();
    else inviteDialog.removeAttribute('open');
    openPoster({ ...data, title: '好友翻卡邀请', url: data.invite, qr: null, isInvite: true });
  });
  inviteButton.disabled = false;
}
document.querySelector('.result').classList.add('reveal');
copyButton.disabled = false;
posterButton.disabled = false;
