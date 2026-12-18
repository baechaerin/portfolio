$(function(){

    introMotion = gsap.timeline({
        onComplete:function(){
            $('.loading').remove();
        }
    })

    introMotion.to('.loading .txt1 i',{
        delay:1,
        yPercent:-100,
        stagger:0.1
    })
    introMotion.to('.loading .txt2 i',{
        yPercent:-100,
        stagger:0.1
    })
    introMotion.to('.loading .txt2 i',{
        yPercent:-200,
        stagger:0.1
    })
    introMotion.to('.loading .txt3 i',{
        yPercent:-100,
        stagger:0.1
    })
    introMotion.to('.loading .txt3 i',{
        yPercent:-200,
        stagger:0.1
    })
    introMotion.to('.loading .txt4 i',{
        yPercent:-100,
        stagger:0.1
    })
    introMotion.to('.loading',{
        scale:5,
        opacity:0,
        filter:'blur(16px)'
    })


    gsap.to('.sc-visual .deco1',{
        scrollTrigger:{
            trigger:".sc-visual",
            start:"0% 0%",
            end:"100% 0%",
            // markers:true,
            scrub:1,
        },
        yPercent:20,
    })

    sc01 = gsap.timeline({
        scrollTrigger:{
            trigger:".sc-01 .img-box",
            start:"0% 0%",
            end:"100% 0%",
            // markers:true,
            scrub:1,
            // pin:true,
        },
    })

    sc01.addLabel('a')
    sc01.to('.sc-01 .img-box img',{
        scale:0.8,
        opacity:0,
    },'a')
    sc01.to('.sc-01 .img-box .txt',{
        xPercent:-200,
    },'a')

     // ===== 상단 히어로 =====
    gsap.registerPlugin(ScrollTrigger);

    introMotion.from('.sc-hero .hero-title .line span', {
        yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.12,
    }, '-=0.2');
    introMotion.from('.sc-hero .hero-label, .sc-hero .hero-desc, .sc-hero .hero-scroll', {
        opacity: 0, y: 20, duration: 0.8, stagger: 0.1,
    }, '-=0.6');

    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    if (!isMobile) {
        // PC: 화면 고정 + GIF가 화면 가득 커짐
        const heroMedia = gsap.timeline({
            scrollTrigger: {
                trigger: '.sc-hero .hero-media',
                start: 'top top',
                end: '+=100%',
                pin: true,
                scrub: 1,
            },
        });
        heroMedia.to('.sc-hero .hero-media .media-box', {
            clipPath: 'inset(0% 0% round 0rem)', ease: 'none',
        });
        heroMedia.from('.sc-hero .hero-media .media-box img', {
            scale: 1.25, ease: 'none',
        }, 0);
    } else {
        // 모바일: 화면 고정 + GIF 크기에서 시작해 화면 가득 채움
        ScrollTrigger.config({ ignoreMobileResize: true });

        const box = document.querySelector('.sc-hero .hero-media .media-box');
        const startClip = () => {
            const w = box.offsetWidth, h = box.offsetHeight;
            const gifH = w * 564 / 800;
            const y = Math.max(0, (h - gifH) / 2 / h * 100);
            return `inset(${y}% 5% round 1.2rem)`;
        };

        gsap.fromTo(box,
            { clipPath: startClip },
            {
                clipPath: 'inset(0% 0% round 0rem)',
                ease: 'none',
                scrollTrigger: {
                    trigger: '.sc-hero .hero-media',
                    start: 'top top',
                    end: '+=100%',
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            }
        );
    }

    gsap.to('.sc-hero .hero-title', {
        yPercent: -20,
        scrollTrigger: {
            trigger: '.sc-hero .hero-text',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
        },
    });
    

})