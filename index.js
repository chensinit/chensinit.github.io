const APP_ORDER = ["company", "block", "bunsik", "warfare", "chul"];
const DEFAULT_LANG = "ko";
const LANGUAGE_STORAGE_KEY = "chensinit-language";

const APP_DATA = {
    company: {
        tagClass: "tag-company",
        icon: "app_info/company/icon.jpg",
        banner: "app_info/company/top_resized.jpg",
        screenshots: [
            "app_info/company/kor_00.jpg",
            "app_info/company/kor_01.jpg",
            "app_info/company/kor_02.jpg",
            "app_info/company/kor_03.jpg",
            "app_info/company/kor_04.jpg"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.company&hl=ko"
    },
    block: {
        tagClass: "tag-block",
        icon: "app_info/block/icon.jpg",
        banner: "app_info/block/top_banner.jpg",
        screenshots: [
            "app_info/block/screen_0.jpg",
            "app_info/block/screen_1.jpg",
            "app_info/block/screen_2.jpg",
            "app_info/block/screen_3.jpg",
            "app_info/block/screen_4.jpg",
            "app_info/block/screen_5.jpg"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.puzzle&hl=ko"
    },
    bunsik: {
        tagClass: "tag-bunsik",
        icon: "app_info/bunsik/icon.jpg",
        banner: "app_info/bunsik/banner.jpg",
        screenshots: [
            "app_info/bunsik/screen_kor_00.jpg",
            "app_info/bunsik/screen_kor_01.jpg",
            "app_info/bunsik/screen_kor_02.jpg",
            "app_info/bunsik/screen_kor_03.jpg",
            "app_info/bunsik/screen_kor_04.jpg"
        ],
        playstore: null
    },
    warfare: {
        tagClass: "tag-warfare",
        icon: "app_info/warfare/icon.jpg",
        banner: "app_info/warfare/banner_top_kor_resized.jpg",
        screenshots: [
            "app_info/warfare/kor01.jpg",
            "app_info/warfare/kor02.jpg",
            "app_info/warfare/kor03.jpg",
            "app_info/warfare/kor04.jpg"
        ],
        playstore: null
    },
    chul: {
        tagClass: "tag-chul",
        icon: "app_info/철들었네/icon.jpg",
        banner: "app_info/철들었네/banner_resized.jpg",
        screenshots: [
            "app_info/철들었네/kor00.jpg",
            "app_info/철들었네/kor01.jpg",
            "app_info/철들었네/kor02.jpg",
            "app_info/철들었네/kor03.jpg",
            "app_info/철들었네/kor04.jpg"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.inseason&hl=ko"
    }
};

const MESSAGES = {
    ko: {
        meta: {
            title: "Chensinit Studio | 게임과 앱 포트폴리오",
            description: "주식회사 로그라이크, 누군가 다녀간 자리, 소영이네 분식, 마린 키우기, 철들었네까지 Chensinit 스튜디오의 대표작을 소개하는 공식 포트폴리오 사이트입니다.",
            ogTitle: "Chensinit Studio",
            ogDescription: "독창적인 게임과 실용적인 도구를 만드는 Chensinit 스튜디오의 쇼케이스입니다."
        },
        ui: {
            navProjects: "Apps & Games",
            navAbout: "About",
            heroBadge: "Independent Developer",
            heroTitleLine1: "We Create",
            heroTitleLine2: "Immersive Games",
            heroTitleLine3: "& Useful Tools",
            heroSubtitle: "상상력을 자극하는 독창적인 게임과 일상의 건강을 챙기는 실용적인 도구까지, 유저에게 색다른 영감과 즐거움을 줄 수 있는 경험을 설계하고 개발합니다.",
            heroPrimaryCta: "출시작 둘러보기",
            heroSecondaryCta: "프로필 보기",
            statReleasedApps: "Released Apps",
            statStoreAvailability: "Store Availability",
            statGlobalValue: "Global",
            statMultilanguage: "Multi-language Support",
            projectsTitle: "Showcase Projects",
            projectsSubtitle: "출시된 5개의 대표 앱과 게임들을 소개합니다. 카드를 클릭하여 자세한 정보와 스크린샷을 확인해보세요.",
            aboutTitle: "About Developer",
            aboutText1: "안녕하세요! 모바일 게임 및 유틸리티 앱을 개발하는 1인 개발자 Chensinit입니다. 재미있고 참신한 아이디어를 빠르고 밀도 있게 구현하는 데 흥미를 가지고 있으며, 글로벌 유저들이 모두 즐길 수 있도록 다국어 지원 및 최적화에 힘쓰고 있습니다.",
            aboutText2: "캐주얼 타이쿤, 퍼즐, 액션 RPG부터 실생활에 유용한 웰빙 가이드 앱까지, 장르와 플랫폼의 경계를 허물며 새로운 창작 도전을 멈추지 않고 있습니다.",
            contactGithub: "GitHub Profile",
            contactEmail: "Email Contact",
            drawerDescriptionTitle: "App Description",
            drawerScreenshotsTitle: "Screenshots",
            drawerStoreTitle: "Google Play",
            storeGooglePlay: "Google Play",
            storeAvailable: "GET IT ON",
            storeUnavailable: "Under Review",
            footerCopyright: "© 2026 Chensinit Studio. All rights reserved.",
            footerNote: "Designed and built with premium modern web aesthetics.",
            viewDetail: "자세히 보기",
            previousScreenshot: "이전 스크린샷",
            nextScreenshot: "다음 스크린샷"
        },
        apps: {
            company: {
                title: "주식회사 로그라이크: 빠른 회사 키우기",
                subtitle: "심부름센터에서 우주기업까지 성장하는 간단한 회사 경영 로그라이크",
                category: "로그라이크",
                summary: "심부름센터에서 우주기업까지 성장하는 간단한 회사 경영 로그라이크. 직원을 고용하고 의뢰를 성공시키며 회사를 키워보세요.",
                description: `작은 심부름센터에서 시작해 우주를 개발하는 기업까지 성장하세요.

주식회사 로그라이크는 직원을 고용하고, 의뢰를 선택하고, 한 해의 성과를 결산하며 회사를 키워나가는 간단한 회사 경영 로그라이크 게임입니다. 처음에는 나무 위 고양이를 구하거나 잃어버린 물건을 찾는 작은 의뢰부터 시작해 점차 연구 개발, 우주 개발 등 더 큰 프로젝트에 도전하게 됩니다.

■ 게임 특징
• 심부름센터에서 우주 개발 기업까지 이어지는 회사 성장
• 나무 위 고양이 구하기부터 우주 개발까지 다양한 프로젝트
• 매년 4개의 의뢰를 수행하는 간단하고 빠른 진행 방식
• 성공률, 보상, 필요 능력을 비교하는 전략적 의뢰 선택
• 개성 있는 직원 채용과 진급 및 사훈 시스템
• 폐업해도 성장 노하우가 계승되는 로그라이크 구조`
            },
            block: {
                title: "누군가 다녀간 자리 : 3매칭 퍼즐 게임",
                subtitle: "귀여운 캐릭터들과 함께 즐기는 스토리형 3매칭 퍼즐 배틀!",
                category: "퍼즐",
                summary: "귀여운 캐릭터들과 함께 즐기는 스토리형 3매칭 퍼즐 배틀! 스테이지를 격파하고 숨겨진 미스터리한 스토리를 해금해보세요.",
                description: `귀여운 캐릭터들과 함께하는 스토리형 3매칭 퍼즐 배틀!
하트, 별, 물방울 등 다양한 블록을 맞추고 콤보를 이어가며 스테이지를 클리어하세요.

상대 캐릭터와의 대결을 통해 새로운 이야기가 열리고, 플레이할수록 다양한 일러스트와 음악을 수집할 수 있습니다. 밝은 학교를 배경으로 펼쳐지는 캐릭터들의 만남 뒤에 숨겨진 미스터리를 풀어보세요.

■ 게임 특징
• 간단하게 즐길 수 있는 3매칭 퍼즐 배틀
• 개성 있는 캐릭터들과의 스테이지 대결
• 하트, 별, 물방울 등 귀여운 블록과 전략 아이템
• 스테이지마다 이어지는 흥미로운 캐릭터 스토리
• 플레이할수록 열리는 아름다운 일러스트와 음악 수집
• 밝은 학교 분위기의 캐주얼 미스터리`
            },
            bunsik: {
                title: "소영이네 분식",
                subtitle: "침샘을 자극하는 타임어택 요리 시뮬레이션",
                category: "타이쿤",
                summary: "멀티 화구로 바쁘게 요리하는 떡볶이, 라면 타이쿤! 침샘을 자극하는 본격 고전 분식집 경영 요리 게임.",
                description: `추억의 분식집 사장님이 되어 보세요!
떡볶이, 라면, 오뎅 등 군침 도는 대표 분식 메뉴들을 멀티 화구에서 조리하는 손가락 바쁜 타임 타이쿤 게임입니다.

점점 더 몰려오는 손님들의 입맛과 대기 시간을 조율하며 빠르게 주문을 처리해야 합니다. 재료 업그레이드와 화구 확장을 통해 소영이네 분식집을 최고의 골목 맛집으로 키워보세요.
(※ 현재 구글 플레이스토어 출시 검토 중인 작품입니다.)`
            },
            warfare: {
                title: "마린 키우기",
                subtitle: "사령부는 응답하지 않는다! 외딴 SF 행성의 액션 RPG",
                category: "액션 RPG",
                summary: "사령부는 응답하지 않는다! 외딴 SF 행성의 최후의 마린이 되어 에일리언 군단을 돌파하는 SF 액션 RPG.",
                description: `통신은 두절되었고, 외계 생명체들의 파상 공세는 멈추지 않습니다.

최후의 마린이 되어 외딴 행성의 전장을 직접 돌파하세요. 무기와 방어 장비를 강화하고 전투마다 전술을 바꾸며, 끝없이 밀려오는 에일리언 군단을 격파해 외계 둥지를 정복하는 SF 액션 RPG입니다.
(※ 현재 구글 플레이스토어 출시 검토 중인 작품입니다.)`
            },
            chul: {
                title: "철들었네 : 한국 제철 식료품 검색과 월별 달력",
                subtitle: "한국 기준 제철 식료품을 검색하고, 이번 달 추천과 12개월 제철표로 한눈에 확인하세요.",
                category: "유틸리티",
                summary: "한국 기준 제철 식료품을 검색하고, 이번 달 추천과 12개월 제철표로 한눈에 확인하여 건강한 밥상을 만드세요.",
                description: `철들었네는 한국 기준 제철 식료품을 쉽고 깔끔하게 확인할 수 있는 건강 정보 앱입니다.
채소, 과일, 수산물의 제철 시기를 복잡한 설명 없이 깔끔하게 정리해 보여줍니다.

레시피나 쇼핑 유도보다, 제철 정보 자체를 보기 쉽게 정리하는 데 집중합니다. 오늘 뭐가 제철인지, 특정 식료품은 언제가 좋은지, 여러 식료품의 제철 시기가 어떻게 다른지 간단히 확인해보세요.

■ 주요 기능
• 식료품 검색: 꽃게, 굴, 복숭아, 배추처럼 궁금한 식료품을 빠르게 탐색
• 이번달 제철 보기: 선택한 월에 좋은 식료품을 과일/채소/수산물별로 정렬
• 12개월 제철표: 제철 시작, 제철, 절정 시기를 월별 색상 그래프로 한눈에 비교
• 카테고리별 탐색: 전체, 제철, 수산물, 채소, 과일별 간편 둘러보기`
            }
        }
    },
    en: {
        meta: {
            title: "Chensinit Studio | Games and App Portfolio",
            description: "The official portfolio site for Chensinit Studio, featuring Company Roguelike, Someone Was Here, Soyoung's Snack Bar, Raise a Marine, and In Season Korea.",
            ogTitle: "Chensinit Studio",
            ogDescription: "A showcase of original games and practical tools built by Chensinit Studio."
        },
        ui: {
            navProjects: "Apps & Games",
            navAbout: "About",
            heroBadge: "Independent Developer",
            heroTitleLine1: "We Create",
            heroTitleLine2: "Immersive Games",
            heroTitleLine3: "& Useful Tools",
            heroSubtitle: "From original games that spark imagination to practical tools for everyday life, we design and build experiences that deliver fresh inspiration and fun.",
            heroPrimaryCta: "Explore Releases",
            heroSecondaryCta: "View Profile",
            statReleasedApps: "Released Apps",
            statStoreAvailability: "Store Availability",
            statGlobalValue: "Global",
            statMultilanguage: "Multi-language Support",
            projectsTitle: "Showcase Projects",
            projectsSubtitle: "Explore five featured apps and games. Click any card to open detailed information and screenshots.",
            aboutTitle: "About Developer",
            aboutText1: "Hello, I'm Chensinit, a solo developer creating mobile games and utility apps. I enjoy turning distinctive ideas into polished products quickly, with strong focus on multilingual support and optimization for global players.",
            aboutText2: "From casual tycoons, puzzles, and action RPGs to practical wellness guide apps, I keep exploring new creative territory across genres and platforms.",
            contactGithub: "GitHub Profile",
            contactEmail: "Email Contact",
            drawerDescriptionTitle: "App Description",
            drawerScreenshotsTitle: "Screenshots",
            drawerStoreTitle: "Google Play",
            storeGooglePlay: "Google Play",
            storeAvailable: "GET IT ON",
            storeUnavailable: "Under Review",
            footerCopyright: "© 2026 Chensinit Studio. All rights reserved.",
            footerNote: "Designed and built with premium modern web aesthetics.",
            viewDetail: "View Details",
            previousScreenshot: "Previous screenshot",
            nextScreenshot: "Next screenshot"
        },
        apps: {
            company: {
                title: "Company Roguelike: Grow Fast",
                subtitle: "A streamlined business roguelike from odd jobs to a space corporation",
                category: "Roguelike",
                summary: "Grow a tiny errand agency into a space-scale enterprise. Hire employees, choose contracts, and build your company run after run.",
                description: `Start with a tiny errand service and grow into a company that reaches space.

Company Roguelike is a streamlined business management roguelike where you hire employees, choose contracts, review yearly performance, and steadily expand your company. You begin with small jobs like rescuing cats from trees or finding lost items, then move on to larger projects such as research, development, and space exploration.

■ Features
• Company growth from local errands to space development
• Projects ranging from tiny requests to major expansion plans
• Fast yearly progression built around four contracts per year
• Strategic contract choices based on success rate, reward, and required skills
• Distinct staff hiring, promotion, and company motto systems
• Roguelike progression where know-how carries into the next run`
            },
            block: {
                title: "Someone Was Here: Match-3 Puzzle",
                subtitle: "A story-driven match-3 puzzle battle with charming characters",
                category: "Puzzle",
                summary: "Match cute blocks, clear stages, and unlock a mysterious story hidden behind bright school-life encounters.",
                description: `A story-driven match-3 puzzle battle with a cast of charming characters.
Match hearts, stars, droplets, and more to build combos and clear each stage.

As you face rival characters, new story scenes open up, and continued play unlocks illustrations and music. Uncover the mystery hidden behind the cheerful school setting and its unusual encounters.

■ Features
• Easy-to-pick-up match-3 puzzle battles
• Stage-based battles against memorable characters
• Cute blocks such as hearts, stars, and droplets plus strategic items
• Ongoing story scenes tied to each stage
• Unlockable illustrations and music as you progress
• A casual mystery tone set in a bright school atmosphere`
            },
            bunsik: {
                title: "Soyoung's Snack Bar",
                subtitle: "A time-attack cooking sim packed with nostalgic street food",
                category: "Tycoon",
                summary: "Cook tteokbokki, ramen, and more across multiple burners in a hectic retro snack bar management game.",
                description: `Become the owner of a nostalgic Korean snack bar.
Cook iconic menu items like tteokbokki, ramen, and fish cakes across multiple burners in a fast-paced time-attack tycoon.

As more customers rush in, you need to balance their patience and tastes while serving orders quickly. Upgrade ingredients and expand your kitchen to turn Soyoung's Snack Bar into the neighborhood favorite.
(Currently under review for Google Play release.)`
            },
            warfare: {
                title: "Raise a Marine",
                subtitle: "Command breaks down on a remote sci-fi planet in this action RPG",
                category: "Action RPG",
                summary: "Fight through alien waves as the last marine on a remote sci-fi planet in a direct-combat action RPG.",
                description: `Communications are gone, and the alien assault never stops.

Become the last marine and push through the battlefield on a remote planet yourself. Upgrade weapons and defensive gear, adapt your tactics in each encounter, and wipe out endless alien forces to conquer their nests in this sci-fi action RPG.
(Currently under review for Google Play release.)`
            },
            chul: {
                title: "In Season Korea: Seasonal Food Search and Calendar",
                subtitle: "Search Korean seasonal ingredients and browse monthly picks with a 12-month overview",
                category: "Utility",
                summary: "Search seasonal ingredients in Korea, check monthly recommendations, and compare the full 12-month calendar at a glance.",
                description: `In Season Korea is a clean and simple seasonal ingredient guide based on Korean produce cycles.
It organizes the best timing for vegetables, fruits, and seafood without cluttered explanations.

Rather than focusing on recipes or shopping prompts, it prioritizes making seasonal information easy to browse. Quickly check what is in season today, when a specific ingredient is best, and how the peak windows differ across multiple foods.

■ Features
• Ingredient search for items such as blue crab, oyster, peach, or napa cabbage
• Monthly in-season view sorted by fruits, vegetables, and seafood
• A 12-month chart showing start, in-season, and peak periods with color-coded graphs
• Category browsing across all, in-season, seafood, vegetables, and fruits`
            }
        }
    }
};

let currentLang = DEFAULT_LANG;
let currentAppKey = null;
let updateCarouselButtons = () => {};

const getSavedLanguage = () => {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved && MESSAGES[saved] ? saved : DEFAULT_LANG;
};

const getUiText = (key) => MESSAGES[currentLang].ui[key] || "";
const getAppText = (appKey) => MESSAGES[currentLang].apps[appKey];

const applyMetaText = () => {
    const { meta } = MESSAGES[currentLang];
    document.documentElement.lang = currentLang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]').setAttribute("content", meta.description);
    document.querySelector('meta[property="og:title"]').setAttribute("content", meta.ogTitle);
    document.querySelector('meta[property="og:description"]').setAttribute("content", meta.ogDescription);
};

const applyStaticText = () => {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = getUiText(key);
    });

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const closeBtn = document.getElementById("drawer-close");

    if (prevBtn) prevBtn.setAttribute("aria-label", getUiText("previousScreenshot"));
    if (nextBtn) nextBtn.setAttribute("aria-label", getUiText("nextScreenshot"));
    if (closeBtn) closeBtn.setAttribute("aria-label", currentLang === "ko" ? "상세 보기 닫기" : "Close details");
};

