$('#M').ondblclick = e => {
    if (e.target.id == 'M') {
        closeM();
    }
};

$('#A').ondblclick = e => {
    if (e.target.id == 'A') {
        closeA();
    }
};

document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#A').hidden) {
        closeA();
    } else if (!$('#M').hidden) {
        closeM();
    }
});

if (S.u) rememberLoggedUser(S.u.id);
render();