package com.ifli.website.core.models;

import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.ArrayList;
import java.util.Map;

@ExtendWith(AemContextExtension.class)
public class LearnBannerFilterModelTest {
    private final AemContext aemContext=new AemContext();

    LearnBannerFilterModel learnBannerFilterModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(LearnBannerFilterModel.class);
        aemContext.load().json("/com/ifli/website/core/models/LearnBannerFilterModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/learnbannerfilter");
        learnBannerFilterModel=resource.adaptTo(LearnBannerFilterModel.class);
    }

    @Test
    void getLearnTabsTest() {
        Map<String, Object> newMap = learnBannerFilterModel.getLearnTabs();
        Assert.assertTrue(newMap.containsKey("learnTabList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("learnTabList");
        String[] checkbox = new String[]{"true", "false"};
        String[] tab = new String[]{"Recent", "Child"};
        String[] tab_btn_link = new String[]{"#", "#"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(checkbox[i], (String) objectMap.get("checkbox"));
            Assert.assertEquals(tab[i], (String) objectMap.get("tab"));
            Assert.assertEquals(tab_btn_link[i], (String) objectMap.get("tab_btn_link"));
        }
    }

}
