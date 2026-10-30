const APP_ORDER = ["bunsik", "cleaning", "company", "offgram", "elysia", "lottery", "chul", "animalbook", "block", "seoulMarble", "banana", "idleRpg", "rewind", "warfare"];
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
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.puzzle&hl=ko",
        stove: "https://store.onstove.com/ko/games/104860"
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
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.bunsik&hl=ko",
        itchio: "https://ggomilabs.itch.io/soyoung-bunsik"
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
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.warefare&hl=ko"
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
    },
    cleaning: {
        tagClass: "tag-cleaning",
        icon: "app_info/cleaning/icon.png",
        banner: "app_info/cleaning/screen_0.png",
        screenshots: [
            "app_info/cleaning/screen_0.png",
            "app_info/cleaning/screen_1.png",
            "app_info/cleaning/screen_2.png",
            "app_info/cleaning/screen_3.png",
            "app_info/cleaning/screen_4.png",
            "app_info/cleaning/screen_5.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensiclean_room&hl=ko",
        itchio: "https://ggomilabs.itch.io/cleaningup"
    },
    offgram: {
        tagClass: "tag-offgram",
        icon: "app_info/offgram/icon.png",
        banner: "app_info/offgram/screen_0.png",
        screenshots: [
            "app_info/offgram/screen_0.png",
            "app_info/offgram/screen_1.png",
            "app_info/offgram/screen_2.png",
            "app_info/offgram/screen_3.png",
            "app_info/offgram/screen_4.png",
            "app_info/offgram/screen_5.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.offgram&hl=ko"
    },
    lottery: {
        tagClass: "tag-lottery",
        icon: "app_info/lottery/icon.png",
        banner: "app_info/lottery/screen_0.png",
        screenshots: [
            "app_info/lottery/screen_0.png",
            "app_info/lottery/screen_1.png",
            "app_info/lottery/screen_2.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.Lotto&hl=ko"
    },
    seoulMarble: {
        tagClass: "tag-seoul-marble",
        icon: "app_info/seoul_marble/icon.png",
        banner: "app_info/seoul_marble/screen_0.png",
        screenshots: [
            "app_info/seoul_marble/screen_0.png",
            "app_info/seoul_marble/screen_1.png",
            "app_info/seoul_marble/screen_2.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.mable&hl=ko",
        itchio: "https://ggomilabs.itch.io/seoul-mable"
    },
    banana: {
        tagClass: "tag-banana",
        icon: "app_info/banana/icon.png",
        banner: "app_info/banana/screen_0.png",
        screenshots: [
            "app_info/banana/screen_0.png",
            "app_info/banana/screen_1.png",
            "app_info/banana/screen_2.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.banana&hl=ko"
    },
    idleRpg: {
        tagClass: "tag-idle-rpg",
        icon: "app_info/idle_rpg/icon.png",
        banner: "app_info/idle_rpg/screen_0.png",
        screenshots: [
            "app_info/idle_rpg/screen_0.png",
            "app_info/idle_rpg/screen_1.png",
            "app_info/idle_rpg/screen_2.png",
            "app_info/idle_rpg/screen_3.png",
            "app_info/idle_rpg/screen_4.png",
            "app_info/idle_rpg/screen_5.png",
            "app_info/idle_rpg/screen_6.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.idlerpg&hl=ko"
    },
    rewind: {
        tagClass: "tag-rewind",
        icon: "app_info/rewind/icon.png",
        banner: "app_info/rewind/screen_0.png",
        screenshots: [
            "app_info/rewind/screen_0.png",
            "app_info/rewind/screen_1.png",
            "app_info/rewind/screen_2.png",
            "app_info/rewind/screen_3.png",
            "app_info/rewind/screen_4.png"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.curios&hl=ko"
    },
    elysia: {
        tagClass: "tag-elysia",
        icon: "app_info/elysia/icon.jpg",
        banner: "app_info/elysia/screen_0.jpg",
        screenshots: [
            "app_info/elysia/screen_0.jpg",
            "app_info/elysia/screen_1.jpg",
            "app_info/elysia/screen_2.jpg",
            "app_info/elysia/screen_3.jpg"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.elysia&hl=ko"
    },
    animalbook: {
        tagClass: "tag-animalbook",
        icon: "app_info/animalbook/icon.jpg",
        banner: "app_info/animalbook/screen_0.jpg",
        screenshots: [
            "app_info/animalbook/screen_0.jpg",
            "app_info/animalbook/screen_1.jpg",
            "app_info/animalbook/screen_2.jpg",
            "app_info/animalbook/screen_3.jpg",
            "app_info/animalbook/screen_4.jpg"
        ],
        playstore: "https://play.google.com/store/apps/details?id=com.chensi.animalbook&hl=ko"
    }
};

const MESSAGES = {
    ko: {
        meta: {
            title: "꼬미랩스 | 게임과 앱 포트폴리오",
            description: "게임과 생활 앱을 만드는 꼬미랩스의 Google Play 등록작 14개를 소개합니다.",
            ogTitle: "꼬미랩스",
            ogDescription: "독창적인 게임과 실용적인 도구를 만드는 꼬미랩스의 쇼케이스입니다."
        },
        ui: {
            brandName: "꼬미랩스",
            navProjects: "Apps & Games",
            navAbout: "About",
            heroBadge: "Independent Developer",
            heroTitleLine1: "We Create",
            heroTitleLine2: "Immersive Games",
            heroTitleLine3: "& Useful Tools",
            heroSubtitle: "상상력을 자극하는 독창적인 게임과 일상의 건강을 챙기는 실용적인 도구까지, 유저에게 색다른 영감과 즐거움을 줄 수 있는 경험을 설계하고 개발합니다.",
            heroPrimaryCta: "출시작 둘러보기",
            heroSecondaryCta: "프로필 보기",
            statReleasedApps: "등록 앱",
            statStoreAvailability: "Store Availability",
            statGlobalValue: "Global",
            statMultilanguage: "Multi-language Support",
            projectsTitle: "Showcase Projects",
            projectsSubtitle: "Google Play에 등록된 게임과 앱 14개를 소개합니다. 카드를 눌러 상세 정보와 스크린샷을 확인해보세요.",
            aboutTitle: "About Developer",
            aboutText1: "안녕하세요! 모바일 게임과 유틸리티 앱을 만드는 꼬미랩스입니다. 재미있고 참신한 아이디어를 완성도 있는 제품으로 구현하며, 글로벌 유저를 위한 다국어 지원과 최적화에 힘쓰고 있습니다.",
            aboutText2: "캐주얼 타이쿤, 퍼즐, 액션 RPG부터 실생활에 유용한 웰빙 가이드 앱까지, 장르와 플랫폼의 경계를 허물며 새로운 창작 도전을 멈추지 않고 있습니다.",
            contactGithub: "GitHub Profile",
            contactEmail: "Email Contact",
            drawerDescriptionTitle: "App Description",
            drawerScreenshotsTitle: "Screenshots",
            drawerStoreTitle: "스토어",
            storeGooglePlay: "Google Play",
            itchAvailable: "itch.io에서 플레이",
            stoveAvailable: "STOVE에서 보기",
            storeAvailable: "GET IT ON",
            storeUnavailable: "Under Review",
            footerCopyright: "© 2026 꼬미랩스. All rights reserved.",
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

점점 더 몰려오는 손님들의 입맛과 대기 시간을 조율하며 빠르게 주문을 처리해야 합니다. 재료 업그레이드와 화구 확장을 통해 소영이네 분식집을 최고의 골목 맛집으로 키워보세요.`
            },
            warfare: {
                title: "마린 키우기",
                subtitle: "사령부는 응답하지 않는다! 외딴 SF 행성의 액션 RPG",
                category: "액션 RPG",
                summary: "사령부는 응답하지 않는다! 외딴 SF 행성의 최후의 마린이 되어 에일리언 군단을 돌파하는 SF 액션 RPG.",
        description: `통신은 두절되었고, 외계 생명체들의 파상 공세는 멈추지 않습니다.

최후의 마린이 되어 외딴 행성의 전장을 직접 돌파하세요. 무기와 방어 장비를 강화하고 전투마다 전술을 바꾸며, 끝없이 밀려오는 에일리언 군단을 격파해 외계 둥지를 정복하는 SF 액션 RPG입니다.`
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
            },
            cleaning: {
                title: "Cleaning Up! - 힐링 청소 게임",
                subtitle: "어질러진 공간을 정리하며 장소와 이야기를 발견하는 캐주얼 청소 게임",
                category: "시뮬레이션",
                summary: "원룸부터 사무실까지 다양한 공간을 청소하고, 정돈 전후의 시원한 변화를 경험하세요.",
                description: `다양한 장소를 하나씩 정리하며 청소의 상쾌함을 느껴보세요.

쓰레기를 줍고 얼룩을 닦으며 물건을 정리해 각 스테이지를 완료하세요. 새로운 장소를 열고 그곳에서 만나는 인물들의 이야기도 확인할 수 있습니다.`
            },
            offgram: {
                title: "오프그램 – 혼자 쓰는 SNS, AI 댓글 일기",
                subtitle: "팔로워나 공개 부담 없이 기록하고 AI 댓글을 받는 나만의 공간",
                category: "소셜",
                summary: "하루의 생각과 감정을 비공개로 기록하고, AI가 남기는 댓글을 확인해보세요.",
                description: `오프그램은 나만 볼 수 있는 비공개 SNS입니다.

팔로워나 공개 관객 없이 하루와 생각, 감정을 자유롭게 적어보세요. 글을 작성하면 AI가 댓글을 남기고, 여러 프로필을 만들어 서로 다른 이야기를 나누어 기록할 수 있습니다.`
            },
            lottery: {
                title: "즉석 복권",
                subtitle: "돈을 쓰지 않고 가볍게 즐기는 무료 스크래치 복권 게임",
                category: "보드",
                summary: "복권을 긁어 결과를 확인하고 새 복권을 이어서 즐기는 간단한 게임입니다.",
                description: `실제 복권 구매 없이 즉석 복권을 긁는 재미를 즐겨보세요.

복권을 긁어 당첨 여부를 확인하면 새로운 복권이 나타납니다. 부담 없이 간단하게 즐길 수 있는 무료 보드 게임입니다.`
            },
            seoulMarble: {
                title: "서울 마블 : 캐주얼 주사위 보드 게임",
                subtitle: "주사위를 굴리고 서울 곳곳을 돌며 승부하는 보드 게임",
                category: "보드",
                summary: "서울의 여러 지역을 여행하며 땅을 사고 자산을 키워 최후의 승자가 되어보세요.",
                description: `서울의 여러 지역을 무대로 주사위를 굴리고 다른 플레이어와 경쟁하세요.

부동산을 사고 자산을 키우되, 황금열쇠와 무인도, 자유여행 같은 특수 칸의 변수에 대비하세요. 파산을 피하고 마지막까지 살아남는 것이 목표입니다.`
            },
            banana: {
                title: "바나나 팡팡 : 클리커 방치형 바나나 게임",
                subtitle: "바나나를 키우고 성장 단계마다 달라지는 모습을 보는 방치형 게임",
                category: "캐주얼",
                summary: "터치하거나 잠시 놓아두며 바나나가 자라고 변하는 과정을 즐겨보세요.",
                description: `바나나를 터치하거나 그대로 두고 성장하는 모습을 지켜보세요.

바나나는 경험치를 얻어 성장하고 단계마다 모습이 달라집니다. 복잡한 조작이나 시스템 없이 짧은 시간에도 성장의 재미를 느낄 수 있습니다.`
            },
            idleRpg: {
                title: "방치형 RPG : 부활하는 마왕",
                subtitle: "자동 전투와 성장으로 부활하는 마왕에 맞서는 방치형 RPG",
                category: "RPG",
                summary: "전사의 자동 전투로 재화를 모으고 능력과 장비를 키워 마왕을 물리치세요.",
                description: `용사는 자동으로 전투하고 재화를 모읍니다. 모은 재화로 능력치와 기술, 장비를 강화해 더 강한 적에게 도전하세요.

던전에서 보상을 얻고 다섯 전사의 이야기를 만나보세요. 마왕은 쓰러져도 다시 부활합니다. 더 강해지는 마왕을 끝내 물리칠 수 있을까요?`
            },
            rewind: {
                title: "REWIND : 시간을 되살리는 유물 복원실",
                subtitle: "먼지와 녹을 걷어내 오래된 유물의 이야기를 되살리는 힐링 복원 게임",
                category: "시뮬레이션",
                summary: "유물을 손으로 복원하고 박물관에 전시하며 컬렉션을 채워보세요.",
                description: `잊힌 유물을 하나씩 복원하며 그 안에 담긴 이야기를 만나보세요.

붓으로 먼지를 털고 녹을 제거한 뒤, 유물을 돌려보고 확대하며 세밀하게 복원하세요. 완성한 유물은 박물관에 전시되고, 복원할수록 전시실이 채워집니다.`
            },
            elysia: {
                title: "앨리시아: 은퇴한 학살자 - 성장, 방치, RPG",
                subtitle: "작은 사건이 왕국과 신계까지 번져가는 판타지 스토리 RPG",
                category: "RPG",
                summary: "작은 사건이 왕국과 신계까지 번져간다. 스토리와 라이브 홈을 즐기는 성장 RPG입니다.",
                description: `은퇴 후 조용히 살아가던 한 소녀의 일상이 사소한 사건 하나로 뒤틀리기 시작합니다. 왕국과 충돌하고, 그녀를 이용하려는 세력과 맞서고, 마침내 신들까지 그녀의 앞을 가로막습니다.

전투 밖에서는 상황과 분위기에 따라 달라지는 다양한 라이브 홈 연출을 감상하세요. 캐릭터를 성장시키고 장비를 뽑고 강화해 귀여운 몬스터들이 기다리는 전장을 돌파하세요.`
            },
            animalbook: {
                title: "생생한 생물 대백과: 300종이 넘는 동물 공룡 그림책",
                subtitle: "동물·공룡·물속 생물 345종을 만나는 어린이 대백과",
                category: "교육",
                summary: "생생한 이미지와 쉬운 설명으로 동물, 공룡, 물속 생물 345종의 세계를 탐험해보세요.",
                description: `어린이들이 다양한 생물의 세계를 쉽고 재미있게 탐험할 수 있는 디지털 백과사전입니다.

• 동물 대백과 120종: 8개 카테고리로 서식지와 먹이, 생활 습성 알아보기
• 공룡과 고대 생물 대백과 90종: 5개 시대별 카테고리로 공룡과 화석 이야기 배우기
• 신비한 물속 생물 대백과 135종: 9개 카테고리로 바다와 강, 호수의 생물 만나기

화면 가득 펼쳐지는 이미지와 쉬운 설명으로, 책을 넘기듯 자신만의 속도로 읽을 수 있습니다.`
            }
        }
    },
    en: {
        meta: {
            title: "Ggomi Labs | Games and App Portfolio",
            description: "Explore all 14 Google Play apps and games by Ggomi Labs.",
            ogTitle: "Ggomi Labs",
            ogDescription: "A showcase of original games and practical tools built by Ggomi Labs."
        },
        ui: {
            brandName: "Ggomi Labs",
            navProjects: "Apps & Games",
            navAbout: "About",
            heroBadge: "Independent Developer",
            heroTitleLine1: "We Create",
            heroTitleLine2: "Immersive Games",
            heroTitleLine3: "& Useful Tools",
            heroSubtitle: "From original games that spark imagination to practical tools for everyday life, we design and build experiences that deliver fresh inspiration and fun.",
            heroPrimaryCta: "Explore Releases",
            heroSecondaryCta: "View Profile",
            statReleasedApps: "Google Play Apps",
            statStoreAvailability: "Store Availability",
            statGlobalValue: "Global",
            statMultilanguage: "Multi-language Support",
            projectsTitle: "Showcase Projects",
            projectsSubtitle: "Explore 14 games and apps on Google Play. Select a card for details and screenshots.",
            aboutTitle: "About Developer",
            aboutText1: "Hello, we're Ggomi Labs. We create mobile games and utility apps, turning distinctive ideas into polished products with multilingual support and optimization for players around the world.",
            aboutText2: "From casual tycoons, puzzles, and action RPGs to practical wellness guide apps, I keep exploring new creative territory across genres and platforms.",
            contactGithub: "GitHub Profile",
            contactEmail: "Email Contact",
            drawerDescriptionTitle: "App Description",
            drawerScreenshotsTitle: "Screenshots",
            drawerStoreTitle: "Get the game",
            storeGooglePlay: "Google Play",
            itchAvailable: "PLAY ON",
            stoveAvailable: "VIEW ON",
            storeAvailable: "GET IT ON",
            storeUnavailable: "Under Review",
            footerCopyright: "© 2026 Ggomi Labs. All rights reserved.",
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

As more customers rush in, you need to balance their patience and tastes while serving orders quickly. Upgrade ingredients and expand your kitchen to turn Soyoung's Snack Bar into the neighborhood favorite.`
            },
            warfare: {
                title: "Raise a Marine",
                subtitle: "Command breaks down on a remote sci-fi planet in this action RPG",
                category: "Action RPG",
                summary: "Fight through alien waves as the last marine on a remote sci-fi planet in a direct-combat action RPG.",
        description: `Communications are gone, and the alien assault never stops.

Become the last marine and push through the battlefield on a remote planet yourself. Upgrade weapons and defensive gear, adapt your tactics in each encounter, and wipe out endless alien forces to conquer their nests in this sci-fi action RPG.`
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
            },
            cleaning: {
                title: "Cleaning Up! - Relaxing Cleaning Game",
                subtitle: "Clean up messy spaces and discover new places and stories",
                category: "Simulation",
                summary: "Clean locations from studio apartments to offices and enjoy satisfying before-and-after transformations.",
                description: `Experience the refreshing joy of cleaning as you tidy up different locations.

Collect trash, wipe stains, and organize items to complete each stage. Unlock new places and discover stories about the people you meet there.`
            },
            offgram: {
                title: "Offgram – Private AI SNS",
                subtitle: "A private space to write freely and receive comments from AI",
                category: "Social",
                summary: "Write about your day and feelings privately, then see the comments AI leaves for you.",
                description: `Offgram is a private social space visible only to you.

Write about your day, thoughts, or feelings without followers or a public audience. AI comments on your posts, and multiple profiles let you keep different stories in separate spaces.`
            },
            lottery: {
                title: "Instant Lottery",
                subtitle: "A free scratch card game to enjoy without spending money",
                category: "Board",
                summary: "Scratch a ticket to reveal the result, then continue with a new one.",
                description: `Enjoy the fun of scratching instant lottery tickets without buying real ones.

Scratch to check the result and a new ticket will appear. A simple, free board game to enjoy casually.`
            },
            seoulMarble: {
                title: "Seoul Marble : Dice Board Game",
                subtitle: "Roll the dice and compete across different areas of Seoul",
                category: "Board",
                summary: "Travel around Seoul, buy properties, grow your assets, and aim to be the last player standing.",
                description: `Roll the dice across Seoul and compete against other players.

Buy properties and grow your assets while preparing for special spaces such as Golden Keys, Deserted Island, and Free Travel. Avoid bankruptcy and stay in the game until the end.`
            },
            banana: {
                title: "Banana Pang : Clicker Idle",
                subtitle: "An idle game about growing bananas and watching them change",
                category: "Casual",
                summary: "Tap or leave the game idle and watch bananas grow through different stages.",
                description: `Tap bananas or simply leave them alone and watch them grow.

Bananas gain experience and change appearance at each stage. Enjoy a sense of progress without complex controls or systems.`
            },
            idleRpg: {
                title: "Idle RPG : Reviving Demon King",
                subtitle: "An idle RPG where heroes battle the reviving Demon King",
                category: "RPG",
                summary: "Collect rewards through automatic battles, upgrade your heroes, and defeat the Demon King.",
                description: `Your warrior automatically battles enemies and collects rewards. Use them to upgrade stats, skills, and equipment before taking on stronger foes.

Earn more rewards in dungeons and meet five warriors through their stories. The Demon King returns stronger after each defeat. Can you stop the cycle?`
            },
            rewind: {
                title: "REWIND: Artifact Restoration",
                subtitle: "A relaxing restoration game that brings forgotten artifacts back to life",
                category: "Simulation",
                summary: "Restore artifacts by hand, display them in your museum, and build a growing collection.",
                description: `Bring forgotten artifacts back to life and uncover the stories they hold.

Brush away dust and remove rust, then rotate and zoom in to restore every detail. Display completed artifacts in your museum and fill its halls over time.`
            },
            elysia: {
                title: "Elysia: The Retired Slayer",
                subtitle: "A fantasy story RPG where a small incident reaches kingdoms and gods",
                category: "RPG",
                summary: "A small incident spirals into a clash with kingdoms and gods in this story-driven RPG.",
                description: `A young woman who left her violent past behind is living a quiet life, until one small incident turns her peaceful days upside down. She clashes with a kingdom, faces those who would use her, and eventually finds even the gods standing in her way.

Outside of battle, enjoy animated Live Home scenes that change with the situation and atmosphere. Develop your character, draw and enhance equipment, and fight through stages filled with charming monsters.`
            },
            animalbook: {
                title: "Living World Encyclopedia",
                subtitle: "Explore 345 animals, dinosaurs, and aquatic creatures in a visual encyclopedia",
                category: "Education",
                summary: "Discover 345 species through large, vivid images and child-friendly explanations.",
                description: `A digital encyclopedia that helps children discover the fascinating world of living creatures.

• Animal Encyclopedia, 120 species: explore 8 categories on habitats, diets, and behavior
• Dinosaur & Prehistoric Life Encyclopedia, 90 species: explore 5 time-period categories and learn from fossils
• Underwater Life Encyclopedia, 135 species: explore 9 categories of creatures from oceans, rivers, and lakes

Large images and clear descriptions let young explorers browse at their own pace, just like turning the pages of a book.`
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
            <article class="app-card" data-app="${appKey}" id="card-${appKey}" style="--accent-color: var(--color-${appKey.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}-rgb)">
                <div class="card-glow"></div>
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
    const itchBtn = document.getElementById("btn-itchio");
    const stoveBtn = document.getElementById("btn-stove");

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

    if (app.itchio) {
        itchBtn.href = app.itchio;
        itchBtn.hidden = false;
    } else {
        itchBtn.removeAttribute("href");
        itchBtn.hidden = true;
    }

    if (app.stove) {
        stoveBtn.href = app.stove;
        stoveBtn.hidden = false;
    } else {
        stoveBtn.removeAttribute("href");
        stoveBtn.hidden = true;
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
