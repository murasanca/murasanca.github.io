document.addEventListener("contextmenu",event=>event.preventDefault());document.addEventListener("dragstart",event=>event.preventDefault());
const setupHome=async()=>{if(document.fonts?.ready)await document.fonts.ready;const name=document.querySelector('.identity h1'),title=document.querySelector('.identity .title'),logo=document.querySelector('.center-logo'),handle=document.querySelector('.identity .handle');if(name&&title&&logo&&handle){const titleRatio=name.getBoundingClientRect().width/title.getBoundingClientRect().width;title.style.fontSize=`${parseFloat(getComputedStyle(title).fontSize)*titleRatio}px`;const handleRatio=logo.getBoundingClientRect().width/handle.getBoundingClientRect().width;handle.style.fontSize=`${parseFloat(getComputedStyle(handle).fontSize)*handleRatio}px`}
const marquee=document.querySelector('[data-marquee]'),track=marquee?.querySelector('.marquee-track');if(!marquee||!track||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const originals=[...track.children];originals.forEach(link=>{const clone=link.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.tabIndex=-1;track.append(clone)});const distance=track.children[originals.length].offsetLeft-track.children[0].offsetLeft;let offset=0,previous=performance.now(),pointerX=-1,pointerY=-1,active=null;addEventListener('pointermove',event=>{pointerX=event.clientX;pointerY=event.clientY},{passive:true});addEventListener('pointerleave',()=>{pointerX=-1;pointerY=-1},{passive:true});const normalSpeed=36,hoverSpeed=normalSpeed/1.618;const frame=now=>{const delta=Math.min(34,now-previous);previous=now;const beneath=pointerX>=0?document.elementFromPoint(pointerX,pointerY)?.closest('.marquee-track a'):null;if(beneath!==active){active?.classList.remove('is-under-pointer');beneath?.classList.add('is-under-pointer');active=beneath}const slow=Boolean(beneath);offset=(offset+(slow?hoverSpeed:normalSpeed)*delta/1000)%distance;track.style.transform=`translate3d(${-offset}px,0,0)`;requestAnimationFrame(frame)};requestAnimationFrame(frame)};setupHome();
const data = [
    {
        text: 'Countdown Privacy Policy',
        title: 'Countdown Privacy Policy',
        url: '/PrivacyPolicyCountdown/',
    },
    {
        text: 'Murat Sancak Computer Engineer Software Developer',
        title: 'Home',
        url: '/',
    },
    {
        text: 'Nocturne Privacy Policy',
        title: 'Nocturne Privacy Policy',
        url: '/PrivacyPolicyNocturne/',
    },
    {
        text: 'OpenQR Privacy Policy',
        title: 'OpenQR Privacy Policy',
        url: '/PrivacyPolicyOpenQR/',
    },
    {
        text: 'Website Terms Conditions',
        title: 'Website Terms And Conditions Of Use',
        url: '/WebsiteTermsAndConditionsOfUse/',
    },
], q = document.querySelector('[data-search]'), out = document.querySelector('[data-results]');
if (q && out)
{
    const initial = new URLSearchParams(location.search).get('q');
    if (initial) q.value = initial;
    const render = () =>
    {
        const term = q.value.trim().toLocaleLowerCase();
        const found = data.filter(item =>
            item.title === 'Home' || !term ||
            (item.title + ' ' + item.text).toLocaleLowerCase().includes(term)
        );
        out.innerHTML = found.map(item => `<a class="result" href="${item.url}"><strong>${item.title}</strong></a>`).join('');
    };
    q.addEventListener('input', render);
    render();
}
