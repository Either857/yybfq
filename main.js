(function () {
  const songsData = [
    {
      title: '晴天',
      artist: '周杰伦',
      cover: 'image/cover_qingtian.png',
      src: 'sing/qingtian.mp3',
      duration: 267,
      lyrics: [
        { time: 0, text: ' 晴天 - 周杰伦 ' },
        { time: 2, text: '词：周杰伦' },
        { time: 4, text: '曲：周杰伦' },
        { time: 6, text: '编曲：周杰伦' },
        { time: 9, text: '制作人：周杰伦' },
        { time: 11, text: '合声：周杰伦' },
        { time: 13, text: '合声编写：周杰伦' },
        { time: 15, text: '吉他：蔡科俊Again' },
        { time: 18, text: '贝斯：陈任佑' },
        { time: 20, text: '鼓：陈柏州' },
        { time: 22, text: '录音助理：刘勇志' },
        { time: 24, text: '录音工程：杨瑞代（Alfa Studio）' },
        { time: 27, text: '混音工程：杨大纬（杨大纬录音工作室）' },
        { time: 29, text: '故事的小黄花' },
        { time: 32, text: '从出生那年就飘着' },
        { time: 36, text: '童年的荡秋千' },
        { time: 39, text: '随记忆一直晃到现在' },
        { time: 42, text: 'Re So So Si Do Si La' },
        { time: 45, text: 'So La Si Si Si Si La Si La So' },
        { time: 49, text: '吹着前奏望着天空' },
        { time: 53, text: '我想起花瓣试着掉落' },
        { time: 56, text: '为你翘课的那一天' },
        { time: 58, text: '花落的那一天' },
        { time: 60, text: '教室的那一间' },
        { time: 62, text: '我怎么看不见' },
        { time: 64, text: '消失的下雨天' },
        { time: 65, text: '我好想再淋一遍' },
        { time: 69, text: '没想到失去的勇气我还留着' },
        { time: 76, text: '好想再问一遍' },
        { time: 77, text: '你会等待还是离开' },
        { time: 84, text: '刮风这天我试过握着你手' },
        { time: 90, text: '但偏偏雨渐渐大到我看你不见' },
        { time: 98, text: '还要多久我才能在你身边' },
        { time: 105, text: '等到放晴的那天也许我会比较好一点' },
        { time: 112, text: '从前从前有个人爱你很久' },
        { time: 118, text: '但偏偏风渐渐把距离吹得好远' },
        { time: 126, text: '好不容易又能再多爱一天' },
        { time: 133, text: '但故事的最后你好像还是说了拜拜' },
        { time: 154, text: '为你翘课的那一天' },
        { time: 156, text: '花落的那一天' },
        { time: 158, text: '教室的那一间' },
        { time: 160, text: '我怎么看不见' },
        { time: 162, text: '消失的下雨天' },
        { time: 163, text: '我好想再淋一遍' },
        { time: 168, text: '没想到失去的勇气我还留着' },
        { time: 174, text: '好想再问一遍' },
        { time: 176, text: '你会等待还是离开' },
        { time: 182, text: '刮风这天我试过握着你手' },
        { time: 188, text: '但偏偏雨渐渐大到我看你不见' },
        { time: 196, text: '还要多久我才能在你身边' },
        { time: 203, text: '等到放晴的那天也许我会比较好一点' },
        { time: 210, text: '从前从前有个人爱你很久' },
        { time: 217, text: '偏偏风渐渐把距离吹得好远' },
        { time: 224, text: '好不容易又能再多爱一天' },
        { time: 231, text: '但故事的最后你好像还是说了拜拜' },
        { time: 238, text: '刮风这天我试过握着你手' },
        { time: 241, text: '但偏偏雨渐渐大到我看你不见' },
        { time: 245, text: '还要多久我才能够在你身边' },
        { time: 249, text: '等到放晴那天也许我会比较好一点' },
        { time: 252, text: '从前从前有个人爱你很久' },
        { time: 255, text: '但偏偏雨渐渐把距离吹得好远' },
        { time: 259, text: '好不容易又能再多爱一天' },
        { time: 262, text: '但故事的最后你好像还是说了拜' },
      ],
    },
    {
      title: '青花瓷',
      artist: '周杰伦',
      cover: 'image/cover_qinghuaci.png',
      src: 'sing/qinghuaci.mp3',
      duration: 239,
      lyrics: [
        { time: 0, text: ' 青花瓷 - 周杰伦 ' },
        { time: 5, text: '词：方文山' },
        { time: 10, text: '曲：周杰伦' },
        { time: 16, text: '编曲：钟兴民' },
        { time: 21, text: '素胚勾勒出青花笔锋浓转淡' },
        { time: 26, text: '瓶身描绘的牡丹一如你初妆' },
        { time: 30, text: '冉冉檀香透过窗心事我了然' },
        { time: 35, text: '宣纸上走笔至此搁一半' },
        { time: 39, text: '釉色渲染仕女图韵味被私藏' },
        { time: 44, text: '而你嫣然的一笑如含苞待放' },
        { time: 48, text: '你的美一缕飘散' },
        { time: 50, text: '去到我去不了的地方' },
        { time: 57, text: '天青色等烟雨 而我在等你' },
        { time: 61, text: '炊烟袅袅升起 隔江千万里' },
        { time: 66, text: '在瓶底书汉隶仿前朝的飘逸' },
        { time: 70, text: '就当我为遇见你伏笔' },
        { time: 75, text: '天青色等烟雨 而我在等你' },
        { time: 79, text: '月色被打捞起 晕开了结局' },
        { time: 84, text: '如传世的青花瓷自顾自美丽' },
        { time: 87, text: '你眼带笑意' },
        { time: 110, text: '色白花青的锦鲤跃然于碗底' },
        { time: 115, text: '临摹宋体落款时却惦记着你' },
        { time: 119, text: '你隐藏在窑烧里千年的秘密' },
        { time: 124, text: '极细腻犹如绣花针落地' },
        { time: 128, text: '帘外芭蕉惹骤雨门环惹铜绿' },
        { time: 132, text: '而我路过那江南小镇惹了你' },
        { time: 137, text: '在泼墨山水画里' },
        { time: 139, text: '你从墨色深处被隐去' },
        { time: 146, text: '天青色等烟雨 而我在等你' },
        { time: 150, text: '炊烟袅袅升起 隔江千万里' },
        { time: 155, text: '在瓶底书汉隶仿前朝的飘逸' },
        { time: 159, text: '就当我为遇见你伏笔' },
        { time: 164, text: '天青色等烟雨 而我在等你' },
        { time: 168, text: '月色被打捞起 晕开了结局' },
        { time: 172, text: '如传世的青花瓷自顾自美丽' },
        { time: 176, text: '你眼带笑意' },
        { time: 181, text: '天青色等烟雨 而我在等你' },
        { time: 186, text: '炊烟袅袅升起 隔江千万里' },
        { time: 190, text: '在瓶底书汉隶仿前朝的飘逸' },
        { time: 195, text: '就当我为遇见你伏笔' },
        { time: 199, text: '天青色等烟雨 而我在等你' },
        { time: 204, text: '月色被打捞起 晕开了结局' },
        { time: 208, text: '如传世的青花瓷自顾自美丽' },
        { time: 212, text: '你眼带笑意' },
      ],
    },
    {
      title: '搁浅',
      artist: '周杰伦',
      cover: 'image/cover_geqian.png',
      src: 'sing/geqian.mp3',
      duration: 237,
      lyrics: [
        { time: 0, text: ' 搁浅 - 周杰伦 ' },
        { time: 4, text: '词：宋健彰' },
        { time: 8, text: '曲：周杰伦' },
        { time: 12, text: '编曲：钟兴民' },
        { time: 16, text: '久未放晴的天空' },
        { time: 20, text: '依旧留着你的笑容' },
        { time: 24, text: '哭过却无法掩埋歉疚' },
        { time: 31, text: '风筝在阴天搁浅' },
        { time: 35, text: '想念还在等待救援' },
        { time: 40, text: '我拉着线复习你给的温柔' },
        { time: 46, text: '曝晒在一旁的寂寞' },
        { time: 50, text: '笑我给不起承诺' },
        { time: 53, text: '怎么会怎么会你竟原谅了我' },
        { time: 61, text: '我只能永远读着对白' },
        { time: 65, text: '读着我给你的伤害' },
        { time: 69, text: '我原谅不了我' },
        { time: 72, text: '就请你当作我已不在' },
        { time: 76, text: '我睁开双眼看着空白' },
        { time: 81, text: '忘记你对我的期待' },
        { time: 85, text: '读完了依赖' },
        { time: 87, text: '我很快就离开' },
        { time: 114, text: '久未放晴的天空' },
        { time: 117, text: '依旧留着你的笑容' },
        { time: 122, text: '哭过却无法掩埋歉疚' },
        { time: 129, text: '风筝在阴天搁浅' },
        { time: 133, text: '想念还在等待救援' },
        { time: 138, text: '我拉着线复习你给的温柔' },
        { time: 144, text: '曝晒在一旁的寂寞' },
        { time: 148, text: '笑我给不起承诺' },
        { time: 151, text: '怎么会怎么会你竟原谅了我' },
        { time: 159, text: '我只能永远读着对白' },
        { time: 163, text: '读着我给你的伤害' },
        { time: 167, text: '我原谅不了我' },
        { time: 170, text: '就请你当作我已不在' },
        { time: 174, text: '我睁开双眼看着空白' },
        { time: 178, text: '忘记你对我的期待' },
        { time: 182, text: '读完了依赖' },
        { time: 185, text: '我很快就' },
        { time: 188, text: '我只能永远读着对白' },
        { time: 194, text: '读着我给你的伤害' },
        { time: 198, text: '我原谅不了我' },
        { time: 201, text: '就请你当作我已不在' },
        { time: 206, text: '我睁开双眼看着空白' },
        { time: 210, text: '忘记你对我的期待' },
        { time: 214, text: '读完了依赖' },
        { time: 217, text: '我很快就离开' },
      ],
    },
    {
      title: '蒲公英的约定',
      artist: '周杰伦',
      cover: 'image/cover_pugongying.png',
      src: 'sing/pugongying.mp3',
      duration: 247,
      lyrics: [
        { time: 0, text: ' 蒲公英的约定 - 周杰伦 ' },
        { time: 7, text: '词：方文山' },
        { time: 14, text: '曲：周杰伦' },
        { time: 22, text: '编曲：林迈可' },
        { time: 29, text: '小学篱笆旁的蒲公英' },
        { time: 35, text: '是记忆里有味道的风景' },
        { time: 43, text: '午睡操场传来蝉的声音' },
        { time: 50, text: '多少年后也还是很好听' },
        { time: 57, text: '将愿望折纸飞机寄成信' },
        { time: 64, text: '因为我们等不到那流星' },
        { time: 71, text: '认真投决定命运的硬币' },
        { time: 78, text: '却不知道到底能去哪里' },
        { time: 85, text: '一起长大的约定' },
        { time: 90, text: '那样清晰 打过勾的我相信' },
        { time: 99, text: '说好要一起旅行' },
        { time: 104, text: '是你如今 唯一坚持的任性' },
        { time: 142, text: '在走廊上罚站打手心' },
        { time: 148, text: '我们却注意窗边的蜻蜓' },
        { time: 156, text: '我去到哪里你都跟很紧' },
        { time: 163, text: '很多的梦在等待着进行' },
        { time: 170, text: '一起长大的约定' },
        { time: 175, text: '那样清晰 打过勾的我相信' },
        { time: 184, text: '说好要一起旅行' },
        { time: 189, text: '是你如今 唯一坚持的任性' },
        { time: 198, text: '一起长大的约定' },
        { time: 203, text: '那样真心' },
        { time: 206, text: '与你聊不完的曾经' },
        { time: 212, text: '而我已经分不清' },
        { time: 217, text: '你是友情还是错过的爱情' },
      ],
    },
  ];

  const PLAY_MODES = {
    SEQUENTIAL: 'sequential',
    RANDOM: 'random',
    SINGLE: 'single',
  };

  const MODE_ICONS = {
    sequential: '<img src="image/列表播放.png" alt="列表播放" class="mode-icon">',
    random: '<img src="image/随机循环.png" alt="随机播放" class="mode-icon">',
    single: '<img src="image/单曲循环.png" alt="单曲循环" class="mode-icon">',
  };

  const MODE_NAMES = {
    sequential: '列表播放',
    random: '随机播放',
    single: '单曲循环',
  };

  const SPEED_OPTIONS = [1, 1.25, 1.5, 2, 0.5, 0.75];
  let speedIndex = 0;
  let currentSongIndex = 0;
  let playMode = PLAY_MODES.SEQUENTIAL;
  let isPlaying = false;
  let activeLyricIndex = 0;
  let isDragging = false;
  let isMuted = false;
  let playlistOpen = false;
  let savedVolume = 80;
  let rafId = null;

  function getCurrentSong() {
    return songsData[currentSongIndex];
  }

  function getLyricsData() {
    return getCurrentSong().lyrics;
  }

  const player = document.getElementById('player');
  const audio = document.getElementById('audioPlayer');
  const vinylDisc = document.getElementById('vinylDisc');
  const tonearm = document.getElementById('tonearm');
  const btnPlay = document.getElementById('btnPlay');
  const btnLike = document.getElementById('btnLike');
  const btnMode = document.getElementById('btnMode');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const lyricsList = document.getElementById('lyricsList');
  const lyricsScroll = document.getElementById('lyricsScroll');
  const progressFill = document.getElementById('progressFill');
  const progressWrapper = document.getElementById('progressWrapper');
  const timeCurrentEl = document.getElementById('timeCurrent');
  const timeTotalEl = document.getElementById('timeTotal');
  const particlesContainer = document.getElementById('particles');
  const songTitleEl = document.getElementById('songTitle');
  const songArtistEl = document.getElementById('songArtist');
  const albumCoverEl = document.getElementById('albumCover');
  const bgCoverEl = document.getElementById('bgCover');

  const btnPlaylist = document.getElementById('btnPlaylist');
  const btnMute = document.getElementById('btnMute');
  const playlistPanel = document.getElementById('playlistPanel');
  const btnPlaylistClose = document.getElementById('btnPlaylistClose');
  const playlistItems = document.getElementById('playlistItems');
  const btnSpeed = document.getElementById('btnSpeed');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumeWrapper = document.getElementById('volumeWrapper');

  function init() {
    audio.volume = savedVolume / 100;
    audio.playbackRate = 1;
    renderLyrics();
    renderPlaylist();
    loadSong(currentSongIndex, false);
    updateVolumeFill();
    createParticles();
    bindEvents();
  }

  function loadSong(index, autoplay) {
    const song = songsData[index];
    currentSongIndex = index;
    stopSyncLoop();
    audio.src = song.src;
    audio.load();
    songTitleEl.textContent = song.title;
    songArtistEl.textContent = song.artist;
    albumCoverEl.innerHTML = '<img src="' + song.cover + '" alt="专辑封面">';
    bgCoverEl.style.backgroundImage = 'url(' + song.cover + ')';
    timeCurrentEl.textContent = '00:00';
    timeTotalEl.textContent = formatTime(song.duration);
    progressFill.style.width = '0%';
    activeLyricIndex = 0;
    renderLyrics();
    updateActiveLyric(0);
    updatePlaylistActive();
    btnLike.classList.remove('liked');
    btnLike.innerHTML = '♡';
    btnLike.style.color = '';
    if (autoplay) {
      audio.play().then(() => {
        isPlaying = true;
        updatePlayUI();
      }).catch(() => { });
    }
  }

  function switchSong(index) {
    loadSong(index, true);
  }

  function nextSong() {
    let nextIndex;
    if (playMode === PLAY_MODES.SINGLE) {
      nextIndex = currentSongIndex;
    } else if (playMode === PLAY_MODES.RANDOM) {
      nextIndex = getRandomIndex();
    } else {
      nextIndex = (currentSongIndex + 1) % songsData.length;
    }
    switchSong(nextIndex);
  }

  function prevSong() {
    let prevIndex;
    if (playMode === PLAY_MODES.RANDOM) {
      prevIndex = getRandomIndex();
    } else {
      prevIndex = (currentSongIndex - 1 + songsData.length) % songsData.length;
    }
    switchSong(prevIndex);
  }

  function getRandomIndex() {
    if (songsData.length <= 1) return 0;
    let idx;
    do {
      idx = Math.floor(Math.random() * songsData.length);
    } while (idx === currentSongIndex);
    return idx;
  }

  function togglePlayMode() {
    const modes = [PLAY_MODES.SEQUENTIAL, PLAY_MODES.RANDOM, PLAY_MODES.SINGLE];
    const currentIdx = modes.indexOf(playMode);
    playMode = modes[(currentIdx + 1) % modes.length];
    btnMode.innerHTML = MODE_ICONS[playMode];
    btnMode.title = MODE_NAMES[playMode];
    if (playMode !== PLAY_MODES.SEQUENTIAL) {
      btnMode.classList.add('active-mode');
    } else {
      btnMode.classList.remove('active-mode');
    }
  }

  function renderLyrics() {
    lyricsList.innerHTML = '';
    getLyricsData().forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'lyric-line';
      div.textContent = item.text;
      div.dataset.index = index;
      div.dataset.time = item.time;
      div.addEventListener('click', () => seekTo(item.time));
      lyricsList.appendChild(div);
    });
  }

  function bindEvents() {
    btnPlay.addEventListener('click', togglePlay);
    btnPrev.addEventListener('click', prevSong);
    btnNext.addEventListener('click', nextSong);
    btnMode.addEventListener('click', togglePlayMode);

    progressWrapper.addEventListener('mousedown', onProgressMouseDown);
    progressWrapper.addEventListener('touchstart', onProgressTouchStart, { passive: false });
    document.addEventListener('mousemove', onProgressMouseMove);
    document.addEventListener('touchmove', onProgressTouchMove, { passive: false });
    document.addEventListener('mouseup', onProgressMouseUp);
    document.addEventListener('touchend', onProgressMouseUp);

    btnLike.addEventListener('click', toggleLike);
    btnPlaylist.addEventListener('click', togglePlaylist);
    btnPlaylistClose.addEventListener('click', togglePlaylist);
    btnMute.addEventListener('click', toggleMute);
    btnSpeed.addEventListener('click', toggleSpeed);
    volumeSlider.addEventListener('input', onVolumeChange);
    volumeWrapper.addEventListener('mouseenter', () => volumeWrapper.classList.add('active'));
    volumeWrapper.addEventListener('mouseleave', () => volumeWrapper.classList.remove('active'));

    audio.addEventListener('loadedmetadata', onAudioMetadataLoaded);
    audio.addEventListener('ended', onAudioEnded);
    audio.addEventListener('play', () => {
      isPlaying = true;
      player.classList.add('playing');
      updatePlayUI();
      startSyncLoop();
    });
    audio.addEventListener('pause', () => {
      isPlaying = false;
      player.classList.remove('playing');
      updatePlayUI();
      stopSyncLoop();
    });

    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const dur = audio.duration || getCurrentSong().duration;
        seekTo(Math.min(dur, audio.currentTime + 5));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        seekTo(Math.max(0, audio.currentTime - 5));
      }
    });
  }

  function togglePlay() {
    if (audio.paused) {
      audio.play().catch(() => { });
    } else {
      audio.pause();
    }
  }

  function updatePlayUI() {
    if (isPlaying) {
      btnPlay.innerHTML = '⏸';
      btnPlay.classList.add('playing-state');
    } else {
      btnPlay.innerHTML = '▶';
      btnPlay.classList.remove('playing-state');
    }
  }

  function startSyncLoop() {
    stopSyncLoop();
    function tick() {
      if (!isDragging) {
        const current = audio.currentTime;
        const dur = audio.duration || getCurrentSong().duration;
        const percent = (current / dur) * 100;
        progressFill.style.width = percent + '%';
        timeCurrentEl.textContent = formatTime(current);
        updateLyricByTime(current);
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function stopSyncLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function onAudioMetadataLoaded() {
    if (audio.duration && isFinite(audio.duration)) {
      timeTotalEl.textContent = formatTime(audio.duration);
    }
  }

  function onAudioEnded() {
    if (playMode === PLAY_MODES.SINGLE) {
      audio.currentTime = 0;
      audio.play().catch(() => { });
    } else {
      nextSong();
    }
  }

  function seekTo(seconds) {
    const dur = audio.duration || getCurrentSong().duration;
    seconds = Math.max(0, Math.min(dur, seconds));
    audio.currentTime = seconds;
    const percent = (seconds / dur) * 100;
    progressFill.style.width = percent + '%';
    timeCurrentEl.textContent = formatTime(seconds);
    updateLyricByTime(seconds);
  }

  function getProgressFromEvent(e) {
    const rect = progressWrapper.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  }

  function onProgressMouseDown(e) {
    isDragging = true;
    const ratio = getProgressFromEvent(e);
    const dur = audio.duration || getCurrentSong().duration;
    seekTo(ratio * dur);
  }

  function onProgressTouchStart(e) {
    e.preventDefault();
    isDragging = true;
    const ratio = getProgressFromEvent(e);
    const dur = audio.duration || getCurrentSong().duration;
    seekTo(ratio * dur);
  }

  function onProgressMouseMove(e) {
    if (!isDragging) return;
    const ratio = getProgressFromEvent(e);
    const dur = audio.duration || getCurrentSong().duration;
    seekTo(ratio * dur);
  }

  function onProgressTouchMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const ratio = getProgressFromEvent(e);
    const dur = audio.duration || getCurrentSong().duration;
    seekTo(ratio * dur);
  }

  function onProgressMouseUp() {
    if (isDragging) {
      isDragging = false;
      if (isPlaying) {
        audio.play().catch(() => { });
      }
    }
  }

  function updateLyricByTime(time) {
    const lyricsData = getLyricsData();
    let foundIndex = 0;
    for (let i = lyricsData.length - 1; i >= 0; i--) {
      if (time >= lyricsData[i].time) {
        foundIndex = i;
        break;
      }
    }
    if (foundIndex !== activeLyricIndex) {
      updateActiveLyric(foundIndex);
    }
  }

  function updateActiveLyric(index) {
    activeLyricIndex = index;
    const allLines = lyricsList.querySelectorAll('.lyric-line');
    allLines.forEach((line, i) => {
      line.classList.remove('active', 'passed');
      if (i === index) {
        line.classList.add('active');
      } else if (i < index) {
        line.classList.add('passed');
      }
    });
    const activeLine = allLines[index];
    if (activeLine) {
      const scrollContainer = lyricsScroll;
      const containerHeight = scrollContainer.clientHeight;
      const lineTop = activeLine.offsetTop;
      const lineHeight = activeLine.offsetHeight;
      const targetScroll = lineTop - containerHeight / 2 + lineHeight / 2;
      scrollContainer.scrollTo({
        top: Math.max(0, targetScroll),
        behavior: 'smooth',
      });
    }
  }

  function toggleLike() {
    const wasLiked = btnLike.classList.contains('liked');
    btnLike.classList.remove('liked');
    if (!wasLiked) {
      btnLike.innerHTML = '♥';
      btnLike.style.color = '#e74c3c';
      void btnLike.offsetWidth;
      btnLike.classList.add('liked');
    } else {
      btnLike.innerHTML = '♡';
      btnLike.style.color = '';
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    audio.muted = isMuted;
    if (isMuted) {
      btnMute.textContent = '🔇';
      btnMute.classList.add('muted');
      volumeSlider.value = 0;
    } else {
      btnMute.textContent = '🔊';
      btnMute.classList.remove('muted');
      volumeSlider.value = savedVolume;
    }
    updateVolumeFill();
  }

  function onVolumeChange() {
    const val = parseInt(volumeSlider.value);
    audio.volume = val / 100;
    updateVolumeFill();
    if (val === 0) {
      isMuted = true;
      audio.muted = true;
      btnMute.textContent = '🔇';
      btnMute.classList.add('muted');
    } else {
      isMuted = false;
      audio.muted = false;
      savedVolume = val;
      btnMute.textContent = '🔊';
      btnMute.classList.remove('muted');
    }
  }

  function updateVolumeFill() {
    const val = volumeSlider.value;
    volumeSlider.style.background = `linear-gradient(90deg, #c0392b ${val}%, rgba(255,255,255,0.15) ${val}%)`;
  }

  function toggleSpeed() {
    speedIndex = (speedIndex + 1) % SPEED_OPTIONS.length;
    const rate = SPEED_OPTIONS[speedIndex];
    audio.playbackRate = rate;
    btnSpeed.textContent = rate + 'x';
    if (rate !== 1) {
      btnSpeed.classList.add('speed-active');
    } else {
      btnSpeed.classList.remove('speed-active');
    }
  }

  function togglePlaylist() {
    playlistOpen = !playlistOpen;
    if (playlistOpen) {
      playlistPanel.classList.add('open');
      updatePlaylistActive();
    } else {
      playlistPanel.classList.remove('open');
    }
  }

  function renderPlaylist() {
    playlistItems.innerHTML = '';
    songsData.forEach((song, index) => {
      const item = document.createElement('div');
      item.className = 'playlist-item' + (index === currentSongIndex ? ' active' : '');
      item.innerHTML =
        '<div class="playlist-item-cover"><img src="' + song.cover + '" alt="' + song.title + '"></div>' +
        '<div class="playlist-item-info">' +
        '<div class="playlist-item-title">' + song.title + '</div>' +
        '<div class="playlist-item-artist">' + song.artist + '</div>' +
        '</div>' +
        '<div class="playlist-item-playing"><span></span><span></span><span></span></div>' +
        '<div class="playlist-item-duration">' + formatTime(song.duration) + '</div>';
      item.addEventListener('click', () => {
        switchSong(index);
      });
      playlistItems.appendChild(item);
    });
  }

  function updatePlaylistActive() {
    const items = playlistItems.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
      if (index === currentSongIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  function formatTime(seconds) {
    const s = Math.floor(seconds);
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function createParticles() {
    const count = 25;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 3 + 1.5;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.bottom = -(Math.random() * 40 + 5) + 'px';
      particle.style.animationDuration = Math.random() * 10 + 8 + 's';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.background =
        'rgba(' + (200 + Math.random() * 55) + ', ' + (80 + Math.random() * 60) + ', ' + (50 + Math.random() * 40) + ', ' + (0.35 + Math.random() * 0.45) + ')';
      particlesContainer.appendChild(particle);
    }
    setInterval(() => {
      const allParticles = particlesContainer.querySelectorAll('.particle');
      if (allParticles.length < 20) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1.5;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.bottom = -(Math.random() * 15 + 3) + 'px';
        p.style.animationDuration = Math.random() * 10 + 8 + 's';
        p.style.animationDelay = '0s';
        p.style.background =
          'rgba(' + (200 + Math.random() * 55) + ', ' + (80 + Math.random() * 60) + ', ' + (50 + Math.random() * 40) + ', ' + (0.35 + Math.random() * 0.45) + ')';
        particlesContainer.appendChild(p);
        p.addEventListener('animationend', () => p.remove());
      }
    }, 3000);
  }

  init();
})();
