$(document).ready(function () {

    let postNumber = 6;

    // Append a new post at the bottom
    $("#addPost").click(function () {
        $("#posts").append(`
            <article class="post">
                <h2>New Blog Post ${postNumber}</h2>
                <p>This is a newly added blog post.</p>
            </article>
        `);

        postNumber++;
    });

    // Prepend featured post at the top
    $("#featuredPost").click(function () {
        $("#posts").prepend(`
            <article class="post highlight">
                <h2>Featured Post</h2>
                <p>This is our featured blog post.</p>
            </article>
        `);
    });

    // Remove the last post
    $("#removePost").click(function () {
        $("#posts .post").last().remove();
    });

    // Add tags before and after each post
    $("#addTags").click(function () {
        $(".post").each(function () {
            $(this).find(".tag").remove();

            $(this).before('<p class="tag">--- Blog Post ---</p>');
            $(this).after('<p class="tag">#Learning #Blog</p>');
        });
    });

    // Highlight posts containing JavaScript keyword
    $("#highlight").click(function () {
        $(".post").each(function () {
            if ($(this).text().toLowerCase().includes("javascript")) {
                $(this).css("background-color", "lightyellow");
            }
        });
    });

});