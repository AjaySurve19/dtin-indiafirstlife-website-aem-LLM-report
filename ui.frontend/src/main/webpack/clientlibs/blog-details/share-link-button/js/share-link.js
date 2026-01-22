if (window.matchMedia("(min-width: 768px)").matches) {
  $(".share-link__wrapper .share-link__button").click(function (btn) {
    btn.stopPropagation();
    $(btn.currentTarget.nextElementSibling).toggleClass("d-none-popup");
    document
      .querySelector(".accidental-t .dropdown-content ")
      .classList.remove("dsp-block");
    document
      .querySelector(".dropdown_container")
      .classList.remove("rotate_img");
    document.querySelector(".dropdown-content").classList.add("dsp-none");
    document.querySelector(".dropdown-content").classList.remove("dsp-block");
  });
}

window.addEventListener("click", function () {
  // if (document.querySelector('.share-link__popup').classList.contains('d-none-popup')) {
  //     document.querySelector('.accidental-t .dropdown-content ').classList.remove('dsp-block')

  // }
  if (document.querySelector(".share-link__popup") != null) {
    if (
      document
        .querySelector(".share-link__popup")
        .classList.contains("d-none-popup") == ""
    ) {
      $(".share-link__popup").toggleClass("d-none-popup");
    }
  }
  // alert("hello")

  // else {
  //     document.querySelector('.accidental-t .dropdown-content ').classList.add('dsp-block')
  // }
});
var shareUrlObj = {
  facebook(url, text = "") {
    return (
      "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url)
    );
  },
  twitter(url, text = "") {
    return (
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(text) +
      "&url=" +
      encodeURIComponent(url)
    );
  },
  linkedIn(url, text = "") {
    return (
      "https://www.linkedin.com/shareArticle?url=" +
      url +
      "&title=" +
      text +
      "]"
    );
  },
  instagram(url, text = "") {
    return "https://www.instagram.com/indiafirst_life/";
  },
  whatsapp(url, text = "") {
    return (
      "https://api.whatsapp.com/send?text=" +
      text +
      " " +
      encodeURIComponent(url) +
      "&utm_srouce=whatsapp"
    );
  },
  // stocktwits(url, text = '') {
  //     return "https://stocktwits.com/symbol/" + text;
  // },
  // tumblr(url, text = '') {
  //     return "http://www.tumblr.com/share?v=3&u=" + url + "&t=" + text;
  // },
  // pinterest(url, text = '') {
  //     return "https://pinterest.com/pin/create/link/?url=" + encodeURIComponent(url) + "&title=" + text;
  // },
  // telegram(url, text = '') {
  //     return "https://t.me/share/url?url=" + url + "&text=" + text;
  // },
  // whatsapp(url, text = "") {
  //     return "https://api.whatsapp.com/send?text=" + text + "&url=" + encodeURIComponent(url);
  // },
  // mail(url, text = "") {
  //     return "mailto:" + '' + "?subject=" + text + "&body=" + encodeURIComponent(url);
  // }
};

var sharelinks = document.querySelectorAll(".share-link__popup-links");
sharelinks.forEach(function (element) {
  element.addEventListener("click", function (event) {
    //event.stopPropagation();
    var iconclicked = event.currentTarget.getAttribute("data-share-medium");
    var link = window.location.href;
    var title;
    if (document.querySelector(".custom-blog-banner .banner-text")) {
      title = document.querySelector(
        ".custom-blog-banner .banner-text"
      ).innerHTML;
    } else if (
      document.querySelector(
        ".podcast_details-title .podcast-title__wrap .podcast_titleDesc .podcast_title"
      )
    ) {
      title = document.querySelector(
        ".podcast_details-title .podcast-title__wrap .podcast_titleDesc .podcast_title"
      ).innerHTML;
    } else if (
      document.querySelector(".accidental-death-benefit .accidental-tittle p")
    ) {
      title = document.querySelector(
        ".accidental-death-benefit .accidental-tittle p"
      ).innerHTML;
    } 
    else if (document.querySelector(".treasure-content .treasure-title")) {
      title = document.querySelector(
        ".treasure-content .treasure-title"
      ).innerHTML;
    }
    else if (document.querySelector(".accidental-death-benefit .accidental-tittle h1")) {
      title = document.querySelector(
        ".accidental-death-benefit .accidental-tittle h1"
      ).innerHTML;
    }
    var urlToRedirect;
    if (iconclicked == "copylink") {
      if (event.currentTarget.querySelector("p").innerText != "Copied!") {
        event.currentTarget.querySelector("p").innerText = "Copied!";
        urlToRedirect = getCleanUrl(window.location.href);
        navigator.clipboard.writeText(urlToRedirect);
      }
    } else {
      urlToRedirect =
        title && link ? shareUrlObj[iconclicked](link, title) : "";
      if (urlToRedirect) {
        window.open(urlToRedirect);
      }
    }
  });
});

function getCleanUrl(url) {
  return url.replace(/#.*$/, "").replace(/\?.*$/, "");
}

// Create the share data object

if (window.matchMedia("(max-width: 768px)").matches) {
  function shareText() {
    let podcastsText = document.querySelector(".podcastDetailsComponent .podcast-episode__wrap h2")?.textContent.trim();
    let indiasFirstBlogs = document.querySelector('.treasure-content .treasure-content-container .treasure-title')?.textContent.trim();
    let insuranceBlogs = document.querySelector('.accidental-details-container .accidental-tittle .heading .cmp-text p')?.textContent.trim();
  
    if (location.href.includes("knowledge-center")) {
      // console.log(podcastsText);
      return podcastsText;
    } else if (location.href.includes("insurance-ki-kitaab")) {
      // console.log(insuranceBlogs);
      return insuranceBlogs;
    } else {
      // console.log(indiasFirstBlogs);
      return indiasFirstBlogs;
    }
  }

  const title = shareText();
  const text = shareText();

  const shareData = {
    title: title,  // Use the return value of shareText here
    text: text,   // Use the return value of shareText here
    url: location.href,
  };

  const btn = document.querySelector(".share-link__wrapper .share-link__button");

  // Share must be triggered by "user activation"
  btn.addEventListener("click", async () => {
    try {
      await navigator.share(shareData);
      console.log("Share successful");
    } catch (err) {
      console.log("Error during sharing:", err);  // Fixed typo and added error detail
    }
  });
} else {
  console.log("Not match the size");
}