const renderAppCards = () => {
    const grid = document.getElementById("apps-grid");

    grid.innerHTML = APP_ORDER.map((appKey) => {
        const app = APP_DATA[appKey];
        const text = getAppText(appKey);

        return `
            <article class="app-card" data-app="${appKey}" id="card-${appKey}">
                <div class="card-glow" style="--accent-color: var(--color-${appKey === "chul" ? "chul" : appKey}-rgb)"></div>
                <div class="app-card-content">
                    <div class="app-card-header">
                        <img src="${app.icon}" alt="${text.title}" class="app-card-icon" loading="lazy">
                        <div class="app-card-meta">
                            <span class="tag ${app.tagClass}">${text.category}</span>
                            <h3 class="app-card-title">${text.title}</h3>
                        </div>
                    </div>
                    <p class="app-card-summary">${text.summary}</p>
                    <div class="app-card-footer">
                        <span class="view-detail-btn">${getUiText("viewDetail")} <i class="fa-solid fa-arrow-right"></i></span>
                    </div>
                </div>
            </article>
        `;
    }).join("");
};

const setupCardGlowEffect = () => {
    const cards = document.querySelectorAll(".app-card");

    cards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
};

const renderDrawer = () => {
    if (!currentAppKey) return;

    const app = APP_DATA[currentAppKey];
    const text = getAppText(currentAppKey);
    const drawerBanner = document.getElementById("drawer-banner");
    const drawerIcon = document.getElementById("drawer-icon");
    const drawerTitle = document.getElementById("drawer-app-title");
    const drawerSubtitle = document.getElementById("drawer-app-subtitle");
    const drawerTags = document.getElementById("drawer-tags");
    const drawerDesc = document.getElementById("drawer-desc");
    const carouselTrack = document.getElementById("carousel-track");
    const carouselTrackWrapper = document.getElementById("carousel-track-wrapper");
    const playStoreBtn = document.getElementById("btn-playstore");

    drawerBanner.src = app.banner;
    drawerBanner.alt = `${text.title} banner`;
    drawerIcon.src = app.icon;
    drawerIcon.alt = `${text.title} icon`;
    drawerTitle.textContent = text.title;
    drawerSubtitle.textContent = text.subtitle;
    drawerDesc.textContent = text.description;
    drawerTags.innerHTML = `<span class="tag ${app.tagClass}">${text.category}</span>`;

    if (app.playstore) {
        playStoreBtn.href = app.playstore;
        playStoreBtn.classList.remove("disabled");
        playStoreBtn.style.pointerEvents = "auto";
        playStoreBtn.querySelector(".store-btn-sub").textContent = getUiText("storeAvailable");
    } else {
        playStoreBtn.removeAttribute("href");
        playStoreBtn.classList.add("disabled");
        playStoreBtn.style.pointerEvents = "none";
        playStoreBtn.querySelector(".store-btn-sub").textContent = getUiText("storeUnavailable");
    }

    carouselTrack.innerHTML = "";
    app.screenshots.forEach((src) => {
        const item = document.createElement("div");
        item.className = "carousel-item";

        const img = document.createElement("img");
        img.src = src;
        img.alt = `${text.title} screenshot`;
        img.loading = "lazy";

        img.addEventListener("load", () => {
            item.classList.toggle("landscape", img.naturalWidth > img.naturalHeight);
            updateCarouselButtons();
        });

        item.appendChild(img);
        carouselTrack.appendChild(item);
    });

    carouselTrackWrapper.scrollLeft = 0;
    updateCarouselButtons();
};

