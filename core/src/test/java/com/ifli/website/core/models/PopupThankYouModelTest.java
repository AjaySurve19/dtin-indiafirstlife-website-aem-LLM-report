package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

@ExtendWith(AemContextExtension.class)
public class PopupThankYouModelTest {
    private final AemContext aemContext=new AemContext();

    PopupThankYouModel popupThankYouModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(PopupThankYouModel.class);
        aemContext.load().json("/com/ifli/website/core/models/PopupThankYouModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/popupthankyoudata");
        popupThankYouModel=resource.adaptTo(PopupThankYouModel.class);
    }

    @Test
    void getPopupimgTest() {
        String actual = popupThankYouModel.getPopupimg();
        Assert.assertEquals("/content/dam/ifliwebsite/icons/arrow-right-circle.svg", actual);
    }

    @Test
    void getPopuptitleTest() {
        String actual = popupThankYouModel.getPopuptitle();
        Assert.assertEquals("Thank for your valuable feedback", actual);
    }

    @Test
    void getPopupdescripTest() {
        String actual = popupThankYouModel.getPopupdescrip();
        Assert.assertEquals("Your insights play a crucial role in helping us improve and enhance our services.", actual);
    }
    @Test
    void getPopupimgmobTest() {
        String actual = popupThankYouModel.getPopupimgmob();
        Assert.assertEquals("/content/dam/ifliwebsite/icons/mobile-line.svg", actual);
    }
    @Test
    void getPopuptitleimgTest() {
        String actual = popupThankYouModel.getPopuptitleimg();
        Assert.assertEquals("/content/dam/ifliwebsite/icons/thankyou-click.svg", actual);
    }
}
