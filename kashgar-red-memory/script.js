(function() {
    let currentAudio = null;
    let mediaRecorder = null;
    let audioChunks = [];
    let recordStartTime = null;
    let recordTimer = null;
    const MAX_RECORD_TIME = 60;

    const stationsData = [
        {
            id: 0,
            name: '盘橐城（班超城）',
            keyword: '公元73年',
            story: '公元73年，东汉名将班超投笔从戎，奉命出使西域。他以疏勒（今喀什）为基地，平定诸国叛乱，恢复西域秩序，维护丝路畅通。班超在此经营三十一年，是中原王朝最早在喀什建立稳定管辖的历史起点，也是喀什戍边精神的原点。盘橐城遗址现存城墙夯土层与汉代建筑遗迹，见证了两千多年前一位中原将领扎根边疆的传奇。',
            photo: 'img/photo/photo1.jpg',
            illustrationSVG: `<img src="img/sketch/sketch1.jpg" alt="盘橐城" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：班超戍边的故事',
            audioSrc: '',
            audioPlayingText: '🎧 听两千年前的风，吹过盘橐城...',
            interactionText: '💬 如果穿越回公元73年，你想对投笔从戎的班超说什么？',
            commentPlaceholder: '例如：班超守了三十一年，我站了十分钟。'
        },
        {
            id: 1,
            name: '波孜土木休克戍堡',
            keyword: '1877年',
            story: '1877年，左宗棠、刘锦棠率军收复新疆，在喀什近郊的波孜土木休克设防驻军，清军在此击溃阿古柏残余势力，彻底收复喀什。戍堡以夯土筑成，至今墙体犹存，是清末收复国土、捍卫国家统一的重要军事遗址。它见证了晚清边防将士在极端艰苦条件下守卫边疆的决心，也标志着近代喀什重新归于中央政府管辖。',
            photo: 'img/photo/photo2.jpg',
            illustrationSVG: `<img src="img/sketch/sketch2.png" alt="波孜土木休克戍堡" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：左宗棠收复新疆',
            audioSrc: '',
            audioPlayingText: '🎧 听战鼓声声，感受收复国土的豪情...',
            interactionText: '💬 站在清末收复国土的战场上，你想对戍边将士说什么？',
            commentPlaceholder: '例如：土墙快要倒了，但历史不会倒。'
        },
        {
            id: 2,
            name: '邓缵先纪念馆',
            keyword: '民国时期',
            story: '邓缵先生于1868年，1914年赴疆任职，先后在叶城等地担任县知事十余年。他兴修水利、减轻赋税、调解民族纠纷，深得百姓爱戴。1930年殉职于任上，葬于叶城。纪念馆展陈其手稿、政令文书与生活遗物，还原了一位民国边疆官员以清廉勤政守护一方安宁的真实人生，是爱国戍边与廉政教育的宝贵教材。',
            photo: 'img/photo/photo3.jpg',
            illustrationSVG: `<img src="img/sketch/sketch3.png" alt="邓缵先纪念馆" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：边疆清官邓缵先',
            audioSrc: '',
            audioPlayingText: '🎧 听一段清廉勤政的往事...',
            interactionText: '💬 一位内地官员把生命留在了边疆，你想对他说什么？',
            commentPlaceholder: '例如：清廉一辈子，胜过一万句漂亮话。'
        },
        {
            id: 3,
            name: '喀什地区博物馆（抗战展区）',
            keyword: '1930至1940年代',
            story: '抗战爆发后，地处大后方的喀什成为国际援华物资运输通道的重要节点。展区陈列有毛泽民在喀什工作期间的手迹、新疆各族民众捐款捐物的实物凭证，以及喀什青年奔赴前线的照片。展品真实记录了抗战时期边疆民众毁家纾难、共赴国难的壮举，证明了抗日民族统一战线在最西端的边疆同样热血沸腾。',
            photo: 'img/photo/photo4.jpg',
            illustrationSVG: `<img src="img/sketch/sketch4.jpg" alt="抗战展区" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：喀什的抗战记忆',
            audioSrc: '',
            audioPlayingText: '🎧 听喀什各族支援前线的故事...',
            interactionText: '💬 看到边疆民众支援抗战的实物，你最想记住的是什么？',
            commentPlaceholder: '例如：原来喀什也流过抗日的血。'
        },
        {
            id: 4,
            name: '叶城烈士陵园',
            keyword: '1965年',
            story: '陵园始建于1965年，主要安葬1962年中印自卫反击战中牺牲的革命烈士，是全国重点烈士纪念设施。这里长眠着为国捐躯的年轻战士，有的一等功臣牺牲时不满二十岁。陵园高耸的纪念碑上镌刻着烈士姓名，松柏环绕，庄严肃穆。每年清明与国庆，各族群众自发前来缅怀，是喀什戍边英烈精神的核心纪念地。',
            photo: 'img/photo/photo5.jpg',
            illustrationSVG: `<img src="img/sketch/sketch5.jpg" alt="叶城烈士陵园" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：长眠的年轻战士',
            audioSrc: '',
            audioPlayingText: '🎧 听松柏低语，讲述他们的青春...',
            interactionText: '💬 面对不满二十岁就牺牲的烈士，你想留下什么话？',
            commentPlaceholder: '例如：他们和我差不多大，却比我勇敢太多。'
        },
        {
            id: 5,
            name: '红其拉甫国门守边馆',
            keyword: '1960至1970年代',
            story: '红其拉甫位于帕米尔高原，海拔4700多米，是祖国最西端的国门。自1950年代起，边防官兵在极度缺氧、严寒的条件下常年驻守。守边馆陈列历代边防战士的装备、日记与影像，记录了红其拉甫从简易哨所到现代化口岸的守护历程。塔吉克族护边员拉齐尼·巴依卡一家三代守边的故事也在此展出，诠释着国门卫士的精神传承。',
            photo: 'img/photo/photo6.jpg',
            illustrationSVG: `<img src="img/sketch/sketch6.jpg" alt="红其拉甫国门" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：帕米尔高原的呼吸',
            audioSrc: '',
            audioPlayingText: '🎧 听风雪中的坚守...',
            interactionText: '💬 在海拔4700米的国门，你想对守边官兵说什么？',
            commentPlaceholder: '例如：站在这我都喘不上气，而他们驻守了几十年。'
        },
        {
            id: 6,
            name: '泽普知青大院',
            keyword: '1960至1970年代',
            story: '1960年代，大批知识青年响应号召来到泽普县，在戈壁滩上开荒种田、修建水利。知青大院原为集中安置知青的生产生活基地，如今保留着当年的土坯宿舍、食堂、农具库与黑板报。展陈以照片、日记和实物还原了知青们在边疆挥洒青春的真实场景，是新中国青年屯垦戍边、艰苦奋斗精神的生动缩影。',
            photo: 'img/photo/photo7.jpg',
            illustrationSVG: `<img src="img/sketch/sketch7.jpg" alt="泽普知青大院" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：戈壁滩上的青春',
            audioSrc: '',
            audioPlayingText: '🎧 听那一代人的青春之歌...',
            interactionText: '💬 那一代年轻人把青春留在了边疆，你想对同龄的他们说什么？',
            commentPlaceholder: '例如：青春给了戈壁，戈壁还了一片田。'
        },
        {
            id: 7,
            name: '疏附县阿亚格曼干村',
            keyword: '2014年',
            story: '2014年4月28日，习近平总书记亲临阿亚格曼干村视察，走进村民家中问寒问暖，与各族群众亲切交流。此后，村庄将这一天定为"感恩日"，建成红色长廊、爱国主义教育基地与党校研学点。十年来，村里发展花卉种植与乡村旅游，从贫困村蜕变为乡村振兴的示范样板，是新时代边疆各族人民感党恩、跟党走的真实写照。',
            photo: 'img/photo/photo8.jpg',
            illustrationSVG: `<img src="img/sketch/sketch8.jpg" alt="阿亚格曼干村" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：总书记来到我们村',
            audioSrc: '',
            audioPlayingText: '🎧 听一个村庄的十年蝶变...',
            interactionText: '💬 沿着总书记的足迹走到这里，你最深的感受是什么？',
            commentPlaceholder: '例如：十年前那扇门推开后，村子就变了。'
        },
        {
            id: 8,
            name: '喀什老城区改造纪念馆',
            keyword: '2015年',
            story: '喀什老城区曾以危旧土房密集、街巷狭窄著称，居民生活极为不便。2010年起，国家启动老城区保护综合治理工程，投入巨资改造。2015年纪念馆建成，通过改造前后对比照片、居民搬迁实物与口述影像，全景展示了这一民生工程。近二十万居民告别危房搬入新居，老城也成功创建国家5A级景区，成为边疆城市更新的典范。',
            photo: 'img/photo/photo9.jpg',
            illustrationSVG: `<img src="img/sketch/sketch9.jpg" alt="老城区改造" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：老城的新生',
            audioSrc: '',
            audioPlayingText: '🎧 听二十万人搬新家的喜悦...',
            interactionText: '💬 看到老城从危房到5A景区的变迁，你想说什么？',
            commentPlaceholder: '例如：破房子变成了好日子。'
        },
        {
            id: 9,
            name: '百年喀什馆',
            keyword: '2021年',
            story: '2021年为庆祝中国共产党成立100周年建成开放，展馆以1921年至2021年为时间轴线，通过历史图片、档案文献与多媒体展示手段，系统梳理党领导下喀什从积贫积弱到繁荣发展的百年跨越。从早期党组织的秘密活动，到脱贫攻坚的全面胜利，百年喀什馆是理解喀什红色历史的总纲，也是整条研学线路的收官之站。',
            photo: 'img/photo/photo10.jpg',
            illustrationSVG: `<img src="img/sketch/sketch10.jpg" alt="百年喀什馆" style="width:100%; height:auto; border-radius:12px; display:block;">`,
            audioText: '🔊 点击收听：百年喀什的缩影',
            audioSrc: '',
            audioPlayingText: '🎧 听一百年的奋斗足音...',
            interactionText: '💬 走完十个站，看完两千年，你想对喀什这片土地说什么？',
            commentPlaceholder: '例如：十个站，两千年，一步都不白走。'
        }
    ];

    const STORAGE_KEY_CHECKED = 'kash_red_memory_checked';
    const STORAGE_KEY_COMMENTS = 'kash_red_memory_comments';
    const STORAGE_KEY_NAME = 'kash_red_memory_name';

    function getCheckedStations() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY_CHECKED)) || []; } catch(e) { return []; }
    }
    function setCheckedStations(arr) { localStorage.setItem(STORAGE_KEY_CHECKED, JSON.stringify(arr)); }
    function getComments(stationId) {
        try {
            const all = JSON.parse(localStorage.getItem(STORAGE_KEY_COMMENTS)) || {};
            return all[stationId] || [];
        } catch(e) { return []; }
    }
    function addComment(stationId, text) {
        const all = JSON.parse(localStorage.getItem(STORAGE_KEY_COMMENTS)) || {};
        if (!all[stationId]) all[stationId] = [];
        all[stationId].unshift({ text, time: new Date().toLocaleString('zh-CN') });
        localStorage.setItem(STORAGE_KEY_COMMENTS, JSON.stringify(all));
    }
    function getUserName() { return localStorage.getItem(STORAGE_KEY_NAME) || '研学参与者'; }
    function setUserName(name) { localStorage.setItem(STORAGE_KEY_NAME, name); }

    const pageCover = document.getElementById('pageCover');
    const pageMap = document.getElementById('pageMap');
    const pageDetail = document.getElementById('pageDetail');
    const pageComplete = document.getElementById('pageComplete');
    const modalOverlay = document.getElementById('modalOverlay');
    const toastEl = document.getElementById('toastEl');
    const particlesContainer = document.getElementById('particlesContainer');
    const hintText = document.getElementById('hintText');
    const btnGoCertificate = document.getElementById('btnGoCertificate');

    let currentStationIndex = 0;
    let currentPage = 'cover';

    function navigateTo(pageName) {
        const allPages = [pageCover, pageMap, pageDetail, pageComplete];
        allPages.forEach(p => {
            p.classList.remove('active');
            p.style.position = 'absolute';
            p.style.top = '0'; p.style.left = '0';
            p.style.width = '100%'; p.style.height = '100%';
        });
        const targetMap = { 'cover': pageCover, 'map': pageMap, 'detail': pageDetail, 'complete': pageComplete };
        const target = targetMap[pageName];
        if (!target) return;
        setTimeout(() => {
            target.classList.add('active');
            target.style.position = 'relative';
            target.style.top = 'auto'; target.style.left = 'auto';
            target.style.height = 'auto'; target.style.minHeight = '100vh';
            target.scrollTop = 0;
            currentPage = pageName;
            if (pageName === 'map') refreshMapView();
            if (pageName === 'complete') refreshCompletePage();
        }, 200);
    }

    function openStationDetail(index) {
        currentStationIndex = index;
        refreshDetailPage();
        navigateTo('detail');
    }

    let currentMapPage = 1;

    function slideMap(direction) {
        const page1 = document.getElementById('mapPage1');
        const page2 = document.getElementById('mapPage2');
        const btnLeft = document.getElementById('btnMapLeft');
        const btnRight = document.getElementById('btnMapRight');

        const newPage = currentMapPage + direction;
        if (newPage < 1 || newPage > 2) return;

        if (newPage === 1) {
            page1.style.display = 'block';
            page2.style.display = 'none';
            btnLeft.style.opacity = '0.3';
            btnRight.style.opacity = '1';
        } else {
            page1.style.display = 'none';
            page2.style.display = 'block';
            btnLeft.style.opacity = '1';
            btnRight.style.opacity = '0.3';
        }
        currentMapPage = newPage;
    }

    window.slideMap = slideMap;

    function refreshMapView() {
        const checked = getCheckedStations();
        const allDone = checked.length >= 10;
        stationsData.forEach((st, i) => {
            const circle = document.getElementById('mapCircle' + i);
            if (circle) {
                if (checked.includes(i)) {
                    circle.setAttribute('fill', '#e8483b');
                    circle.setAttribute('stroke', '#9b2c2f');
                    circle.style.filter = 'drop-shadow(0 0 6px rgba(232,72,59,0.5))';
                } else {
                    circle.setAttribute('fill', '#fef5e7');
                    circle.setAttribute('stroke', '#c5b8a8');
                    circle.style.filter = 'none';
                }
            }
        });
        if (allDone) {
            hintText.textContent = '🎉 恭喜！全部点亮！获得纪念证书！';
            hintText.classList.add('all-done');
            btnGoCertificate.style.display = 'inline-block';
        } else {
            hintText.textContent = '点亮全部获得纪念证书 ✨';
            hintText.classList.remove('all-done');
            btnGoCertificate.style.display = 'none';
        }
    }

    function refreshDetailPage() {
        const st = stationsData[currentStationIndex];
        const checked = getCheckedStations();
        const isLit = checked.includes(currentStationIndex);

        document.getElementById('detailName').textContent = st.name;
        document.getElementById('detailKeyword').textContent = st.keyword;
        document.getElementById('detailIllustration').innerHTML = st.illustrationSVG;
        document.getElementById('detailStory').textContent = st.story;

        const audioBtn = document.getElementById('btnPlayAudio');
        if (audioBtn) audioBtn.textContent = st.audioText || '🔊 点击收听';

        const guide = document.getElementById('interactionGuide');
        if (guide) guide.textContent = st.interactionText || '💬 写下你想说的话...';

        const photoImg = document.getElementById('detailPhotoImg');
        if (st.photo) {
            photoImg.src = st.photo;
            photoImg.style.display = 'block';
        } else {
            photoImg.style.display = 'none';
        }

        const btnLightUp = document.getElementById('btnLightUp');
        if (isLit) {
            btnLightUp.textContent = '✅ 已点亮';
            btnLightUp.style.background = '#bbb';
            btnLightUp.style.pointerEvents = 'none';
        } else {
            btnLightUp.textContent = '⭐ 点亮这站';
            btnLightUp.style.background = 'var(--gold)';
            btnLightUp.style.pointerEvents = 'auto';
        }

        const fullPlaceholder = st.commentPlaceholder || '写下你的感受...';
        const commentInput = document.getElementById('commentInput');
        function truncateText(text, maxLen = 15) {
            if (text.length > maxLen) return text.substring(0, maxLen) + '...';
            return text;
        }
        commentInput.placeholder = truncateText(fullPlaceholder);
        commentInput.onfocus = () => { commentInput.placeholder = fullPlaceholder; };
        commentInput.onblur = () => {
            if (!commentInput.value.trim()) commentInput.placeholder = truncateText(fullPlaceholder);
        };

        refreshComments();
    }

    function lightUpStation() {
        const checked = getCheckedStations();
        if (checked.includes(currentStationIndex)) return;
        checked.push(currentStationIndex);
        setCheckedStations(checked);

        const st = stationsData[currentStationIndex];
        document.getElementById('modalStationName').textContent = st.name + ' 已点亮';
        const remaining = 10 - checked.length;
        document.getElementById('modalRemaining').innerHTML = remaining > 0 ?
            `你还差 <strong>${remaining}</strong> 站集齐整条线` : '🎉 全部集齐！';

        const btnContinue = document.getElementById('btnContinue');
        if (remaining === 0) {
            btnContinue.textContent = '🎖 领取纪念证书';
            btnContinue.onclick = () => { closeModal(); navigateTo('complete'); };
        } else {
            btnContinue.textContent = '继续下一站 →';
            btnContinue.onclick = continueJourney;
        }

        modalOverlay.classList.add('show');
        refreshDetailPage();
        refreshMapView();
        spawnParticles(document.getElementById('btnLightUp'));
    }

    function continueJourney() {
        closeModal();
        const checked = getCheckedStations();
        let next = (currentStationIndex + 1) % 10;
        let attempts = 0;
        while (checked.includes(next) && attempts < 10) {
            next = (next + 1) % 10;
            attempts++;
        }
        currentStationIndex = next;
        refreshDetailPage();
        pageDetail.scrollTop = 0;
    }

    function closeModal() { modalOverlay.classList.remove('show'); }

    function submitComment() {
        const input = document.getElementById('commentInput');
        const text = input.value.trim();
        if (!text) return showToast('请输入留言内容');
        addComment(currentStationIndex, text);
        input.value = '';
        refreshComments();
        showToast('留言发布成功！');
    }

    function refreshComments() {
        const comments = getComments(currentStationIndex);
        const list = document.getElementById('commentList');
        const recent = comments.slice(0, 3);
        list.innerHTML = recent.length
            ? recent.map(c => `<li>${escapeHTML(c.text)}<span class="comment-time">${c.time}</span></li>`).join('')
            : '<li style="color:#b0a090;">还没有留言，快来写吧~</li>';
    }

    function escapeHTML(s) {
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

    window.playAudio = function() {
        const st = stationsData[currentStationIndex];
        if (!st.audioSrc || st.audioSrc === '') {
            showToast('🔊 音频文件尚未上传（占位）');
            return;
        }
        if (currentAudio) {
            currentAudio.pause();
            currentAudio = null;
        }
        currentAudio = new Audio(st.audioSrc);
        currentAudio.play().catch(() => showToast('播放失败'));
        const tipText = st.audioPlayingText || '正在播放音频...';
        showToast('🔊 ' + tipText);
    };

    window.toggleRecording = async function() {
        const btnRecord = document.getElementById('btnRecord');
        const statusEl = document.getElementById('recordStatus');
        const playbackDiv = document.getElementById('recordPlayback');
        const recordAudio = document.getElementById('recordAudio');

        if (mediaRecorder && mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
            clearInterval(recordTimer);
            btnRecord.textContent = '🎤 录下你的声音';
            statusEl.textContent = '';
            return;
        }

        if (recordAudio.src) {
            recordAudio.src = '';
            playbackDiv.style.display = 'none';
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) audioChunks.push(e.data);
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(audioChunks, { type: 'audio/webm' });
                recordAudio.src = URL.createObjectURL(blob);
                playbackDiv.style.display = 'flex';
                stream.getTracks().forEach(t => t.stop());
                btnRecord.textContent = '🎤 重新录制';
                statusEl.textContent = '';
            };

            mediaRecorder.start();
            recordStartTime = Date.now();
            btnRecord.textContent = '⏹ 停止录音';

            let remaining = MAX_RECORD_TIME;
            statusEl.textContent = `🔴 录音中... 剩余 ${remaining} 秒`;
            recordTimer = setInterval(() => {
                remaining = MAX_RECORD_TIME - Math.floor((Date.now() - recordStartTime) / 1000);
                if (remaining <= 0) {
                    mediaRecorder.stop();
                    clearInterval(recordTimer);
                    btnRecord.textContent = '🎤 录下你的声音';
                    statusEl.textContent = '⏰ 已达60秒上限';
                    return;
                }
                statusEl.textContent = `🔴 录音中... 剩余 ${remaining} 秒`;
            }, 1000);

        } catch (err) {
            showToast('无法访问麦克风，请检查权限');
            console.error(err);
        }
    };

    window.deleteRecording = function() {
        const recordAudio = document.getElementById('recordAudio');
        const playbackDiv = document.getElementById('recordPlayback');
        recordAudio.src = '';
        playbackDiv.style.display = 'none';
        document.getElementById('btnRecord').textContent = '🎤 录下你的声音';
        showToast('录音已删除');
    };

    function refreshCompletePage() {
        document.getElementById('certNameInput').value = getUserName();
        document.getElementById('certDate').textContent = new Date().toLocaleDateString('zh-CN', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    window.confirmCertName = function() {
        const name = document.getElementById('certNameInput').value.trim() || '研学参与者';
        setUserName(name);
        showToast('名字已更新：' + name);
    };

    window.savePoster = async function() {
        const cert = document.getElementById('certificateArea');
        showToast('正在生成海报…');
        try {
            if (typeof html2canvas === 'undefined') throw new Error('html2canvas未加载');
            const canvas = await html2canvas(cert, { backgroundColor: '#fefcf5', scale: 2 });
            const link = document.createElement('a');
            link.download = '喀什红色记忆_纪念证书.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
            showToast('海报已保存！');
        } catch (e) {
            showToast('请长按证书区域截图保存');
        }
    };

    window.shareCertificate = function() {
        if (navigator.share) {
            navigator.share({
                title: '喀什红色记忆',
                text: '我完成了喀什红色研学线全部十站！',
                url: window.location.href
            }).catch(() => {});
        } else {
            showToast('请截图分享朋友圈');
        }
    };

    function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(window.toastTimer);
        window.toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
    }

    function spawnParticles(el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const frag = document.createDocumentFragment();
        const emojis = ['⭐', '✨', '💫'];
        for (let i = 0; i < 15; i++) {
            const p = document.createElement('span');
            p.className = 'particle';
            p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            p.style.left = (cx + (Math.random() - 0.5) * 120) + 'px';
            p.style.top = (cy + (Math.random() - 0.5) * 40) + 'px';
            p.style.animationDuration = (0.8 + Math.random() * 1.4) + 's';
            frag.appendChild(p);
        }
        particlesContainer.appendChild(frag);
        setTimeout(() => { particlesContainer.innerHTML = ''; }, 2000);
    }

    window.navigateTo = navigateTo;
    window.openStationDetail = openStationDetail;
    window.lightUpStation = lightUpStation;
    window.continueJourney = continueJourney;
    window.closeModal = closeModal;
    window.submitComment = submitComment;

    pageCover.classList.add('active');
    pageCover.style.position = 'relative';
    pageCover.style.top = 'auto';
    pageCover.style.left = 'auto';
    pageCover.style.height = 'auto';
    pageCover.style.minHeight = '100vh';

    [pageMap, pageDetail, pageComplete].forEach(p => {
        p.classList.remove('active');
        p.style.position = 'absolute';
        p.style.top = '0'; p.style.left = '0';
        p.style.width = '100%'; p.style.height = '100%';
    });

    refreshMapView();
    refreshCompletePage();
    refreshDetailPage();
    console.log('🚩 喀什红色记忆 · 线上研学导览已就绪');
})();
