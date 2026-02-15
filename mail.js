document.addEventListener('DOMContentLoaded', function () {
    var links = document.querySelectorAll('a.mail[data-u][data-d]');
    for (var i = 0; i < links.length; i++) {
        var addr = links[i].getAttribute('data-u') + '@' + links[i].getAttribute('data-d');
        links[i].setAttribute('href', 'mailto:' + addr);
    }
});
