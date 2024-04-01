import { renderBlogsData } from "./render";

/* generateUnclaimAount request */
export function searchReqObj() {

    let searchReqObj = {};
    searchReqObj = {
        "data": {
            "data": {
                "identifier": "Blogs",
                "tagList": [""],
                "count": "",
                "basepagepath": "/content/ifliwebsite/in/en/knowledge-center/blog",
                "specificpath": "",
                "pagepath": "",
                "blogpage": "",
                "pagetags": "",
                "blogpagepath": ""
            }
        }
    }

    return searchReqObj;
}

export function getAllCardDetails(cardObj, inputValue) {
    // Extract all blog tags from the array of blog posts
    const allBlogTags = cardObj.reduce((tags, post) => {
        post.blogtags.forEach(tag => {
            if (!tags.includes(tag)) {
                tags.push(tag.toLowerCase().replace(' ','-'));
            }
        });
        return tags;
    }, []);

    // Create an object to store filtered blog posts for each tag
    const filteredBlogPostsByTag = {};

    // Initialize the object with an empty array for "All" tag
    filteredBlogPostsByTag['all'] = [];

    // Initialize the object with empty arrays for each tag
    allBlogTags.forEach(tag => {
        filteredBlogPostsByTag[tag] = [];
    });

    // Iterate over each blog post and assign it to the appropriate tag array
    cardObj.forEach(post => {
        post.blogtags.forEach(tag => {
            if (allBlogTags.includes(tag)) {
                filteredBlogPostsByTag[tag].push(post);
            }
        });
        // Also push the post to the "All" tag array
        filteredBlogPostsByTag['all'].push(post);
    });

    console.log(filteredBlogPostsByTag);
    renderBlogsData(filteredBlogPostsByTag, inputValue);
}
