package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class PodcastlistingModelTest {
    private final AemContext aemContext=new AemContext();

    PodcastlistingModel podcastlistingModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(PodcastlistingModel.class);
        aemContext.load().json("/com/ifli/website/core/models/PodcastlistingModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/podcastlistingdata");
        podcastlistingModel=resource.adaptTo(PodcastlistingModel.class);
    }

    @Test
    void getTitleTest() {
        String actual = podcastlistingModel.getTitle();
        Assert.assertEquals("Podcasts", actual);
    }
    @Test
    void getBlogCategoryTest() {
        String actual = podcastlistingModel.getBlogCategory();
        Assert.assertEquals("blogCategory", actual);
    }
    @Test
    void getTotalcardsTest() {
        String actual = podcastlistingModel.getTotalcards();
        Assert.assertEquals("totalcards", actual);
    }
    @Test
    void getVisibleTest() {
        String actual = podcastlistingModel.getVisible();
        Assert.assertEquals("visible", actual);
    }
    @Test
    void getCountTest() {
        String actual = podcastlistingModel.getCount();
        Assert.assertEquals("3", actual);
    }
    @Test
    void getLoadmorectaTest() {
        String actual = podcastlistingModel.getLoadmorecta();
        Assert.assertEquals("Load More", actual);
    }
}
