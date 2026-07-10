$(document).ready(function () {
    $('.slide').each(function (index,div) {
        $(div).removeClass('slide').addClass('lecslide');

        // insert image if specified
        var img = $(div).attr('img');
        if (img) {
            img = $('<img class="lecslideimg"></img>').attr('src','slides/'+img);
            $(div).prepend(img);
        }

        // add link to table of contents if label is specified
        var label = $(div).attr('label');
        if (label) {
            var ref = (index+1).toString();
            $(div).prepend($('<a></a>').attr('name',ref));
            var slink = $('<a></a>').attr('href','#'+ref).text(label);
            $('.toc ol').append($('<li></li>').append(slink));
        }

    });

    /*
    var pending;   // report scheduled for later?
    var last_time = Date.now();

    function isPageHidden(){
        return document.hidden || document.msHidden || document.webkitHidden || document.mozHidden;
    }
    
    // report current visible extent, set timer for next report
    function report() {
        var now = Date.now();

        if (!isPageHidden()) {
            var content = $('.content');
            var top = content[0].scrollTop;
            var bottom = top + content.height();
            var height = content[0].scrollHeight;
            var data = {
                url: window.location.href,
                type: "annotated slides",
                start: Math.floor(100*top / height),
                end: Math.ceil(100*bottom / height),
                duration: now - last_time
            };
            $.ajax({
                url: '/user/viewed',
                type: 'POST',
                data: JSON.stringify(data),
                contentType: 'application/json',
                dataType: 'json'
            });
        }

        last_time = now;
        pending = setTimeout(report,6000);  // report again in 0.1 minutes
    }

    $('.content').on('scroll',function (e) {
        last_time = Date.now();   // reset visibility timer

        // clear any pending reports
        if (pending) {
            clearTimeout(pending);
            pending = undefined;
        }
        // report new scroll position once stable for 1 second
        pending = setTimeout(report,1000);
    });

    pending = setTimeout(report,1000);
     */
});
