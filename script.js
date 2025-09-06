// Change background color
document.body.style.backgroundColor = '#f2f2f2';

// Change text color
document.querySelectorAll('h1, h2, h3, p').forEach(function(element) {
    element.style.color = '#333';
});

// Change link color
document.querySelectorAll('a').forEach(function(link) {
    link.style.color = '#337ab7';
    link.addEventListener('mouseover', function() {
        link.style.color = '#23527c';
    });
    link.addEventListener('mouseout', function() {
        link.style.color = '#337ab7';
    });
});

// Change button color
document.querySelectorAll('button').forEach(function(button) {
    button.style.backgroundColor = '#4CAF50';
    button.style.color = '#fff';
    button.addEventListener('mouseover', function() {
        button.style.backgroundColor = '#3e8e41';
    });
    button.addEventListener('mouseout', function() {
        button.style.backgroundColor = '#4CAF50';
    });
});