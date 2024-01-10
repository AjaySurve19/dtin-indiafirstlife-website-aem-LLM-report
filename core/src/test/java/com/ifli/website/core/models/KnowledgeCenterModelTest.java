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
public class KnowledgeCenterModelTest {
    private final AemContext aemContext=new AemContext();

    KnowledgeCenterModel knowledgeCenterModel;

    @BeforeEach
    void setUp(){
        aemContext.addModelsForClasses(KnowledgeCenterModel.class);
        aemContext.load().json("/com/ifli/website/core/models/KnowledgeCenterModel.json","/content/ifliwebsite/in/en");
        Resource resource= aemContext.currentResource("/content/ifliwebsite/in/en/knowledgecenterdata");
        knowledgeCenterModel=resource.adaptTo(KnowledgeCenterModel.class);
    }

    @Test
    void getTextTest() {
        String actual = knowledgeCenterModel.getText();
        Assert.assertEquals("Knowledge Center", actual);
    }

    @Test
    void getKCOptionsTest() {
        Map<String, Object> newMap = knowledgeCenterModel.getKCOptions();
        Assert.assertTrue(newMap.containsKey("KCOptionsList"));
        ArrayList<Map> newArrayList = (ArrayList) newMap.get("KCOptionsList");
        String[] blogtext = new String[]{"Blogs", "Podcasts"};

        for (int i = 0; i < newArrayList.size(); ++i) {
            Map<String, String> objectMap = (Map) newArrayList.get(i);
            Assert.assertEquals(blogtext[i], (String) objectMap.get("blogtext"));
        }
    }
}
