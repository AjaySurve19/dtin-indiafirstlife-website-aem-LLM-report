import { renderBlogsData } from "./render";
import { replaceContentDomain } from "../../../common/common-style/js/replace-domain";

/* generateUnclaimAount request */
export function searchReqObj(currentElement) {

    let searchReqObj = {};
    let basePagePath = replaceContentDomain(currentElement.data('basepagepath'));
    let identifier = currentElement.data('identifier');
    let count = currentElement.data('count');
    searchReqObj = {
        "data": {
            "data": {
                "identifier": identifier,
                "tagList": [""],
                "count": "",
                "basepagepath": basePagePath,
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

export function getAllCardDetails(cardObj, inputValue, identifier, visibleCount) {
    // Extract all blog tags from the array of blog posts
    $(`[data-identifier=${identifier}] .cards_wrapper`).removeClass('cloned');

    if (identifier === 'Blogs') {
        const allBlogTags = cardObj.reduce((tags, post) => {
            post.blogtags.forEach(tag => {
                if (!tags.includes(tag)) {
                    tags.push(tag.toLowerCase());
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
        renderBlogsData(filteredBlogPostsByTag, inputValue, identifier, visibleCount);
    }

    if (identifier === 'podcast' || identifier === 'videos') {
        renderBlogsData(cardObj, inputValue, identifier, visibleCount);
        console.log(cardObj);
    }

}