const openDrawer = (appKey) => {
    currentAppKey = appKey;
    renderDrawer();

    const drawer = document.getElementById("app-drawer");
    const overlay = document.getElementById("drawer-overlay");

    drawer.classList.add("active");
    overlay.classList.add("active");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
};

const closeDrawer = () => {
    const drawer = document.getElementById("app-drawer");
    const overlay = document.getElementById("drawer-overlay");

    drawer.classList.remove("active");
    overlay.classList.remove("active");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
};

const setupDrawerController = () => {
    const closeBtn = document.getElementById("drawer-close");
    const overlay = document.getElementById("drawer-overlay");
    const appsGrid = document.getElementById("apps-grid");

    appsGrid.addEventListener("click", (event) => {
        const card = event.target.closest(".app-card");
        if (!card) return;
        openDrawer(card.dataset.app);
    });

    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);

    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && document.getElementById("app-drawer").classList.contains("active")) {
            closeDrawer();
        }
    });
};

const setupCarouselControls = () => {
    const trackWrapper = document.getElementById("carousel-track-wrapper");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");

    if (!trackWrapper || !prevBtn || !nextBtn) return;

    const getScrollStep = () => Math.max(trackWrapper.clientWidth * 0.8, 220);

    updateCarouselButtons = () => {
        const maxScrollLeft = trackWrapper.scrollWidth - trackWrapper.clientWidth;
        const isScrollable = maxScrollLeft > 4;

        prevBtn.disabled = !isScrollable || trackWrapper.scrollLeft <= 4;
        nextBtn.disabled = !isScrollable || trackWrapper.scrollLeft >= maxScrollLeft - 4;
        prevBtn.classList.toggle("is-hidden", !isScrollable);
        nextBtn.classList.toggle("is-hidden", !isScrollable);
    };

    prevBtn.addEventListener("click", () => {
        trackWrapper.scrollBy({
            left: -getScrollStep(),
            behavior: "smooth"
        });
    });

    nextBtn.addEventListener("click", () => {
        trackWrapper.scrollBy({
            left: getScrollStep(),
            behavior: "smooth"
        });
    });

    trackWrapper.addEventListener("scroll", updateCarouselButtons);
    window.addEventListener("resize", updateCarouselButtons);
    updateCarouselButtons();
};

const updateLanguageButtons = () => {
    document.querySelectorAll(".lang-btn").forEach((button) => {
        button.classList.toggle("active", button.dataset.lang === currentLang);
    });
};

const setLanguage = (lang) => {
    if (!MESSAGES[lang]) return;

    currentLang = lang;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);

    applyMetaText();
    applyStaticText();
    renderAppCards();
    setupCardGlowEffect();
    updateLanguageButtons();

    if (currentAppKey && document.getElementById("app-drawer").classList.contains("active")) {
        renderDrawer();
    }
};

const setupLanguageSwitcher = () => {
    document.querySelectorAll(".lang-btn").forEach((button) => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });
};

document.addEventListener("DOMContentLoaded", () => {
    currentLang = getSavedLanguage();

    setupDrawerController();
    setupCarouselControls();
    setupLanguageSwitcher();
    setLanguage(currentLang);
});
