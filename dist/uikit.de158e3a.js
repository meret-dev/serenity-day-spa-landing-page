const header = document.querySelector(".header");
const burgerBtn = document.querySelector(".header__burger");
const navLinks = document.querySelector(".header__links");
const menuLinks = document.querySelectorAll(".header__links-item");
window.addEventListener("scroll", ()=>{
    header.classList.toggle("header__fixed", window.scrollY > 50);
});
burgerBtn.addEventListener("click", ()=>{
    burgerBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
});
menuLinks.forEach((link)=>{
    link.addEventListener("click", ()=>{
        burgerBtn.classList.remove("active");
        navLinks.classList.remove("active");
    });
});
document.addEventListener("DOMContentLoaded", ()=>{
    const mainSection = document.querySelector('.main');
    if (mainSection) setTimeout(()=>{
        mainSection.classList.add('is-loaded');
    }, 100);
});
document.addEventListener('DOMContentLoaded', ()=>{
    const counters = document.querySelectorAll('.count');
    const speed = 80;
    counters.forEach((counter)=>{
        const updateCount = ()=>{
            const target = parseFloat(counter.getAttribute('data-target'));
            const isFloat = target % 1 !== 0;
            const current = parseFloat(counter.innerText);
            const step = target / speed;
            if (current < target) {
                const nextValue = current + step;
                counter.innerText = isFloat ? nextValue.toFixed(1) : Math.ceil(nextValue);
                setTimeout(updateCount, 30);
            } else counter.innerText = isFloat ? target.toFixed(1) : target;
        };
        updateCount();
    });
});
document.addEventListener('DOMContentLoaded', ()=>{
    const modal = document.getElementById('bookingModal');
    const selectService = modal ? modal.querySelector('select') : null;
    const openBtns = document.querySelectorAll('.main__content-btn2-secondary, .header__btn, .offerings__services-card__footer-btn');
    const closeBtns = document.querySelectorAll('[data-close]');
    const openModal = (serviceValue = null)=>{
        if (serviceValue && selectService) selectService.value = serviceValue;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    const closeModal = ()=>{
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };
    openBtns.forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            e.preventDefault();
            const service = btn.getAttribute('data-service');
            openModal(service);
        });
    });
    closeBtns.forEach((btn)=>{
        btn.addEventListener('click', (e)=>{
            if (e.target.hasAttribute('data-close')) closeModal();
        });
    });
    document.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
});

//# sourceMappingURL=uikit.de158e3a.js.map
