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
    // console.log(cardObj);
    renderBlogsData(cardObj, inputValue);

    // Extract all blog tags from the array of blog posts
    const allBlogTags = cardObj.reduce((tags, post) => {
        post.blogtags.forEach(tag => {
            if (!tags.includes(tag)) {
                tags.push(tag);
            }
        });
        return tags;
    }, []);

    const blogPosts = cardObj
    const tagsToFilter = allBlogTags

    // Create an object to store filtered blog posts for each tag
    const filteredBlogPostsByTag = {};

    // Initialize the object with empty arrays for each tag
    tagsToFilter.forEach(tag => {
        filteredBlogPostsByTag[tag] = [];
    });

    // Iterate over each blog post and assign it to the appropriate tag array
    blogPosts.forEach(post => {
        post.blogtags.forEach(tag => {
            if (tagsToFilter.includes(tag)) {
                filteredBlogPostsByTag[tag].push(post);
            }
        });
    });

    // renderBlogsData(filteredBlogPostsByTag);
    // console.log(filteredBlogPostsByTag);

}