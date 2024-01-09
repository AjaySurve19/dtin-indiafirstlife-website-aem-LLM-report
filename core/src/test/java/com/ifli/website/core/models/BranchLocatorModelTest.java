package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class BranchLocatorModelTest {
    private final AemContext aemContext=new AemContext();

    BranchLocatorModel branchLocatorModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(BranchLocatorModel.class);
        aemContext.load().json("/com/ifli/website/core/models/BranchLocatorModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/branchlocatordata");
        branchLocatorModel=resource.adaptTo(BranchLocatorModel.class);
    }

    @Test
    void getTitleTest() {
        String actual = branchLocatorModel.getTitle();
        Assert.assertEquals("Locate Branch", actual);
    }

    @Test
    void getSelectlocationTest() {
        String actual = branchLocatorModel.getSelectlocation();
        Assert.assertEquals("Mumbai", actual);
    }

    @Test
    void getLctmebtnTest() {
        String actual = branchLocatorModel.getLctmebtn();
        Assert.assertEquals("Locate", actual);
    }

    @Test
    void getRadiusTest() {
        String actual = branchLocatorModel.getRadius();
        Assert.assertEquals("radius", actual);
    }

}
