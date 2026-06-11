const counters =
    document.querySelectorAll('.counter');

counters.forEach(counter => {

    const target =
        +counter.getAttribute('data-target');

    let count = 0;

    const updateCounter = () => {

        const increment =
            target / 100;

        if (count < target) {

            count += increment;

            counter.innerText =
                Math.ceil(count) + "%";

            setTimeout(updateCounter, 20);

        }
        else {

            counter.innerText =
                target + "%";

        }

    };

    updateCounter();

});



function reveal() {

    let reveals =
        document.querySelectorAll('.reveal');

    for (let i = 0; i < reveals.length; i++) {

        let windowHeight =
            window.innerHeight;

        let revealTop =
            reveals[i]
                .getBoundingClientRect().top;

        let revealPoint = 100;

        if (revealTop <
            windowHeight - revealPoint) {

            reveals[i]
                .classList.add('active');

        }

    }

}

window.addEventListener(
    'scroll',
    reveal
);

reveal();