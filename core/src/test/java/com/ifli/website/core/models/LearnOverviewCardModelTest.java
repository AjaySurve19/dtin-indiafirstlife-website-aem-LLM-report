package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class LearnOverviewCardModelTest {
    private final AemContext aemContext=new AemContext();

    LearnOverviewCardModel learnOverviewCardModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(LearnOverviewCardModel.class);
        aemContext.load().json("/com/ifli/website/core/models/LearnOverviewCardModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/learnoverviewcarddata");
        learnOverviewCardModel=resource.adaptTo(LearnOverviewCardModel.class);
    }

    @Test
    void getTitleTest() {
        String actual = learnOverviewCardModel.getTitle();
        Assert.assertEquals("Blogs", actual);
    }

    @Test
    void getBlogCategoryTest() {
        String actual = learnOverviewCardModel.getBlogCategory();
        Assert.assertEquals("", actual);
    }

    @Test
    void getButtonTextTest() {
        String actual = learnOverviewCardModel.getButtonText();
        Assert.assertEquals("View All", actual);
    }

    @Test
    void getButtonIconTest() {
        String actual = learnOverviewCardModel.getButtonIcon();
        Assert.assertEquals("/content/dam/ifliwebsite/icons/arrow-right-circle.svg", actual);
    }

}
