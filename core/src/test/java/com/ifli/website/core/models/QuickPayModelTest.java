package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class QuickPayModelTest {
    private final AemContext aemContext=new AemContext();

    QuickPayModel quickPayModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(QuickPayModel.class);
        aemContext.load().json("/com/ifli/website/core/models/QuickPayModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/quickpaydata");
        quickPayModel=resource.adaptTo(QuickPayModel.class);
    }

    @Test
    void getTitleTest() {
        String actual = quickPayModel.getTitle();
        Assert.assertEquals("title", actual);
    }

    @Test
    void getDescriptionTest() {
        String actual = quickPayModel.getDescription();
        Assert.assertEquals("description", actual);
    }
}
