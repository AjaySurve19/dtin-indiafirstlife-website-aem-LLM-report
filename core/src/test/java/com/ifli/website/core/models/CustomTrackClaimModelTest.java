package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class CustomTrackClaimModelTest {

    private final AemContext aemContext=new AemContext();

    CustomTrackClaimModel customTrackClaimModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(CustomTrackClaimModel.class);
        aemContext.load().json("/com/ifli/website/core/models/CustomTrackClaimModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/customtrackclaim");
        customTrackClaimModel=resource.adaptTo(CustomTrackClaimModel.class);
    }

    @Test
    void getPretitleTest() {
        String actual = customTrackClaimModel.getPretitle();
        Assert.assertEquals("Do you wish to invest your claim amount in our existing products?", actual);
    }

    @Test
    void getDescTest() {
        String actual = customTrackClaimModel.getDesc();
        Assert.assertEquals("Talk to Expert", actual);
    }

    @Test
    void getDesclinkTest() {
        String actual = customTrackClaimModel.getDesclink();
        Assert.assertEquals("#", actual);
    }

}
